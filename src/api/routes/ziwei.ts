// src/api/routes/ziwei.ts
export default {
  routes: [
    {
      method: 'POST',
      path: '/ziwei/palace',
      // 💡 绝杀改动：由于没有 ziwei 文件夹，这是全局级别的自定义路由
      // Handler 必须写成：[控制器文件名].[方法名]
      handler: 'ziwei.getAstrolabe', 
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};