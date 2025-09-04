@echo off
chcp 65001 >nul
echo 🚀 启动电脑商城导购系统开发环境...

:: 检查Node.js版本
echo Node.js版本:
node -v

:: 检查pnpm版本
echo pnpm版本:
pnpm -v

:: 安装依赖（如果需要）
if not exist "node_modules" (
  echo 📦 安装项目依赖...
  pnpm install
)

:: 运行代码检查
echo 🔍 运行代码检查...
pnpm lint:check

:: 启动开发服务器
echo 🌐 启动开发服务器...
pnpm dev

pause 