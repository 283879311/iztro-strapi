export default {
  async getAstrolabe(ctx) {
    // 1. 安全地从 POST 请求的 body 中提取数据
    const options = ctx.request.body;

    // 2. 核心数据完整性校验
    if (!options.dateStr || options.timeIndex === undefined || !options.gender) {
      return ctx.badRequest('缺少排盘核心参数！dateStr(日期), timeIndex(时辰), gender(性别) 均为必填项。');
    }

    try {
      // 3. 调用上一步写好的 Service 核心
      const astrolabeData = strapi
        .service('api::ziwei.ziwei')
        .astroPalace(options);

      // 4. 规范化返回给前端的 JSON 报文
      ctx.body = {
        success: true,
        data: astrolabeData,
      };
    } catch (err: any) {
      ctx.body = {
        success: false,
        error: err.message,
      };
    }
  },
};
