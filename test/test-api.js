/**
 * API 测试文件
 * 用于测试 Todo List 后端 API 的所有功能
 */

const axios = require('axios');

// API 基础配置
const BASE_URL = 'http://localhost:3000/api';
const API_ENDPOINTS = {
    GET_ALL: '/get-todo',
    ADD: '/add-todo',
    UPDATE: '/update-todo',
    DELETE: '/del-todo'
};

// 测试数据
const testTodos = [
    { value: '学习 Node.js', isCompleted: false },
    { value: '完成项目开发', isCompleted: false },
    { value: '写技术文档', isCompleted: true }
];

/**
 * 延迟函数
 * @param {number} ms - 延迟毫秒数
 * @returns {Promise} 延迟 Promise
 */
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * 打印测试结果
 * @param {string} testName - 测试名称
 * @param {boolean} success - 是否成功
 * @param {any} data - 测试数据
 */
const printTestResult = (testName, success, data = null) => {
    const status = success ? '✅' : '❌';
    console.log(`${status} ${testName}`);
    if (data) {
        console.log(`   数据: ${JSON.stringify(data, null, 2)}`);
    }
    console.log('');
};

/**
 * 测试获取所有待办事项
 */
const testGetAllTodos = async () => {
    try {
        console.log('🧪 测试获取所有待办事项...');
        const response = await axios.get(`${BASE_URL}${API_ENDPOINTS.GET_ALL}`);
        
        if (response.status === 200 && response.data.success) {
            printTestResult('获取所有待办事项', true, {
                count: response.data.count,
                message: response.data.message
            });
            return response.data.data;
        } else {
            printTestResult('获取所有待办事项', false, response.data);
            return [];
        }
    } catch (error) {
        printTestResult('获取所有待办事项', false, {
            error: error.message,
            status: error.response?.status
        });
        return [];
    }
};

/**
 * 测试添加待办事项
 */
const testAddTodo = async (todoData) => {
    try {
        console.log(`🧪 测试添加待办事项: ${todoData.value}`);
        const response = await axios.post(`${BASE_URL}${API_ENDPOINTS.ADD}`, todoData);
        
        if (response.status === 201 && response.data.success) {
            printTestResult('添加待办事项', true, {
                id: response.data.data.id,
                value: response.data.data.value,
                isCompleted: response.data.data.isCompleted
            });
            return response.data.data;
        } else {
            printTestResult('添加待办事项', false, response.data);
            return null;
        }
    } catch (error) {
        printTestResult('添加待办事项', false, {
            error: error.message,
            status: error.response?.status,
            data: error.response?.data
        });
        return null;
    }
};

/**
 * 测试更新待办事项状态
 */
const testUpdateTodo = async (todoId) => {
    try {
        console.log(`🧪 测试更新待办事项状态: ${todoId}`);
        const response = await axios.post(`${BASE_URL}${API_ENDPOINTS.UPDATE}/${todoId}`);
        
        if (response.status === 200 && response.data.success) {
            printTestResult('更新待办事项状态', true, {
                id: response.data.data.id,
                value: response.data.data.value,
                isCompleted: response.data.data.isCompleted
            });
            return response.data.data;
        } else {
            printTestResult('更新待办事项状态', false, response.data);
            return null;
        }
    } catch (error) {
        printTestResult('更新待办事项状态', false, {
            error: error.message,
            status: error.response?.status,
            data: error.response?.data
        });
        return null;
    }
};

/**
 * 测试删除待办事项
 */
const testDeleteTodo = async (todoId) => {
    try {
        console.log(`🧪 测试删除待办事项: ${todoId}`);
        const response = await axios.post(`${BASE_URL}${API_ENDPOINTS.DELETE}/${todoId}`);
        
        if (response.status === 200 && response.data.success) {
            printTestResult('删除待办事项', true, {
                id: response.data.data.id,
                value: response.data.data.value
            });
            return true;
        } else {
            printTestResult('删除待办事项', false, response.data);
            return false;
        }
    } catch (error) {
        printTestResult('删除待办事项', false, {
            error: error.message,
            status: error.response?.status,
            data: error.response?.data
        });
        return false;
    }
};

/**
 * 测试错误情况
 */
const testErrorCases = async () => {
    console.log('🧪 测试错误情况...');
    
    // 测试添加空内容
    try {
        await axios.post(`${BASE_URL}${API_ENDPOINTS.ADD}`, { value: '', isCompleted: false });
        printTestResult('添加空内容验证', false, '应该返回错误但成功了');
    } catch (error) {
        if (error.response?.status === 400) {
            printTestResult('添加空内容验证', true, '正确返回400错误');
        } else {
            printTestResult('添加空内容验证', false, error.response?.data);
        }
    }
    
    // 测试更新无效ID
    try {
        await axios.post(`${BASE_URL}${API_ENDPOINTS.UPDATE}/invalid-id`);
        printTestResult('更新无效ID验证', false, '应该返回错误但成功了');
    } catch (error) {
        if (error.response?.status === 400) {
            printTestResult('更新无效ID验证', true, '正确返回400错误');
        } else {
            printTestResult('更新无效ID验证', false, error.response?.data);
        }
    }
    
    // 测试删除不存在的ID
    try {
        await axios.post(`${BASE_URL}${API_ENDPOINTS.DELETE}/507f1f77bcf86cd799439011`);
        printTestResult('删除不存在ID验证', false, '应该返回错误但成功了');
    } catch (error) {
        if (error.response?.status === 404) {
            printTestResult('删除不存在ID验证', true, '正确返回404错误');
        } else {
            printTestResult('删除不存在ID验证', false, error.response?.data);
        }
    }
};

/**
 * 运行完整测试套件
 */
const runFullTest = async () => {
    console.log('🚀 开始运行 Todo List API 测试套件\n');
    
    // 1. 获取初始待办事项列表
    await testGetAllTodos();
    await delay(1000);
    
    // 2. 添加测试待办事项
    const addedTodos = [];
    for (const todo of testTodos) {
        const addedTodo = await testAddTodo(todo);
        if (addedTodo) {
            addedTodos.push(addedTodo);
        }
        await delay(500);
    }
    
    // 3. 再次获取所有待办事项
    await testGetAllTodos();
    await delay(1000);
    
    // 4. 更新第一个待办事项的状态
    if (addedTodos.length > 0) {
        await testUpdateTodo(addedTodos[0].id);
        await delay(500);
    }
    
    // 5. 删除最后一个待办事项
    if (addedTodos.length > 0) {
        await testDeleteTodo(addedTodos[addedTodos.length - 1].id);
        await delay(500);
    }
    
    // 6. 最终获取待办事项列表
    await testGetAllTodos();
    await delay(1000);
    
    // 7. 测试错误情况
    await testErrorCases();
    
    console.log('🎉 测试套件执行完成！');
};

/**
 * 检查服务器是否运行
 */
const checkServerStatus = async () => {
    try {
        const response = await axios.get('http://localhost:3000/');
        console.log('✅ 服务器运行正常');
        return true;
    } catch (error) {
        console.log('❌ 服务器未运行，请先启动服务器');
        return false;
    }
};

// 主执行函数
const main = async () => {
    console.log('🔍 检查服务器状态...');
    const serverRunning = await checkServerStatus();
    
    if (serverRunning) {
        await runFullTest();
    } else {
        console.log('请先运行: node app.js');
    }
};

// 如果直接运行此文件，则执行测试
if (require.main === module) {
    main().catch(console.error);
}

module.exports = {
    testGetAllTodos,
    testAddTodo,
    testUpdateTodo,
    testDeleteTodo,
    testErrorCases,
    runFullTest
};
