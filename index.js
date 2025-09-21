const express = require('express');
const app = express();
const PORT = process.env.PORT || 80;

// 解析JSON请求体
app.use(express.json());

// 健康检查接口（微信云托管需要）
app.get('/_health', (req, res) => {
  res.status(200).send('OK');
});

// 示例接口
app.get('/', (req, res) => {
  res.send('微信云托管示例应用已启动');
});

// 微信云托管环境变量检查
app.get('/env', (req, res) => {
  res.json({
    node_env: process.env.NODE_ENV,
    wechat_env: process.env.WECHAT_CLOUD_ENV || '未设置'
  });
});

// 错误处理中间件
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});