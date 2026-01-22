# ABO人格密码测试网站复刻计划

## 项目概述
复刻一个ABO人格密码测试网站，功能包括人格测试、结果展示和社交分享。

## 技术栈
- React 18
- Vite
- Tailwind CSS
- JavaScript

## 实现步骤

### 1. 项目初始化
- 使用Vite创建React项目
- 配置Tailwind CSS
- 设置项目基本结构

### 2. 页面结构实现
- 实现网站的基本HTML结构
- 添加meta标签和社交媒体分享配置
- 实现深色主题样式

### 3. 核心功能实现
- 测试题页面设计与实现
- 测试逻辑处理
- 结果展示页面
- 人格类型分析内容

### 4. 交互功能
- 答题流程控制
- 结果计算逻辑
- 社交分享功能

### 5. 优化与测试
- 响应式设计适配
- 性能优化
- 功能测试

## 预期文件结构
```
ABO/
├── src/
│   ├── components/
│   │   ├── TestQuestions.jsx
│   │   ├── ResultDisplay.jsx
│   │   └── ShareButtons.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Test.jsx
│   │   └── Result.jsx
│   ├── utils/
│   │   ├── testData.js
│   │   └── calculation.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```