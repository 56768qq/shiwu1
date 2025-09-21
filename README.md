# 微信云托管示例应用

这是一个适用于微信云托管的Node.js示例应用。

## 项目结构
- `Dockerfile` - Docker镜像构建配置
- `package.json` - 项目依赖配置
- `index.js` - 应用程序入口文件
- `.dockerignore` - Docker构建忽略文件配置

## 功能特性
- 包含健康检查接口 `/__health`（微信云托管必需）
- 基础Express服务器配置
- 环境变量检测功能

## 部署指南
1. 将代码推送到指定的GitHub仓库：git@github.com:56768qq/shiwu1.git
2. 在微信云托管控制台创建服务
3. 选择对应的代码仓库进行部署
4. 等待构建和部署完成

## 本地开发
```bash
# 安装依赖
npm install

# 启动开发服务器
npm start
```

## 健康检查
应用提供了`/_health`接口，用于微信云托管的健康检查。