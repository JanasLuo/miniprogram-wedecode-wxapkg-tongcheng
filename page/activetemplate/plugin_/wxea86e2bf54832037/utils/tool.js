function debounce(func, wait = 300) {
  let timeout;
  return function(...args) {
    const context = this;
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(context, args), wait);
  };
}

const WEEK_DAYS = ['日', '一', '二', '三', '四', '五', '六'];

/**
 * 获取入参日期为周几
 * @param date
 * @returns
 */
function getWeekDayString(date) {
  if (!date) {
    return '';
  }
  if (typeof date === 'string') {
    // 替换-为/是因为IOS机型对Date格式的要求
    date = new Date(date.replace(/-/g, '/'));
  }
  return '周' + WEEK_DAYS[date.getDay()];
}

/**
 * 时间格式化
 * @param {} fmt 格式，如：yyyy-MM-dd 表年-月-日
 * @param {*} date date对象
 */
function dateFormat(fmt = 'yyyy-MM-dd HH:mm:ss', date = new Date()) {
  let ret;
  const opt = {
    'y+': date.getFullYear().toString(), // 年
    'M+': (date.getMonth() + 1).toString(), // 月
    'd+': date.getDate().toString(), // 日
    'H+': date.getHours().toString(), // 时
    'm+': date.getMinutes().toString(), // 分
    's+': date.getSeconds().toString() // 秒
    // 有其他格式化字符需求可以继续添加，必须转化成字符串
  };
  for (const k in opt) {
    ret = new RegExp('(' + k + ')').exec(fmt);
    if (ret) {
      fmt = fmt.replace(ret[1], ret[1].length == 1 ? opt[k] : opt[k].padStart(ret[1].length, '0'));
    }
  }
  return fmt;
}

function uuid(withOutSpliter = false) {
  function S4() {
    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
  }
  let spliter = withOutSpliter ? '' : '-';
  return S4() + S4() + spliter + S4() + spliter + S4() + spliter + S4() + spliter + S4() + S4() + S4();
}

module.exports = {
  debounce,
  getWeekDayString,
  dateFormat,
  uuid
};