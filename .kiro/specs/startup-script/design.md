# Design Document

## startup-script

---

## Overview

`START-NOW.ps1` is a single-file PowerShell automation script that bootstraps the full local development environment for the Designer System project on Windows. It replaces the need for manual, multi-step setup by orchestrating prerequisite validation, dependency installation, backend compilation, WASM file staging, and service launch in a single command.

The script is intentionally sequential and fail-fast: each phase must succeed before the next begins. When a phase fails, the script prints a clear, actionable message identifying the failing step and exits with a non-zero code. On success, both the backend (Express/Drizzle ORM + sql.js) and frontend (Vite/React) run in separate, labeled PowerShell windows with all required environment variables explicitly injected — no `.env` file dependency.

### Design Goals

- **Zero-friction startup**: one command from the workspace root launches everything.
- **Fail fast, fail clearly**: every error names the step that failed and why.
- **Self-contained environment**: all env vars are defined in the script; no ambient shell state required.
- **Separate, labeled windows**: backend and frontend logs are isolated and easy to identify.
- **No native compilation**: the stack uses sql.js (pure-JS SQLite compiled to WASM) and other pure-JS packages, so no native build toolchain (Visual Studio Build Tools, etc.) is required beyond Node.js and pnpm.

---

## Architecture

The script is a linear pipeline with five phases. Each phase is a discrete function that either succeeds and returns, or prints an error and calls `exit 1`.

```mermaid
flowchart TD
    A[START-NOW.ps1 invoked] --> B[Phase 1: Prerequisite Validation]
    B -->|node missing| E1[Error: Node.js not on PATH → exit 1]
    B -->|node < v20| E2[Error: Node version too low → exit 1]
    B -->|pnpm missing| E3[Error: pnpm not on PATH → exit 1]
    B -->|all pass| C[Phase 2: Dependency Installation]
    C -->|pnpm install fails| E5[Error: install failed → exit 1]
    C -->|success| D[Phase 3: Backend Build + WASM Copy]
    D -->|pnpm run build fails| E6[Error: build failed → exit 1]
    D -->|sql-wasm.wasm missing| E7[Error: WASM file not found → exit 1]
    D -->|success| F[Phase 4: Launch Backend Window]
    F --> G[Phase 5: Launch Frontend Window]
    G --> H[Print Summary → exit 0]
```

The script runs entirely in the main PowerShell process. Child services are launched via `Start-Process powershell` with `-NoExit`, creating detached windows that outlive the main script.

---

## Components and Interfaces

### Script Entry Point

**File**: `START-NOW.ps1` (workspace root)

The script is structured as a flat sequence of phases, each wrapped in a helper function for readability and testability. PowerShell does not have a module system for scripts, so all helpers are defined at the top of the file before the main execution block.

### Helper Functions

| Function | Purpose |
|---|---|
| `Test-Prerequisites` | Validates node, pnpm presence and node version |
| `Invoke-DependencyInstall` | Runs `pnpm install` from workspace root |
| `Invoke-BackendBuild` | Runs `pnpm run build` in `artifacts/api-server/` |
| `Copy-SqlWasm` | Copies `sql-wasm.wasm` from `node_modules/sql.js/dist/` to `artifacts/api-server/dist/` |
| `Ensure-DataDir` | Creates `data/` directory at workspace root if it does not exist |
| `Start-BackendWindow` | Launches backend in a new labeled PowerShell window |
| `Start-FrontendWindow` | Launches frontend in a new labeled PowerShell window |
| `Write-Summary` | Prints the completion summary with URLs |

### Environment Variable Injection

Child windows are launched with `Start-Process powershell` using an `-ArgumentList` that sets environment variables inline before running the service command. This is the standard PowerShell pattern for passing env vars to a new window:

