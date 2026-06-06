// src/api/index.ts
import ziweiController from './controllers/ziwei';
import ziweiService from './services/ziwei';
import ziweiRoutes from './routes/ziwei';

export default {
  controllers: {
    // 键名必须和你的路由 handler 前缀（ziwei）完全一致
    ziwei: ziweiController,
  },
  services: {
    ziwei: ziweiService,
  },
  routes: {
    ziwei: ziweiRoutes,
  },
};