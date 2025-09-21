# 使用官方Node.js运行时作为父镜像
FROM node:16-alpine

# 设置工作目录
WORKDIR /app

# 复制package.json和package-lock.json到工作目录
COPY package*.json ./

# 安装依赖
RUN npm install --production

# 复制应用程序代码到工作目录
COPY . .

# 暴露端口（微信云托管默认使用80端口）
EXPOSE 80

# 设置环境变量
ENV NODE_ENV=production

# 运行应用程序
CMD ["node", "index.js"]