```powershell
Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-Command",
    "`$env:PORT='3001'; `$env:DB_PATH='./data/database.sqlite'; `$env:NODE_ENV='development'; node --enable-source-maps ./dist/index.mjs"
) -WorkingDirectory "$PSScriptRoot\artifacts\api-server"
```

The window title is set via the `-ArgumentList` using `[Console]::Title` or via the `-WindowStyle` and title parameters available in `Start-Process`.

### WASM Copy Step

After the backend build, `sql-wasm.wasm` must be present in `Dist_Dir` so that sql.js can load it at runtime. The script copies it from the resolved `node_modules` path:

```powershell
function Copy-SqlWasm {
    $src = "$PSScriptRoot\node_modules\sql.js\dist\sql-wasm.wasm"
    $dst = "$PSScriptRoot\artifacts\api-server\dist\sql-wasm.wasm"
    if (-not (Test-Path $src)) {
        Write-Error "[startup-script] sql-wasm.wasm not found at '$src'. Run 'pnpm install' first."
        exit 1
    }
    Copy-Item -Path $src -Destination $dst -Force
    Write-Host "[startup-script] sql-wasm.wasm copied to dist." -ForegroundColor Green
}
```

### Data Directory Initialization

sql.js writes the SQLite database to a file path. The `data/` directory must exist before the backend starts:

```powershell
function Ensure-DataDir {
    $dataDir = "$PSScriptRoot\data"
    if (-not (Test-Path $dataDir)) {
        New-Item -ItemType Directory -Path $dataDir | Out-Null
        Write-Host "[startup-script] Created data/ directory." -ForegroundColor Green
    }
}
```

### Configurable Variables Block

A clearly marked block at the top of the script defines all developer-configurable values:

```powershell
# ============================================================================
# CONFIGURATION — Edit these values if needed
# ============================================================================
$DbPath    = "./data/database.sqlite"   # Path to the SQLite database file
$BackendPort  = 3001
$FrontendPort = 5173
$BasePath     = "/"
$NodeEnv      = "development"
# ============================================================================
```

---

## Data Models

This feature has no persistent data models. The script's "state" is entirely in-process PowerShell variables:

| Variable | Type | Value | Scope |
|---|---|---|---|
| `$DbPath` | `string` | `./data/database.sqlite` | Script-level configurable |
| `$BackendPort` | `int` | `3001` | Script-level constant |
| `$FrontendPort` | `int` | `5173` | Script-level constant |
| `$BasePath` | `string` | `/` | Script-level constant |
| `$NodeEnv` | `string` | `development` | Script-level constant |
| `$WorkspaceRoot` | `string` | `$PSScriptRoot` | Derived at runtime |

### Version Parsing

Node.js version is obtained via `node --version`, which returns a string like `v20.11.0`. The script parses the major version number using a regex or string split:

```powershell
$nodeVersion = (node --version 2>&1).ToString().TrimStart('v')
$nodeMajor = [int]($nodeVersion.Split('.')[0])
if ($nodeMajor -lt 20) { ... }
```

---

## Error Handling

Every external command invocation is followed by an exit-code check using `$LASTEXITCODE`. The pattern used throughout:

```powershell
pnpm install
if ($LASTEXITCODE -ne 0) {
    Write-Error "[startup-script] Step 'pnpm install' failed with exit code $LASTEXITCODE."
    exit 1
}
```

### Error Scenarios and Messages

| Scenario | Message | Exit Code |
|---|---|---|
| `node` not on PATH | `"[startup-script] Node.js is not installed or not on PATH."` | 1 |
| Node version < 20 | `"[startup-script] Node.js v{detected} detected. Minimum required version is 20."` | 1 |
| `pnpm` not on PATH | `"[startup-script] pnpm is not installed or not on PATH."` | 1 |
| `pnpm install` fails | `"[startup-script] Dependency installation failed (exit code {n}). Check the output above for details."` | 1 |
| Backend build fails | `"[startup-script] Backend build failed (exit code {n}). Check the output above for details."` | 1 |
| `sql-wasm.wasm` not found | `"[startup-script] sql-wasm.wasm not found at '{path}'. Run 'pnpm install' first."` | 1 |

### PowerShell Error Handling Considerations

- `$ErrorActionPreference = 'Stop'` is set at the top of the script so that PowerShell cmdlet errors (not just external command failures) also terminate execution.
- `2>&1` is used when capturing command output to merge stderr into stdout for version checks.
- `Start-Process` for child windows does not propagate exit codes back to the parent — this is intentional, as the services are long-running and the parent script exits after launching them.

---

## Testing Strategy

This feature is a PowerShell automation script. It is composed entirely of side-effectful operations (process invocation, environment variable injection, window creation) with no pure transformation logic that would benefit from property-based testing. The appropriate testing strategy is example-based unit tests and smoke tests.

**PBT assessment**: Not applicable. The script orchestrates external processes; there are no universal properties over an infinite input space. The version comparison logic (the one candidate) is a simple integer comparison that is fully covered by a small set of examples (v18, v19, v20, v21).

### Test Approach

Tests are written as PowerShell Pester tests (the standard PowerShell testing framework). Each helper function is tested in isolation by mocking external commands.

**Pester** is the standard PowerShell testing framework and ships with Windows PowerShell 5.1+. No additional installation is required on Windows 10/11.

#### Smoke Tests (script source inspection)

These tests verify static properties of the script file itself — no execution required.

| Test | Requirement |
|---|---|
| Script defines `$DbPath` with default sqlite path | 4.4 |
| Script defines `$BackendPort = 3001` | 4.1 |
| Script defines `$FrontendPort = 5173` | 4.2 |
| Script defines `$BasePath = '/'` | 4.3 |
| Script defines `$NodeEnv = 'development'` | 4.5 |
| Backend window title is `Backend – Port 3001` | 5.2 |
| Frontend window title is `Frontend – Port 5173` | 6.2 |
| Comment block listing configurable variables exists | 8.2 |
| Script references `sql-wasm.wasm` copy step | 3.3 |

#### Example-Based Unit Tests

Each test mocks external commands using Pester's `Mock` facility.

**Prerequisite Validation (Requirement 1)**

| Test | Setup | Expected |
|---|---|---|
| node not on PATH | Mock `Get-Command node` to throw | Error message contains "Node.js is not installed or not on PATH"; exit 1 |
| node version v18.x.x | Mock `node --version` → `"v18.20.0"` | Error message contains "v18" and "20"; exit 1 |
| node version v19.x.x | Mock `node --version` → `"v19.9.0"` | Error message contains "v19" and "20"; exit 1 |
| node version v20.x.x | Mock `node --version` → `"v20.11.0"` | No error; continues |
| node version v22.x.x | Mock `node --version` → `"v22.0.0"` | No error; continues |
| pnpm not on PATH | Mock `Get-Command pnpm` to throw | Error message contains "pnpm is not installed or not on PATH"; exit 1 |
| All checks pass | All mocks succeed | Confirmation message printed |

**Dependency Installation (Requirement 2)**

| Test | Setup | Expected |
|---|---|---|
| pnpm install fails | Mock `pnpm install` → exit code 1 | Error message identifies "pnpm install"; exit 1 |
| pnpm install succeeds | Mock `pnpm install` → exit code 0 | Confirmation message; continues |

**Backend Build + WASM Copy (Requirement 3)**

| Test | Setup | Expected |
|---|---|---|
| Build fails | Mock `pnpm run build` → exit code 1 | Error message identifies "backend build"; exit 1 |
| Build succeeds, WASM missing | Mock build success; `sql-wasm.wasm` not present | Error message identifies missing WASM file; exit 1 |
| Build succeeds, WASM present | Mock build success; WASM file exists | WASM copied to dist; confirmation message; continues |

**Environment Variable Passing (Requirements 4, 5, 6)**

| Test | Setup | Expected |
|---|---|---|
| Backend Start-Process args | Capture `Start-Process` call | ArgumentList contains PORT=3001, DB_PATH, NODE_ENV=development |
| Frontend Start-Process args | Capture `Start-Process` call | ArgumentList contains PORT=5173, BASE_PATH=/, NODE_ENV=development |
| Backend working directory | Capture `Start-Process` call | WorkingDirectory is `artifacts/api-server` |
| Frontend working directory | Capture `Start-Process` call | WorkingDirectory is `artifacts/design-builder` |

**Completion Summary (Requirement 7)**

| Test | Setup | Expected |
|---|---|---|
| Summary contains backend URL | Full happy-path mock | Output contains `http://localhost:3001` |
| Summary contains frontend URL | Full happy-path mock | Output contains `http://localhost:5173` |
| Summary contains browser instruction | Full happy-path mock | Output contains instruction to open browser |
| Exit code on success | Full happy-path mock | Exit code is 0 |

### Running Tests

```powershell
# Install Pester if not already present (one-time)
Install-Module -Name Pester -Force -Scope CurrentUser

# Run tests from workspace root
Invoke-Pester -Path ".\tests\startup-script.Tests.ps1" -Output Detailed
```
