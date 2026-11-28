@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
rem =====================================================
rem  RC Client - 合并分卷脚本
rem  把 minecraft-forge-1.8.9-11.15.1.2318.zip.001 ~ .008
rem  合并回单个 zip 文件
rem =====================================================
set BASE=minecraft-forge-1.8.9-11.15.1.2318.zip
cd /d "%~dp0"

if exist "%BASE%" (
  echo 目标文件已存在：%BASE%
  echo 请先删除或改名后再运行。
  pause
  exit /b 1
)

set LIST=
for %%f in ("%BASE%.0*") do set LIST=!LIST!+"%%~ff"

echo 正在合并分卷 ...
copy /b %LIST% "%BASE%" >nul
if errorlevel 1 (
  echo 合并失败。
  pause
  exit /b 1
)

echo 合并完成：%BASE%
echo 校验 SHA256 ...
certutil -hashfile "%BASE%" SHA256
pause
