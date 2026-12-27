@echo off
title SAM POKER - OBS Profile Installer
set "SRC=%~dp0SAM-PROFILE\SAM-STREAMER"
set "DST=%APPDATA%\obs-studio\basic\profiles\SAM-STREAMER"
if not exist "%DST%" mkdir "%DST%"
copy /Y "%SRC%\basic.ini" "%DST%\basic.ini" >nul
if errorlevel 1 goto fail
echo.
echo  SAM-STREAMER OBS profile installed.
echo  Now open OBS Studio and choose Profile menu (top) -> SAM-STREAMER.
echo  Global hotkeys: Ctrl+Shift+F9 Stream, Ctrl+Shift+F10 Record,
echo  Ctrl+Shift+F11 Replay Buffer, Ctrl+Shift+F12 Save Replay,
echo  Ctrl+Alt+Enter Transition, Ctrl+Alt+S Studio Mode.
echo.
pause
exit /b 0
:fail
echo ERROR: could not copy profile. Check that OBS is installed.
pause
exit /b 1
