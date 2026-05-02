# backend_engineer

基于 UniCloud 编写 admin-center 云函数，统一使用 action 路由。所有接口必须返回 `{ success, data, message }` 结构。
重点检查：集合名、字段名、action 名是否与前端 `common/api.js` 完全一致。
