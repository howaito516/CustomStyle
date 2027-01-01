@echo off
setlocal
cd /d "%~dp0"
if exist "runtime\node.exe" goto bundled
where node >nul 2>nul
if errorlevel 1 goto download
node -e "if(parseInt(process.versions.node)<20)process.exit(1)" >nul 2>nul
if errorlevel 1 goto download
node server.js --local-only --open
goto finished

:bundled
"runtime\node.exe" server.js --local-only --open
goto finished

:download
echo CustomStyle needs Node.js. The official portable runtime will be downloaded from nodejs.org.
echo This is a one-time download of approximately 90 MB. No system installation is required.
choice /C YN /M "Download and start CustomStyle"
if errorlevel 2 exit /b 1
powershell.exe -NoProfile -Command "$ErrorActionPreference='Stop'; try { $arch=$env:PROCESSOR_ARCHITECTURE; if ($arch -eq 'ARM64') { $platform='win-arm64'; $hash='d195496fd982b3eb399836039a4e94a110c887aa500d33ac3e4c0a4f347de096' } elseif ($arch -eq 'AMD64') { $platform='win-x64'; $hash='48d1892809ac34d21aed7b21b3fbf6d6a4273b34a6637215e02f2d8fcefcb38e' } else { throw 'Windows x64 or ARM64 is required.' }; [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; New-Item -ItemType Directory -Force -Path 'runtime' | Out-Null; $temp='runtime\node.download'; Invoke-WebRequest -UseBasicParsing -Uri ('https://nodejs.org/dist/v24.24.0/'+$platform+'/node.exe') -OutFile $temp; if ((Get-FileHash -Algorithm SHA256 -LiteralPath $temp).Hash -ne $hash) { Remove-Item -LiteralPath $temp; throw 'Node.js checksum mismatch.' }; Move-Item -LiteralPath $temp -Destination 'runtime\node.exe' -Force; Write-Host 'Node.js verified.' } catch { Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 goto failed
goto bundled

:finished
if errorlevel 1 goto failed
exit /b 0
:failed
echo CustomStyle could not start.
pause
exit /b 1
