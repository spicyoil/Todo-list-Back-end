/**
 * 验证工具函数
 * 提供通用的输入验证功能
 */

/**
 * 验证 MongoDB ObjectId 格式
 * @param {string} id - 要验证的ID字符串
 * @returns {boolean} 是否为有效的 ObjectId
 */
const isValidObjectId = (id) => {
    const mongoose = require('mongoose');
    return mongoose.Types.ObjectId.isValid(id);
};

/**
 * 验证待办事项内容
 * @param {string} value - 待办事项内容
 * @returns {object} 验证结果 { isValid: boolean, message: string }
 */
const validateTodoValue = (value) => {
    if (!value) {
        return {
            isValid: false,
            message: '待办事项内容不能为空'
        };
    }
    
    if (typeof value !== 'string') {
        return {
            isValid: false,
            message: '待办事项内容必须是字符串'
        };
    }
    
    const trimmedValue = value.trim();
    if (trimmedValue.length === 0) {
        return {
            isValid: false,
            message: '待办事项内容不能只包含空格'
        };
    }
    
    if (trimmedValue.length > 500) {
        return {
            isValid: false,
            message: '待办事项内容不能超过500个字符'
        };
    }
    
    return {
        isValid: true,
        message: '验证通过'
    };
};

/**
 * 验证完成状态
 * @param {any} isCompleted - 完成状态值
 * @returns {object} 验证结果 { isValid: boolean, message: string }
 */
const validateCompletionStatus = (isCompleted) => {
    if (typeof isCompleted !== 'boolean') {
        return {
            isValid: false,
            message: 'isCompleted 必须是布尔值'
        };
    }
    
    return {
        isValid: true,
        message: '验证通过'
    };
};

/**
 * 验证分页参数
 * @param {number} page - 页码
 * @param {number} limit - 每页数量
 * @returns {object} 验证结果 { isValid: boolean, message: string, data: object }
 */
const validatePagination = (page = 1, limit = 10) => {
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    
    if (isNaN(pageNum) || pageNum < 1) {
        return {
            isValid: false,
            message: '页码必须是大于0的整数'
        };
    }
    
    if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
        return {
            isValid: false,
            message: '每页数量必须是1-100之间的整数'
        };
    }
    
    return {
        isValid: true,
        message: '验证通过',
        data: {
            page: pageNum,
            limit: limitNum,
            skip: (pageNum - 1) * limitNum
        }
    };
};

/**
 * 清理和标准化输入数据
 * @param {object} data - 原始数据
 * @returns {object} 清理后的数据
 */
const sanitizeInput = (data) => {
    const sanitized = {};
    
    // 清理字符串字段
    if (data.value && typeof data.value === 'string') {
        sanitized.value = data.value.trim();
    }
    
    // 标准化布尔字段
    if (data.isCompleted !== undefined) {
        sanitized.isCompleted = Boolean(data.isCompleted);
    }
    
    return sanitized;
};

/**
 * 生成错误响应对象
 * @param {string} message - 错误消息
 * @param {number} statusCode - HTTP状态码
 * @param {any} details - 错误详情
 * @returns {object} 标准化的错误响应
 */
const createErrorResponse = (message, statusCode = 400, details = null) => {
    const response = {
        success: false,
        message,
        statusCode
    };
    
    if (details) {
        response.details = details;
    }
    
    return response;
};

/**
 * 生成成功响应对象
 * @param {string} message - 成功消息
 * @param {any} data - 响应数据
 * @param {number} statusCode - HTTP状态码
 * @returns {object} 标准化的成功响应
 */
const createSuccessResponse = (message, data = null, statusCode = 200) => {
    const response = {
        success: true,
        message,
        statusCode
    };
    
    if (data !== null) {
        response.data = data;
    }
    
    return response;
};

module.exports = {
    isValidObjectId,
    validateTodoValue,
    validateCompletionStatus,
    validatePagination,
    sanitizeInput,
    createErrorResponse,
    createSuccessResponse
};
