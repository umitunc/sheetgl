@echo off
setlocal enabledelayedexpansion

pushd "%~dp0.."

set "NO_PAUSE=0"
set "SKIP_E2E=0"
set "WITH_COVERAGE=0"
set "FAILED=0"

:parse_args
if "%~1"=="" goto args_done
if /i "%~1"=="--no-pause" set "NO_PAUSE=1"
if /i "%~1"=="--ci" set "NO_PAUSE=1"
if /i "%~1"=="--skip-e2e" set "SKIP_E2E=1"
if /i "%~1"=="--coverage" set "WITH_COVERAGE=1"
shift
goto parse_args

:args_done
for /f "delims=" %%v in ('node -p "require('./package.json').version"') do set "PKG_VER=%%v"

echo ============================================================================
echo   SheetGL v%PKG_VER% - Tum Testler ve Kalite Dogrulama Paketi
echo ============================================================================
echo   Mod: NO_PAUSE=%NO_PAUSE% ^| SKIP_E2E=%SKIP_E2E% ^| COVERAGE=%WITH_COVERAGE%
echo.

REM [1/6] Statik Analiz / Lint
echo [1/6] Statik analiz (oxlint) calistiriliyor: npm run lint ...
call npm run lint
if errorlevel 1 (
    echo [HATA] Lint kontrolu basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] Lint kontrolu basarili.
echo.

REM [2/6] TypeScript Tip Kontrolu (Demo + Lib)
echo [2/6] TypeScript tip kontrolu calistiriliyor (app + lib)...
call npx tsc -b --noEmit
if errorlevel 1 (
    echo [HATA] Demo/App TypeScript tip kontrolu basarisiz oldu!
    set "FAILED=1"
    goto finish
)
call npx tsc -p tsconfig.lib.json --noEmit
if errorlevel 1 (
    echo [HATA] Kutuphane TypeScript tip kontrolu basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] TypeScript tip kontrolu basarili.
echo.

REM [3/6] Birim ve Entegrasyon Testleri (Vitest)
if "%WITH_COVERAGE%"=="1" (
    echo [3/6] Vitest birim ^& entegrasyon testleri + kapsam raporu calistiriliyor...
    call npm run test:coverage
) else (
    echo [3/6] Vitest birim ^& entegrasyon testleri calistiriliyor: npm test ...
    call npm test
)
if errorlevel 1 (
    echo [HATA] Vitest testleri basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] Tum Vitest birim ^& entegrasyon testleri gecti.
echo.

REM [4/6] Tam Uretim Derlemesi (Demo + Lib)
echo [4/6] Tam uretim derlemesi calistiriliyor: npm run build ...
call npm run build
if errorlevel 1 (
    echo [HATA] Uretim derlemesi basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] Demo ve kutuphane derlemeleri basarili.
echo.

REM [5/6] CLI Doctor ve Paket Butunlugu
echo [5/6] CLI doctor ve npm pack dogrulamasi calistiriliyor...
call npm run doctor
if errorlevel 1 (
    echo [HATA] CLI doctor kontrolu basarisiz oldu!
    set "FAILED=1"
    goto finish
)
call npm run pack:check >nul
if errorlevel 1 (
    echo [HATA] npm pack --dry-run basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] CLI ve paket butunlugu dogrulandi.
echo.

REM [6/6] E2E Tarayici Testleri (Playwright)
if "%SKIP_E2E%"=="1" (
    echo [6/6] E2E tarayici testleri --skip-e2e ile atlandi.
    echo.
    goto finish
)

echo [6/6] Playwright E2E tarayici testleri calistiriliyor: npm run test:e2e ...
call npm run test:e2e
if errorlevel 1 (
    echo [HATA] E2E tarayici testleri basarisiz oldu!
    set "FAILED=1"
    goto finish
)
echo [OK] Tum E2E tarayici testleri gecti.
echo.

:finish
echo ============================================================================
if "%FAILED%"=="0" (
    echo   [BASARILI] SheetGL v%PKG_VER% tum kalite ve test kapilarindan gecti!
) else (
    echo   [BASARISIZ] Test paketinde hata olustu! Lutfen yukaridaki ciktiyi inceleyin.
)
echo ============================================================================
popd
if "%NO_PAUSE%"=="0" pause
exit /b %FAILED%
