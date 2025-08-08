/**
 * Todo 路由模块
 * 实现所有待办事项相关的 RESTful API 接口
 */

const express = require('express');
const Todo = require('../models/Todo');

// 创建路由器实例
const router = express.Router();

/**
 * 1. 查询所有待办事项
 * GET /api/get-todo
 * 功能：从数据库的'list'集合中查询并返回所有待办事项
 */
router.get('/get-todo', async (req, res) => {
    try {
        // 查询所有待办事项，按创建时间倒序排列
        const todos = await Todo.find({}).sort({ createdAt: -1 });
        
        console.log(`📋 成功获取 ${todos.length} 个待办事项`);
        
        // 返回成功响应
        res.status(200).json({
            success: true,
            message: '获取待办事项列表成功',
            data: todos,
            count: todos.length
        });
        
    } catch (error) {
        console.error('❌ 获取待办事项失败:', error.message);
        res.status(500).json({
            success: false,
            message: '获取待办事项列表失败',
            error: error.message
        });
    }
});

/**
 * 2. 添加新的待办事项
 * POST /api/add-todo
 * 功能：向'list'集合中添加新的待办事项
 */
router.post('/add-todo', async (req, res) => {
    try {
        const { value, isCompleted = false } = req.body;
        
        // 输入验证
        if (!value || typeof value !== 'string' || value.trim().length === 0) {
            return res.status(400).json({
                success: false,
                message: '待办事项内容不能为空'
            });
        }
        
        if (typeof isCompleted !== 'boolean') {
            return res.status(400).json({
                success: false,
                message: 'isCompleted 必须是布尔值'
            });
        }
        
        // 创建新的待办事项
        const newTodo = new Todo({
            value: value.trim(),
            isCompleted
        });
        
        // 保存到数据库
        const savedTodo = await newTodo.save();
        
        console.log(`➕ 成功添加新待办事项: ${savedTodo.value}`);
        
        // 返回成功响应
        res.status(201).json({
            success: true,
            message: '待办事项添加成功',
            data: savedTodo
        });
        
    } catch (error) {
        console.error('❌ 添加待办事项失败:', error.message);
        
        // 处理 Mongoose 验证错误
        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: '数据验证失败',
                error: Object.values(error.errors).map(err => err.message)
            });
        }
        
        res.status(500).json({
            success: false,
            message: '添加待办事项失败',
            error: error.message
        });
    }
});

/**
 * 3. 更新待办事项状态
 * POST /api/update-todo/:id
 * 功能：根据 id 更新指定待办事项的完成状态（将 isCompleted 值取反）
 */
router.post('/update-todo/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // 验证 ID 格式
        if (!id || !require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: '无效的待办事项ID'
            });
        }
        
        // 查找待办事项
        const todo = await Todo.findById(id);
        
        if (!todo) {
            return res.status(404).json({
                success: false,
                message: '待办事项不存在'
            });
        }
        
        // 切换完成状态
        const previousStatus = todo.isCompleted;
        todo.toggleStatus();
        
        // 保存更新
        const updatedTodo = await todo.save();
        
        console.log(`🔄 待办事项状态已更新: ${todo.value} (${previousStatus} → ${updatedTodo.isCompleted})`);
        
        // 返回成功响应
        res.status(200).json({
            success: true,
            message: '待办事项状态更新成功',
            data: updatedTodo
        });
        
    } catch (error) {
        console.error('❌ 更新待办事项状态失败:', error.message);
        res.status(500).json({
            success: false,
            message: '更新待办事项状态失败',
            error: error.message
        });
    }
});

/**
 * 4. 删除待办事项
 * POST /api/del-todo/:id
 * 功能：根据 id 删除指定的待办事项
 */
router.post('/del-todo/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // 验证 ID 格式
        if (!id || !require('mongoose').Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: '无效的待办事项ID'
            });
        }
        
        // 查找并删除待办事项
        const deletedTodo = await Todo.findByIdAndDelete(id);
        
        if (!deletedTodo) {
            return res.status(404).json({
                success: false,
                message: '待办事项不存在'
            });
        }
        
        console.log(`🗑️ 成功删除待办事项: ${deletedTodo.value}`);
        
        // 返回成功响应
        res.status(200).json({
            success: true,
            message: '待办事项删除成功',
            data: {
                id: deletedTodo._id,
                value: deletedTodo.value,
                isCompleted: deletedTodo.isCompleted
            }
        });
        
    } catch (error) {
        console.error('❌ 删除待办事项失败:', error.message);
        res.status(500).json({
            success: false,
            message: '删除待办事项失败',
            error: error.message
        });
    }
});

/**
 * 额外的实用接口：根据状态查询待办事项
 * GET /api/get-todo/status/:status
 * 功能：根据完成状态查询待办事项
 */
router.get('/get-todo/status/:status', async (req, res) => {
    try {
        const { status } = req.params;
        
        // 验证状态参数
        if (status !== 'completed' && status !== 'pending') {
            return res.status(400).json({
                success: false,
                message: '状态参数必须是 "completed" 或 "pending"'
            });
        }
        
        const isCompleted = status === 'completed';
        const todos = await Todo.findByStatus(isCompleted);
        
        console.log(`📋 成功获取 ${status} 状态的待办事项: ${todos.length} 个`);
        
        res.status(200).json({
            success: true,
            message: `获取${status === 'completed' ? '已完成' : '待完成'}待办事项成功`,
            data: todos,
            count: todos.length
        });
        
    } catch (error) {
        console.error('❌ 根据状态查询待办事项失败:', error.message);
        res.status(500).json({
            success: false,
            message: '查询待办事项失败',
            error: error.message
        });
    }
});

module.exports = router;
