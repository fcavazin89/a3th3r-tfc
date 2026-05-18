# Requirements Document

## Introduction

This feature is a PowerShell startup script (`START-NOW.ps1`) that automates the full local development environment launch for the Designer System project. The script performs prerequisite checks, installs dependencies, builds the backend, and starts both the backend (Express/Drizzle ORM) and frontend (Vite/React) in separate PowerShell windows with all required environment variables explicitly set. The goal is a single-command, zero-friction startup experience on Windows with Node.js 20+ and pnpm.

## Glossary

- **Script**: The `START-NOW.ps1` PowerShell script located at the workspace root.
- **Backend**: The Express API server located at `artifacts/api-server/`, built to `artifacts/api-server/dist/`.
- **Frontend**: The Vite-based React application located at `artifacts/design-builder/`.
- **Backend_Port**: The TCP port on which the Backend listens. Defined as `3001` in the Script.
- **Frontend_Port**: The TCP port on which the Frontend dev server listens. Defined as `5173` in the Script.
- **BASE_PATH**: The URL base path prefix required by the Vite configuration (e.g., `/`).
- **DB_PATH**: The file path to the SQLite database file used by sql.js (e.g., `./data/database.sqlite`).
- **sql.js**: A pure-JavaScript SQLite implementation compiled to WebAssembly. Requires no native build tools.
- **sql-wasm.wasm**: The WebAssembly binary bundled with sql.js. Must be present in `artifacts/api-server/dist/` at runtime.
- **Dist_Dir**: The compiled output directory `artifacts/api-server/dist/`.
- **Workspace_Root**: The directory containing `pnpm-workspace.yaml` and `package.json`, from which the Script is run.

---

## Requirements

### Requirement 1: Prerequisite Validation

**User Story:** As a developer, I want the script to verify that required tools are installed before attempting to start the project, so that I receive a clear error message instead of a cryptic failure mid-launch.

#### Acceptance Criteria

1. WHEN the Script is executed and `node` is not found on the system PATH, THEN THE Script SHALL print an error message stating "Node.js is not installed or not on PATH" and exit with a non-zero exit code.
2. WHEN the Script is executed and the installed Node.js version is below 20, THEN THE Script SHALL print an error message stating the detected version and the minimum required version (20), and exit with a non-zero exit code.
3. WHEN the Script is executed and `pnpm` is not found on the system PATH, THEN THE Script SHALL print an error message stating "pnpm is not installed or not on PATH" and exit with a non-zero exit code.
4. WHEN all prerequisite checks pass, THE Script SHALL print a confirmation message and continue to the next step.

---

### Requirement 2: Dependency Installation

**User Story:** As a developer, I want the script to ensure all workspace dependencies are installed before building or starting services, so that the project starts correctly even on a fresh clone.

#### Acceptance Criteria

1. WHEN the Script runs prerequisite checks successfully, THE Script SHALL execute `pnpm install` from the Workspace_Root.
2. IF `pnpm install` exits with a non-zero exit code, THEN THE Script SHALL print an error message and exit with a non-zero exit code.
3. WHEN `pnpm install` completes successfully, THE Script SHALL print a confirmation message and continue.

---

### Requirement 3: Backend Build and WASM Copy

**User Story:** As a developer, I want the script to compile the backend and ensure the sql.js WASM file is in place before starting it, so that the latest source changes are reflected and the database layer works correctly at runtime.

#### Acceptance Criteria

1. WHEN dependency installation completes successfully, THE Script SHALL execute `pnpm run build` in the `artifacts/api-server/` directory.
2. IF the backend build exits with a non-zero exit code, THEN THE Script SHALL print an error message identifying the build failure and exit with a non-zero exit code.
3. WHEN the backend build completes successfully, THE Script SHALL copy `sql-wasm.wasm` from `node_modules/sql.js/dist/sql-wasm.wasm` to `artifacts/api-server/dist/sql-wasm.wasm`.
4. IF the `sql-wasm.wasm` source file does not exist, THEN THE Script SHALL print an error message and exit with a non-zero exit code.
5. WHEN the build and WASM copy complete successfully, THE Script SHALL print a confirmation message and continue.

