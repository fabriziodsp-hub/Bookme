@echo off
rem Double-click to open only the Cloudflare tunnel; the Docker demo must already be running.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0demo-online.ps1" -TunnelOnly %*
