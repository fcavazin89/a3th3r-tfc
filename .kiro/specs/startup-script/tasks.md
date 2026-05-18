# Implementation Plan: startup-script

## Overview

Implement `START-NOW.ps1` as a single-file PowerShell script at the workspace root, plus a Pester test suite at `tests/startup-script.Tests.ps1`. The script is a linear, fail-fast pipeline of five phases: prerequisite validation → dependency installation → backend build + WASM copy → backend window launch → frontend window launch → summary.

## Tasks

- [ ] 1. Create START-NOW.ps1 with configuration block and script skeleton
  - Create `START-NOW.ps1` at the workspace root (`Designer-System-Agentzip/`)
  - Set `$ErrorActionPreference = 'Stop'` at the top
  - Add the clearly marked `# CONFIGURATION` comment block defining `$DbPath`, `$BackendPort`, `$FrontendPort`, `$BasePath`, `$NodeEnv`
  - Derive `$WorkspaceRoot` from `$PSScriptRoot`
  - Stub out all eight helper function signatures (`Test-Prerequisites`, `Invoke-DependencyInstall`, `Invoke-BackendBuild`, `Copy-SqlWasm`, `Ensure-DataDir`, `Start-BackendWindow`, `Start-FrontendWindow`, `Write-Summary`) with empty bodies
  - Add the main execution block at the bottom that calls each function in order
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 8.2_

- [ ] 2. Implement prerequisite validation
  - [ ] 2.1 Implement `Test-Prerequisites`
    - Use `Get-Command node -ErrorAction Stop` to detect node; on failure print `"[startup-script] Node.js is not installed or not on PATH."` and `exit 1`
    - Capture `node --version`, parse major version with `$nodeVersion.Split('.')[0].TrimStart('v')`, cast to `[int]`; if `< 20` print `"[startup-script] Node.js v{detected} detected. Minimum required version is 20."` and `exit 1`
    - Use `Get-Command pnpm -ErrorAction Stop` to detect pnpm; on failure print `"[startup-script] pnpm is not installed or not on PATH."` and `exit 1`
    - Print confirmation message on success
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

  - [ ]* 2.2 Write unit tests for `Test-Prerequisites`
    - Mock `Get-Command node` to throw → assert error contains "Node.js is not installed or not on PATH"
    - Mock `node --version` → `"v18.20.0"` → assert error contains "v18" and "20"
    - Mock `node --version` → `"v19.9.0"` → assert error contains "v19" and "20"
    - Mock `node --version` → `"v20.11.0"` → assert no error, continues
    - Mock `node --version` → `"v22.0.0"` → assert no error, continues
    - Mock `Get-Command pnpm` to throw → assert error contains "pnpm is not installed or not on PATH"
    - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 3. Implement dependency installation
  - [ ] 3.1 Implement `Invoke-DependencyInstall`
    - Run `pnpm install` from `$WorkspaceRoot`
    - Check `$LASTEXITCODE -ne 0`; if so print `"[startup-script] Dependency installation failed (exit code $LASTEXITCODE). Check the output above for details."` and `exit 1`
    - Print confirmation message on success
    - _Requirements: 2.1, 2.2, 2.3_

  - [ ]* 3.2 Write unit tests for `Invoke-DependencyInstall`
    - Mock `pnpm install` exit code 1 → assert error identifies "pnpm install"; exit 1
    - Mock `pnpm install` exit code 0 → assert confirmation message printed; continues
    - _Requirements: 2.1, 2.2, 2.3_

- [ ] 4. Implement backend build and WASM copy
  - [ ] 4.1 Implement `Invoke-BackendBuild`
    - Run `pnpm run build` with `-WorkingDirectory "$WorkspaceRoot\artifacts\api-server"`
    - Check `$LASTEXITCODE -ne 0`; if so print `"[startup-script] Backend build failed (exit code $LASTEXITCODE). Check the output above for details."` and `exit 1`
    - Print confirmation message on success
    - _Requirements: 3.1, 3.2, 3.5_

  - [ ] 4.2 Implement `Copy-SqlWasm`
    - Resolve `$src = "$WorkspaceRoot\node_modules\sql.js\dist\sql-wasm.wasm"`
    - Resolve `$dst = "$WorkspaceRoot\artifacts\api-server\dist\sql-wasm.wasm"`
    - If `$src` does not exist, print `"[startup-script] sql-wasm.wasm not found at '$src'. Run 'pnpm install' first."` and `exit 1`
    - Run `Copy-Item -Path $src -Destination $dst -Force`
    - Print confirmation message on success
    - _Requirements: 3.3, 3.4, 3.5_

  - [ ] 4.3 Implement `Ensure-DataDir`
    - Check `Test-Path "$WorkspaceRoot\data"`; if missing run `New-Item -ItemType Directory -Path "$WorkspaceRoot\data" | Out-Null`
    - Print confirmation message when directory is created
    - _Requirements: 8.3_

  - [ ]* 4.4 Write unit tests for `Invoke-BackendBuild`, `Copy-SqlWasm`, and `Ensure-DataDir`
    - Mock `pnpm run build` exit code 1 → assert error identifies "backend build"; exit 1
    - Mock build success + WASM source absent → assert error identifies missing WASM file; exit 1
    - Mock build success + WASM source present → assert `Copy-Item` called with correct src/dst; confirmation printed
    - Mock `data/` absent → assert `New-Item` called; confirmation printed
    - Mock `data/` present → assert `New-Item` not called
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 8.3_

