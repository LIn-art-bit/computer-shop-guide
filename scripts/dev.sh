#!/bin/bash

# 电脑商城导购系统开发启动脚本

echo "🚀 启动电脑商城导购系统开发环境..."

# 检查Node.js版本
node_version=$(node -v)
echo "Node.js版本: $node_version"

# 检查pnpm版本
pnpm_version=$(pnpm -v)
echo "pnpm版本: $pnpm_version"

# 安装依赖（如果需要）
if [ ! -d "node_modules" ]; then
  echo "📦 安装项目依赖..."
  pnpm install
fi

# 运行代码检查
echo "🔍 运行代码检查..."
pnpm lint:check

# 启动开发服务器
echo "🌐 启动开发服务器..."
pnpm dev 