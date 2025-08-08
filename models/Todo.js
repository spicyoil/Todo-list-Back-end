/**
 * Todo 数据模型
 * 定义待办事项的数据结构和验证规则
 */

const mongoose = require('mongoose');

// 定义 Todo 模型的 Schema
const todoSchema = new mongoose.Schema({
    // 待办事项内容
    value: {
        type: String,
        required: [true, '待办事项内容不能为空'],
        trim: true, // 自动去除首尾空格
        minlength: [1, '待办事项内容至少需要1个字符'],
        maxlength: [500, '待办事项内容不能超过500个字符']
    },
    
    // 完成状态
    isCompleted: {
        type: Boolean,
        default: false, // 默认为未完成状态
        required: true
    }
}, {
    // 添加时间戳字段（createdAt 和 updatedAt）
    timestamps: true,
    
    // 配置 JSON 序列化选项
    toJSON: {
        // 将 _id 转换为 id
        transform: function(doc, ret) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.__v;
            return ret;
        }
    }
});

// 添加索引以提高查询性能
todoSchema.index({ isCompleted: 1 }); // 按完成状态建立索引
todoSchema.index({ createdAt: -1 }); // 按创建时间建立索引

// 添加实例方法
todoSchema.methods.toggleStatus = function() {
    /**
     * 切换待办事项的完成状态
     * @returns {Boolean} 切换后的状态
     */
    this.isCompleted = !this.isCompleted;
    return this.isCompleted;
};

// 添加静态方法
todoSchema.statics.findByStatus = function(isCompleted) {
    /**
     * 根据完成状态查找待办事项
     * @param {Boolean} isCompleted - 完成状态
     * @returns {Promise<Array>} 符合条件的待办事项数组
     */
    return this.find({ isCompleted }).sort({ createdAt: -1 });
};

// 添加中间件（钩子函数）
todoSchema.pre('save', function(next) {
    /**
     * 保存前的预处理
     * 可以在这里添加额外的验证逻辑
     */
    console.log(`📝 保存待办事项: ${this.value}`);
    next();
});

todoSchema.post('save', function(doc) {
    /**
     * 保存后的后处理
     * 可以在这里添加日志记录等操作
     */
    console.log(`✅ 待办事项保存成功，ID: ${doc._id}`);
});

// 创建并导出 Todo 模型
// 注意：这里使用 'list' 作为集合名称，符合需求要求
const Todo = mongoose.model('Todo', todoSchema, 'list');

module.exports = Todo;
