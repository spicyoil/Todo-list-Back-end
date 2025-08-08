# Todo List 后端 API

一个基于 Node.js 和 Express 框架构建的 Todo List 后端项目，提供完整的 RESTful API 接口来管理待办事项。

## 🚀 功能特性

- ✅ 完整的 CRUD 操作（创建、读取、更新、删除）
- 🔄 RESTful API 设计
- 🗄️ MongoDB 数据库集成
- 🔒 输入验证和错误处理
- 📝 详细的日志记录
- 🧪 完整的测试套件
- 🛡️ 异步/等待语法
- 📊 数据库连接池管理

## 📋 API 接口

### 1. 查询所有待办事项
- **接口**: `GET /api/get-todo`
- **功能**: 从数据库的'list'集合中查询并返回所有待办事项
- **参数**: 无
- **返回**: 包含所有待办事项的数组

**响应示例**:
```json
{
  "success": true,
  "message": "获取待办事项列表成功",
  "data": [
    {
      "id": "507f1f77bcf86cd799439011",
      "value": "学习 Node.js",
      "isCompleted": false,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "count": 1
}
```

### 2. 添加新的待办事项
- **接口**: `POST /api/add-todo`
- **功能**: 向'list'集合中添加新的待办事项
- **参数**:
  ```json
  {
    "value": "string",      // 待办事项的具体内容
    "isCompleted": false    // 是否完成，默认为 false
  }
  ```
- **返回**: 新添加的待办事项对象，包含自动生成的唯一 id

### 3. 更新待办事项状态
- **接口**: `POST /api/update-todo/:id`
- **功能**: 根据 id 更新指定待办事项的完成状态（将 isCompleted 值取反）
- **参数**: id (路径参数)
- **返回**: 更新后的待办事项对象

### 4. 删除待办事项
- **接口**: `POST /api/del-todo/:id`
- **功能**: 根据 id 删除指定的待办事项
- **参数**: id (路径参数)
- **返回**: 删除操作的结果状态

### 5. 根据状态查询待办事项（额外功能）
- **接口**: `GET /api/get-todo/status/:status`
- **功能**: 根据完成状态查询待办事项
- **参数**: status (路径参数，值为 "completed" 或 "pending")
- **返回**: 符合条件的待办事项数组

## 🛠️ 技术栈

- **运行时**: Node.js
- **框架**: Express.js
- **数据库**: MongoDB
- **ODM**: Mongoose
- **跨域**: CORS
- **测试**: Axios

## 📦 安装和运行

### 1. 安装依赖
```bash
npm install
```

### 2. 启动服务器
```bash
# 生产环境
npm start

# 开发环境（需要安装 nodemon）
npm run dev
```

### 3. 运行测试
```bash
npm test
```

## 🗄️ 数据库配置

项目使用 MongoDB 数据库，连接配置如下：
- **连接地址**: `mongodb://root:58r7z9bf@test-db-mongodb.ns-56nwuwbq.svc:27017`
- **集合名称**: `list`
- **连接池**: 最大 10 个连接，最小 2 个连接

## 📁 项目结构

```
project/
├── app.js                 # 主应用文件
├── package.json           # 项目配置
├── README.md             # 项目文档
├── models/
│   └── Todo.js           # Todo 数据模型
├── routes/
│   └── todoRoutes.js     # API 路由
├── config/
│   └── database.js       # 数据库配置
├── utils/
│   └── validation.js     # 验证工具函数
└── test/
    └── test-api.js       # API 测试文件
```

## 🔧 配置说明

### 环境变量
- `PORT`: 服务器端口（默认: 3000）
- `NODE_ENV`: 运行环境（development/production）

### 数据库配置
数据库连接配置位于 `config/database.js` 文件中，包括：
- 连接池设置
- 超时配置
- 重试机制
- 事件监听

## 🧪 测试

项目包含完整的 API 测试套件，测试文件位于 `test/test-api.js`。

### 测试内容
- ✅ 获取所有待办事项
- ✅ 添加新待办事项
- ✅ 更新待办事项状态
- ✅ 删除待办事项
- ✅ 错误情况处理
- ✅ 输入验证

### 运行测试
```bash
# 确保服务器正在运行
node app.js
# 在另一个终端运行测试
npm test
```

## 📝 日志记录

项目实现了详细的日志记录功能：
- 请求日志：记录所有 API 请求
- 数据库操作日志：记录增删改查操作
- 错误日志：记录详细的错误信息
- 连接状态日志：记录数据库连接状态

## 🔒 错误处理

项目实现了完善的错误处理机制：
- 输入验证错误（400）
- 资源不存在错误（404）
- 服务器内部错误（500）
- 数据库连接错误
- 优雅关闭处理

## 🚀 部署

### 生产环境部署
1. 确保 MongoDB 数据库可访问
2. 设置环境变量
3. 运行 `npm start` 启动服务

### Docker 部署（可选）
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 📊 性能优化

- 数据库索引优化
- 连接池管理
- 异步操作处理
- 错误重试机制
- 输入数据清理

