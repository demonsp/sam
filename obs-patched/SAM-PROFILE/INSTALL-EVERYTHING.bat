@echo off
title SAM POKER - Installer (OBS profile + chat dock)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0install-profile.ps1"
echo.
echo  All done. Remaining one-time steps are in README-IMPORT.txt:
echo  1) Import SAM-STREAMER-XL.streamDeckProfile in the Stream Deck app
echo  2) Pick poker windows + 3 cameras + mic in OBS (Sources list)
echo  3) Settings ^> Stream: paste your stream key once
echo.
pause
