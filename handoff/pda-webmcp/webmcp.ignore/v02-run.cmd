@echo off
setlocal
set PD_LAN=off
set PD_TEST_MAX_WORKERS=6
set PD_TEST_LOCK_TIMEOUT=75
if /I "%~1"=="tests" goto select
if /I "%~1"=="leave" goto select
if /I "%~1"=="smoke" goto select
if /I "%~1"=="build" goto select
exit /b 2
:select
set "target=webmcp.ignore\v02-verified-%~1"
if exist "%target%.log" exit /b 3
if exist "%target%.exit" exit /b 3
>"%target%.version" echo %DATE% %TIME%
git rev-parse HEAD >>"%target%.version"
if /I "%~1"=="tests" goto tests
if /I "%~1"=="leave" goto leave
if /I "%~1"=="smoke" goto smoke
if /I "%~1"=="build" goto build
exit /b 2
:tests
call pnpm.cmd test >"%target%.log" 2>&1
set "rc=%errorlevel%"
goto done
:leave
call pnpm.cmd run check:leave >"%target%.log" 2>&1
set "rc=%errorlevel%"
goto done
:smoke
node webmcp.ignore\v02-smoke.mjs >"%target%.log" 2>&1
set "rc=%errorlevel%"
goto done
:build
call pnpm.cmd run build >"%target%.log" 2>&1
set "rc=%errorlevel%"
goto done
:done
>"%target%.exit" echo %rc%
>>"%target%.version" echo %DATE% %TIME%
exit /b %rc%
