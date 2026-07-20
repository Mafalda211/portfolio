@echo off
cd /d "g:\zpj"
"C:\Program Files\nodejs\npm.cmd" install --registry=https://registry.npmmirror.com
echo npm install completed with exit code: %errorlevel%
pause
