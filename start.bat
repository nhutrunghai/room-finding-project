@echo off
setlocal
set "WEBGIS_ROOT=%~dp0"
for %%F in (index.html app.js style.css data\rooms.geojson data\transport-areas.geojson) do (
    if not exist "%WEBGIS_ROOT%%%F" (
        echo Thieu %%F. Hay giai nen toan bo du an truoc khi chay.
        goto fail
    )
)
set "PY=py -3"
py -3 -c "from http.server import ThreadingHTTPServer" >nul 2>&1
if errorlevel 1 (
    set "PY=python"
    python -c "from http.server import ThreadingHTTPServer" >nul 2>&1
    if errorlevel 1 (
        echo Hay cai Python 3.7 tro len va chon Add Python to PATH.
        goto fail
    )
)
%PY% -c "import os, http.server, webbrowser; os.chdir(os.environ['WEBGIS_ROOT']); s = http.server.ThreadingHTTPServer(('127.0.0.1', 8000), http.server.SimpleHTTPRequestHandler); url = 'http://127.0.0.1:8000/'; print('WebGIS:', url, '- Nhan Ctrl+C de dung.'); webbrowser.open(url); s.serve_forever()"
if not errorlevel 1 exit /b 0
echo Khong khoi dong duoc WebGIS. Kiem tra cong 8000.
:fail
pause
exit /b 1