---

### Requirement 4: Environment Variable Configuration

**User Story:** As a developer, I want all required environment variables to be explicitly defined in the script, so that the backend and frontend start correctly without relying on any pre-existing shell environment or `.env` file.

#### Acceptance Criteria

1. THE Script SHALL define `PORT` with the value `3001` for use by the Backend process.
2. THE Script SHALL define `PORT` with the value `5173` for use by the Frontend process.
3. THE Script SHALL define `BASE_PATH` with the value `/` for use by the Frontend process.
4. THE Script SHALL define `DB_PATH` with the value `./data/database.sqlite` as the path to the SQLite database file used by sql.js.
5. THE Script SHALL define `NODE_ENV` with the value `development` for both the Backend and Frontend processes.
6. WHEN the Script starts the Backend, THE Script SHALL pass `PORT`, `DB_PATH`, and `NODE_ENV` as environment variables to the Backend process window.
7. WHEN the Script starts the Frontend, THE Script SHALL pass `PORT`, `BASE_PATH`, and `NODE_ENV` as environment variables to the Frontend process window.

---

### Requirement 5: Backend Startup

**User Story:** As a developer, I want the backend to start in a separate, labeled PowerShell window, so that I can monitor its logs independently from the frontend.

#### Acceptance Criteria

1. WHEN the build step completes successfully, THE Script SHALL launch the Backend in a new PowerShell window by executing `node --enable-source-maps ./dist/index.mjs` from the `artifacts/api-server/` directory.
2. THE Script SHALL set the title of the Backend window to `Backend – Port 3001`.
3. THE Script SHALL set `PORT`, `DB_PATH`, and `NODE_ENV` in the Backend window's environment before starting the process.
4. WHEN the Backend window is launched, THE Script SHALL print a message to the main console confirming the Backend has been started on Backend_Port.

---

### Requirement 6: Frontend Startup

**User Story:** As a developer, I want the frontend dev server to start in a separate, labeled PowerShell window, so that I can monitor its logs independently from the backend.

#### Acceptance Criteria

1. WHEN the Backend window is launched, THE Script SHALL launch the Frontend in a new PowerShell window by executing `pnpm run dev` from the `artifacts/design-builder/` directory.
2. THE Script SHALL set the title of the Frontend window to `Frontend – Port 5173`.
3. THE Script SHALL set `PORT`, `BASE_PATH`, and `NODE_ENV` in the Frontend window's environment before starting the process.
4. WHEN the Frontend window is launched, THE Script SHALL print a message to the main console confirming the Frontend has been started on Frontend_Port.

---

### Requirement 7: Completion Summary

**User Story:** As a developer, I want the script to print a clear summary after launching both services, so that I know exactly which URLs to open in my browser.

#### Acceptance Criteria

1. WHEN both the Backend and Frontend windows have been launched, THE Script SHALL print a summary to the main console containing:
   - The Backend API URL: `http://localhost:3001`
   - The Frontend URL: `http://localhost:5173`
2. THE Script SHALL print an instruction to open the Frontend URL in a browser.
3. WHEN the summary is printed, THE Script SHALL exit the main console window with exit code `0`.

---

### Requirement 8: Error Resilience and User Guidance

**User Story:** As a developer, I want the script to fail fast with actionable messages at each step, so that I can quickly diagnose and fix any startup problem.

#### Acceptance Criteria

1. IF any step in the Script exits with a non-zero exit code, THEN THE Script SHALL print a message identifying which step failed before exiting.
2. THE Script SHALL include a comment block at the top of the file listing all variables the developer may configure (specifically `DB_PATH`).
3. WHEN the Script starts, THE Script SHALL verify that the `data/` directory exists and create it if it does not, so that sql.js can write the database file on first run.
