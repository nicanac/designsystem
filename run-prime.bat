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

:: Ensure Node.js version is between 20.0 and 20.99
call :ensure_node_version
if errorlevel 1 (
    echo.
    echo Press any key to exit...
    pause >nul
    exit /b 1
)

:: Function to check and install dependencies
call :ensure_dependencies "%BASE_DIR%"
call :ensure_dependencies "%BASE_DIR%\1-infrabel-designsystem"
call :ensure_dependencies "%BASE_DIR%\2-infrabel-theme-primeng\infrabel-theme-primeng-v17"
call :ensure_dependencies "%BASE_DIR%\3-infrabel-components-angular\infrabel-components-angular-v18"

:: Ensure vsts-npm-auth is installed and .npmrc is present for private feed auth
call :ensure_npm_auth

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
echo Press any key to close this window...
pause >nul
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

:: Function to ensure vsts-npm-auth and .npmrc
:ensure_npm_auth
set "pkg_dir=%BASE_DIR%\3-infrabel-components-angular\infrabel-components-angular-v18"
set "npmrc_file=%pkg_dir%\.npmrc"

:: Check for vsts-npm-auth global installation
where vsts-npm-auth >nul 2>nul
if errorlevel 1 (
    echo ^>^> vsts-npm-auth not found globally, attempting to install
    npm i -g vsts-npm-auth || echo ^>^> Warning: failed to install vsts-npm-auth (run this script with admin privileges)
) else (
    echo ^>^> vsts-npm-auth already installed
)

:: Create or update .npmrc if it doesn't contain the infrabel registry settings
if not exist "%npmrc_file%" (
    echo ^>^> Creating %npmrc_file% with Infrabel registry settings
    if not exist "%pkg_dir%" mkdir "%pkg_dir%"
    (echo @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/a1831-ds/_packaging/a1831-dsv3-feed/npm/registry/ & echo registry=https://registry.npmjs.org/ & echo @infrabel:always-auth=true) > "%npmrc_file%"
) else (
    findstr /C:"@infrabel:registry" "%npmrc_file%" >nul 2>nul || (
        echo ^>^> Updating %npmrc_file% with Infrabel registry settings
        (echo @infrabel:registry=https://pkgs.dev.azure.com/INFRABEL/a1831-ds/_packaging/a1831-dsv3-feed/npm/registry/ & echo registry=https://registry.npmjs.org/ & echo @infrabel:always-auth=true) > "%npmrc_file%"
    )
)

:: Attempt to run vsts-npm-auth to generate token (don't fail on error)
pushd "%pkg_dir%"
vsts-npm-auth -config .npmrc || echo ^>^> Warning: vsts-npm-auth failed (check network/credentials)
popd
goto :eof

:: Function to ensure acceptable Node.js version
:ensure_node_version
where node >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js is not installed. Please install a version between 20.0 and 20.99.
    exit /b 1
)

for /f "delims=" %%i in ('node -v 2^>nul') do set "NODE_VERSION_RAW=%%i"
set "NODE_VERSION=%NODE_VERSION_RAW:~1%"

if not defined NODE_VERSION (
    echo Error: Unable to determine Node.js version. Please install a version between 20.0 and 20.99.
    exit /b 1
)

for /f "tokens=1,2 delims=." %%a in ("%NODE_VERSION%") do (
    set "NODE_MAJOR=%%a"
    set "NODE_MINOR=%%b"
)

if not "%NODE_MAJOR%"=="20" (
    echo Error: Node.js version %NODE_VERSION% detected. Please use a version between 20.0 and 20.99.
    exit /b 1
)

if "%NODE_MINOR%"=="" set "NODE_MINOR=0"

if %NODE_MINOR% GTR 99 (
    echo Error: Node.js version %NODE_VERSION% detected. Please use a version between 20.0 and 20.99.
    exit /b 1
)

echo ^>^> Node.js version %NODE_VERSION% detected
exit /b 0