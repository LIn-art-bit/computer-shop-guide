# 电脑商城导购系统 (Computer Shop Guide)

一个基于 Vue 3 + Element Plus 的现代化电脑商城导购系统，为用户提供专业的电脑产品推荐和购买指导。

## 🚀 技术栈

- **框架**: Vue 3 (Composition API)
- **构建工具**: Vite
- **状态管理**: Pinia
- **UI 组件库**: Element Plus
- **样式预处理**: SCSS
- **代码规范**: ESLint + Prettier
- **包管理**: pnpm
- **HTTP 客户端**: Axios

## 📁 项目结构

```
computer-shop-guide/
├── public/                 # 静态资源
├── src/
│   ├── api/               # API 接口
│   ├── assets/            # 资源文件
│   ├── components/        # 公共组件
│   │   └── common/        # 通用组件
│   ├── composables/       # 组合式函数
│   ├── router/            # 路由配置
│   ├── stores/            # Pinia 状态管理
│   ├── styles/            # 全局样式
│   │   ├── variables.scss # SCSS 变量
│   │   └── global.scss    # 全局样式
│   ├── utils/             # 工具函数
│   │   ├── index.js       # 通用工具
│   │   ├── request.js     # HTTP 请求封装
│   │   └── storage.js     # 本地存储工具
│   ├── views/             # 页面组件
│   ├── App.vue            # 根组件
│   └── main.js            # 入口文件
├── .vscode/               # VSCode 配置
├── .env                   # 环境变量
├── .eslintrc.js          # ESLint 配置
├── .prettierrc.json      # Prettier 配置
├── vite.config.js        # Vite 配置
└── package.json          # 项目依赖
```

## 🛠️ 开发环境设置

### 环境要求

- Node.js >= 20.19.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
pnpm dev
```

开发服务器将在 http://localhost:3000 启动

### 构建生产版本

```bash
pnpm build
```

### 代码检查

```bash
# 运行 ESLint 检查
pnpm lint

# 代码格式化
pnpm format
```

### 运行测试

```bash
pnpm test:unit
```

## 📋 开发规范

### 代码风格

- 使用 ESLint + Prettier 进行代码规范检查
- 组件名使用 PascalCase
- 文件名使用 kebab-case
- 变量和函数名使用 camelCase

### Git 提交规范

推荐使用约定式提交格式：

```
feat: 新增功能
fix: 修复问题
docs: 文档更新
style: 代码格式调整
refactor: 代码重构
test: 测试相关
chore: 构建过程或辅助工具的变动
```

### 组件开发规范

- 优先使用 Composition API
- 组件 props 需要定义类型和默认值
- 事件使用 defineEmits 声明
- 样式使用 scoped 避免污染

## 🔧 配置说明

### 环境变量

项目使用 `.env` 文件管理环境变量：

```bash
VITE_APP_TITLE=电脑商城导购系统
VITE_APP_PORT=3000
VITE_API_BASE_URL=http://localhost:8080/api
VITE_APP_VERSION=1.0.0
```

### Element Plus 配置

项目已配置 Element Plus 按需引入，无需手动导入组件，可直接使用。

### SCSS 变量

全局 SCSS 变量定义在 `src/styles/variables.scss` 中，包含：

- 主题色彩
- 文字颜色
- 边框颜色
- 间距规范
- 响应式断点

## 📦 主要功能模块

- [ ] 用户认证与授权
- [ ] 产品搜索与筛选
- [ ] 产品详情展示
- [ ] 购物车管理
- [ ] 订单处理
- [ ] 用户个人中心
- [ ] 管理后台

## 🤝 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🆘 常见问题

### 1. 依赖安装失败

```bash
# 清理缓存重新安装
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### 2. ESLint 报错

```bash
# 自动修复 ESLint 错误
pnpm lint
```

### 3. 样式不生效

确保在 `main.js` 中正确引入了样式文件：

```javascript
import './styles/global.scss'
import 'element-plus/dist/index.css'
```
