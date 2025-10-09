@echo off
setlocal enabledelayedexpansion

echo ==========================================
echo   Starting Infrabel Design System Build  
echo ==========================================
echo.
echo This script will:
echo   1. Check and install dependencies in all required folders
echo   2. Build necessary artifacts
echo   3. Launch development servers in separate windows
echo.

set BASE_DIR=%CD%

:: Function to check and install dependencies
call :ensure_dependencies "%BASE_DIR%"
call :ensure_dependencies "%BASE_DIR%\1-infrabel-designsystem"
call :ensure_dependencies "%BASE_DIR%\2-infrabel-theme-primeng\infrabel-theme-primeng-v17"
call :ensure_dependencies "%BASE_DIR%\3-infrabel-components-angular\infrabel-components-angular-v18"

:: Prebuild packages so downstream watchers have assets immediately
call :ensure_build_artifact "%BASE_DIR%\1-infrabel-designsystem" "dist\styles.scss" "npm run buildForWebsite"
call :ensure_build_artifact "%BASE_DIR%\2-infrabel-theme-primeng\infrabel-theme-primeng-v17" "dist\infrabel-theme-primeng-v17\infrabel-common.scss" "npm run buildForWebsite"

echo.
echo ==========================================
echo   Launching development servers...        
echo ==========================================
echo.

:: Launch development servers in separate windows
cd "%BASE_DIR%\1-infrabel-designsystem"
start "Design System" cmd /k run.bat

cd "%BASE_DIR%\2-infrabel-theme-primeng\infrabel-theme-primeng-v17"
start "PrimeNG Custom Theme" cmd /k run.bat

cd "%BASE_DIR%\3-infrabel-components-angular\infrabel-components-angular-v18"
start "Demo App" cmd /k run.bat

cd "%BASE_DIR%"
echo.
echo All servers started successfully!
echo.
goto :eof

:: Function to ensure dependencies are installed
:ensure_dependencies
set "target_dir=%~1"
if not exist "%target_dir%\package.json" (
    echo ^>^> Warning: No package.json found in %target_dir%
    goto :eof
)

if not exist "%target_dir%\node_modules" (
    echo ^>^> Installing dependencies in %target_dir% ^(node_modules not found^)
    cd "%target_dir%"
    call npm install
    cd "%BASE_DIR%"
) else (
    echo ^>^> Dependencies already installed in %target_dir%
)
goto :eof

:: Function to ensure build artifacts exist
:ensure_build_artifact
set "target_dir=%~1"
set "artifact=%~2"
set "build_cmd=%~3"

if not exist "%target_dir%\%artifact%" (
    echo ^>^> Bootstrapping build in %target_dir%
    cd "%target_dir%"
    call %build_cmd%
    cd "%BASE_DIR%"
)
goto :eof