- [ ] 5. Checkpoint — Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

- [ ] 6. Implement backend and frontend window launch
  - [ ] 6.1 Implement `Start-BackendWindow`
    - Call `Start-Process powershell` with `-NoExit -Command` argument that sets `$env:PORT='3001'`, `$env:DB_PATH='./data/database.sqlite'`, `$env:NODE_ENV='development'`, then runs `node --enable-source-maps ./dist/index.mjs`
    - Set window title to `Backend – Port 3001` via `[Console]::Title` inside the `-Command` string
    - Set `-WorkingDirectory "$WorkspaceRoot\artifacts\api-server"`
    - Print confirmation message to main console after launching
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

  - [ ] 6.2 Implement `Start-FrontendWindow`
    - Call `Start-Process powershell` with `-NoExit -Command` argument that sets `$env:PORT='5173'`, `$env:BASE_PATH='/'`, `$env:NODE_ENV='development'`, then runs `pnpm run dev`
    - Set window title to `Frontend – Port 5173` via `[Console]::Title` inside the `-Command` string
    - Set `-WorkingDirectory "$WorkspaceRoot\artifacts\design-builder"`
    - Print confirmation message to main console after launching
    - _Requirements: 6.1, 6.2, 6.3, 6.4_

  - [ ]* 6.3 Write unit tests for `Start-BackendWindow` and `Start-FrontendWindow`
    - Capture `Start-Process` call for backend → assert ArgumentList contains `PORT=3001`, `DB_PATH`, `NODE_ENV=development`; WorkingDirectory is `artifacts/api-server`
    - Capture `Start-Process` call for frontend → assert ArgumentList contains `PORT=5173`, `BASE_PATH=/`, `NODE_ENV=development`; WorkingDirectory is `artifacts/design-builder`
    - _Requirements: 4.6, 4.7, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3_

- [ ] 7. Implement completion summary
  - [ ] 7.1 Implement `Write-Summary`
    - Print the backend API URL `http://localhost:3001`
    - Print the frontend URL `http://localhost:5173`
    - Print an instruction to open the frontend URL in a browser
    - _Requirements: 7.1, 7.2_

  - [ ] 7.2 Wire main execution block and set exit code
    - Confirm the main block calls all functions in order: `Test-Prerequisites` → `Invoke-DependencyInstall` → `Invoke-BackendBuild` → `Copy-SqlWasm` → `Ensure-DataDir` → `Start-BackendWindow` → `Start-FrontendWindow` → `Write-Summary`
    - Ensure the script exits with code `0` after `Write-Summary`
    - _Requirements: 7.3_

  - [ ]* 7.3 Write unit tests for `Write-Summary` and full happy-path
    - Full happy-path mock → assert output contains `http://localhost:3001`
    - Full happy-path mock → assert output contains `http://localhost:5173`
    - Full happy-path mock → assert output contains browser-open instruction
    - Full happy-path mock → assert exit code is `0`
    - _Requirements: 7.1, 7.2, 7.3_

- [ ] 8. Create Pester test file and add smoke tests
  - Create `tests/startup-script.Tests.ps1`
  - Add `BeforeAll` block that reads the raw content of `START-NOW.ps1` into a variable for smoke tests
  - Add smoke tests that inspect script source text:
    - Script defines `$DbPath` containing `database.sqlite`
    - Script defines `$BackendPort = 3001`
    - Script defines `$FrontendPort = 5173`
    - Script defines `$BasePath = '/'`
    - Script defines `$NodeEnv = 'development'`
    - Script contains window title `Backend – Port 3001`
    - Script contains window title `Frontend – Port 5173`
    - Script contains the `# CONFIGURATION` comment block
    - Script references `sql-wasm.wasm` copy step
  - Consolidate all unit test cases from tasks 2.2, 3.2, 4.4, 6.3, and 7.3 into this file using Pester `Describe`/`It`/`Mock` blocks
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 3.1, 3.2, 3.3, 3.4, 3.5, 4.1, 4.2, 4.3, 4.4, 4.5, 5.1, 5.2, 5.3, 6.1, 6.2, 6.3, 7.1, 7.2, 7.3, 8.2, 8.3_

- [ ] 9. Final checkpoint — Ensure all tests pass
  - Run `Invoke-Pester -Path ".\tests\startup-script.Tests.ps1" -Output Detailed` and confirm all tests pass.
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- No property-based tests are included — the design explicitly assessed PBT as not applicable for this script (all logic is side-effectful process orchestration; the one numeric comparison is fully covered by the example-based unit tests)
- Run tests with: `Invoke-Pester -Path ".\tests\startup-script.Tests.ps1" -Output Detailed`
- Install Pester if needed: `Install-Module -Name Pester -Force -Scope CurrentUser`
