/**
 * 数据库配置文件
 * 管理 MongoDB 连接和配置
 */

const mongoose = require('mongoose');

// 数据库连接配置
const DB_CONFIG = {
    // MongoDB 连接 URI
    uri: 'mongodb://root:58r7z9bf@test-db-mongodb.ns-56nwuwbq.svc:27017',
    
    // 连接选项
    options: {
        // 连接池配置
        maxPoolSize: 10, // 最大连接池大小
        minPoolSize: 2,  // 最小连接池大小
        // 超时配置
        serverSelectionTimeoutMS: 5000, // 服务器选择超时
        socketTimeoutMS: 45000,         // Socket 超时
        // 重试配置
        retryWrites: true,
        retryReads: true
    }
};

/**
 * 连接数据库
 * @returns {Promise} 连接结果
 */
const connectDatabase = async () => {
    try {
        console.log('🔌 正在连接 MongoDB 数据库...');
        
        const connection = await mongoose.connect(DB_CONFIG.uri, DB_CONFIG.options);
        
        console.log('✅ MongoDB 数据库连接成功');
        console.log(`📍 数据库地址: ${DB_CONFIG.uri.split('@')[1]}`);
        console.log(`🔗 连接状态: ${connection.connection.readyState === 1 ? '已连接' : '未连接'}`);
        
        return connection;
        
    } catch (error) {
        console.error('❌ MongoDB 数据库连接失败:', error.message);
        throw error;
    }
};

/**
 * 断开数据库连接
 * @returns {Promise} 断开结果
 */
const disconnectDatabase = async () => {
    try {
        await mongoose.connection.close();
        console.log('✅ MongoDB 数据库连接已断开');
    } catch (error) {
        console.error('❌ 断开数据库连接失败:', error.message);
        throw error;
    }
};

/**
 * 获取数据库连接状态
 * @returns {object} 连接状态信息
 */
const getConnectionStatus = () => {
    const states = {
        0: '已断开',
        1: '已连接',
        2: '正在连接',
        3: '正在断开'
    };
    
    return {
        readyState: mongoose.connection.readyState,
        status: states[mongoose.connection.readyState] || '未知状态',
        host: mongoose.connection.host,
        port: mongoose.connection.port,
        name: mongoose.connection.name
    };
};

/**
 * 数据库连接事件监听器
 */
const setupDatabaseListeners = () => {
    // 连接成功事件
    mongoose.connection.on('connected', () => {
        console.log('✅ MongoDB 连接已建立');
    });
    
    // 连接错误事件
    mongoose.connection.on('error', (error) => {
        console.error('❌ MongoDB 连接错误:', error);
    });
    
    // 连接断开事件
    mongoose.connection.on('disconnected', () => {
        console.log('⚠️  MongoDB 连接已断开');
    });
    
    // 重新连接事件
    mongoose.connection.on('reconnected', () => {
        console.log('🔄 MongoDB 连接已重新建立');
    });
    
    // 连接关闭事件
    mongoose.connection.on('close', () => {
        console.log('🔒 MongoDB 连接已关闭');
    });
};

module.exports = {
    connectDatabase,
    disconnectDatabase,
    getConnectionStatus,
    setupDatabaseListeners,
    DB_CONFIG
};
