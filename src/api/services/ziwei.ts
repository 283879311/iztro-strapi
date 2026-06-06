import { astro } from 'iztro';

export default {
  /**
   * 紫微斗数核心排盘服务
   * @param options 前端传入的标准 Option 过滤参数
   */
  astroPalace(options: any) {
    try {
      // 完美契合 iztro 统一入口设计
      const astrolabe = astro.withOptions({
        type: options.type || 'solar',          // 'solar'（阳历） 或 'lunar'（农历）
        dateStr: options.dateStr,               // 形如 '1998-08-08' 的日期字符串
        timeIndex: Number(options.timeIndex),   // 时辰索引 (0 代表早子时，1 代表丑时 ... 12 代表晚子时)
        gender: options.gender,                 // '男' 或 '女'
        fixLeap: options.fixLeap ?? true,       // 是否自动修复闰月（默认为 true）
        language: options.language || 'zh-CN',  // 语言包
        isLeapMonth: options.isLeapMonth ?? false, // 如果是农历，是否为闰月
        astroType: options.astroType || 'heaven'   // 默认获取天盘
      });

      return astrolabe;
    } catch (error: any) {
      throw new Error(`[iztro 引擎解析失败]: ${error.message}`);
    }
  },
};