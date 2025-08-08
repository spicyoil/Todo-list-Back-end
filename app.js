/**
 * Todo List 后端应用主文件
 * 基于 Node.js 和 Express 框架构建的 RESTful API 服务
 */

// 导入必要的模块
const express = require('express');
const cors = require('cors');
const path = require('path');

// 导入路由模块
const todoRoutes = require('./routes/todoRoutes');

// 导入数据库配置
const { connectDatabase, setupDatabaseListeners } = require('./config/database');

// 创建 Express 应用实例
const app = express();

// 设置服务器端口，优先使用环境变量，默认为 3000
const PORT = process.env.PORT || 3000;

// 中间件配置
// 启用 CORS 跨域请求支持
app.use(cors());

// 解析 JSON 格式的请求体
app.use(express.json());

// 解析 URL 编码的请求体
app.use(express.urlencoded({ extended: true }));

// 添加请求日志中间件
app.use((req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    next();
});

// 设置数据库连接监听器
setupDatabaseListeners();

// 连接 MongoDB 数据库
connectDatabase()
    .then(() => {
        console.log('✅ 数据库连接初始化完成');
    })
    .catch((error) => {
        console.error('❌ 数据库连接初始化失败:', error.message);
        process.exit(1);
    });

// 注册 API 路由
app.use('/api', todoRoutes);

// 根路径响应
app.get('/', (req, res) => {
    res.json({
        message: 'Todo List API 服务运行正常',
        version: '1.0.0',
        endpoints: {
            'GET /api/get-todo': '获取所有待办事项',
            'POST /api/add-todo': '添加新待办事项',
            'POST /api/update-todo/:id': '更新待办事项状态',
            'POST /api/del-todo/:id': '删除待办事项'
        }
    });
});

// 404 错误处理中间件
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: `路径 ${req.originalUrl} 不存在`
    });
});

// 全局错误处理中间件
app.use((error, req, res, next) => {
    console.error('❌ 服务器错误:', error);
    res.status(500).json({
        success: false,
        message: '服务器内部错误',
        error: process.env.NODE_ENV === 'development' ? error.message : '请稍后重试'
    });
});

// 启动服务器
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Todo List API 服务器启动成功`);
    console.log(`📍 服务器地址: http://0.0.0.0:${PORT}`);
    console.log(`📅 启动时间: ${new Date().toISOString()}`);
});

// 优雅关闭处理
process.on('SIGINT', async () => {
    console.log('\n🛑 正在关闭服务器...');
    try {
        const { disconnectDatabase } = require('./config/database');
        await disconnectDatabase();
        console.log('✅ 服务器已安全关闭');
        process.exit(0);
    } catch (error) {
        console.error('❌ 关闭服务器时发生错误:', error.message);
        process.exit(1);
    }
});

// 导出应用实例（用于测试）
module.exports = app;
