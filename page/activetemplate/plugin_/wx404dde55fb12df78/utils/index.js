Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SystemInfo = exports.PLUGIN_ID = exports.IS_RELEASE = exports.EventBus = exports.AccountInfo = exports.APP_VERSION = exports.APP_ID = void 0;
exports.compareVersion = compareVersion;
exports.dealWithImageUrl = exports.dealWithAvatarUrl = void 0;
exports.dealWithTheme = dealWithTheme;
exports.formatHotDegree = formatHotDegree;
exports.formatTime = formatTime;
exports.unique = unique;
var _eventEmitter = _interopRequireDefault(require("./event-emitter"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var EventBus = new _eventEmitter.default();
exports.EventBus = EventBus;
var SystemInfo = wx.getSystemInfoSync();
exports.SystemInfo = SystemInfo;
var AccountInfo = wx.getAccountInfoSync();
exports.AccountInfo = AccountInfo;
var IS_RELEASE = AccountInfo.miniProgram.envVersion == 'release';
exports.IS_RELEASE = IS_RELEASE;
var APP_ID = AccountInfo.miniProgram.appId;
exports.APP_ID = APP_ID;
var APP_VERSION = AccountInfo.miniProgram.version;
exports.APP_VERSION = APP_VERSION;
var PLUGIN_ID = 'wx404dde55fb12df78';
exports.PLUGIN_ID = PLUGIN_ID;
wx.onThemeChange(function(res) {
  return EventBus.emit('THEME_CHANGE', res);
});

function formatTime(time, reg) {
  if (typeof time === 'number' && time < 10000000000) time = time * 1000;
  var date = typeof time === 'string' || typeof time === 'number' ? new Date(time) : time;
  var map = {};
  map.yyyy = date.getFullYear();
  map.yy = ('' + map.yyyy).substr(2);
  map.M = date.getMonth() + 1;
  map.MM = (map.M < 10 ? '0' : '') + map.M;
  map.d = date.getDate();
  map.dd = (map.d < 10 ? '0' : '') + map.d;
  map.H = date.getHours();
  map.HH = (map.H < 10 ? '0' : '') + map.H;
  map.m = date.getMinutes();
  map.mm = (map.m < 10 ? '0' : '') + map.m;
  map.s = date.getSeconds();
  map.ss = (map.s < 10 ? '0' : '') + map.s;
  return reg.replace(/\byyyy|yy|MM|M|dd|d|HH|H|mm|m|ss|s\b/g, function($1) {
    return map[$1];
  });
}

/**
 * 版本号对比
 */
function compareVersion(v1, v2) {
  var v1Arr = v1.split('.');
  var v2Arr = v2.split('.');
  var len = Math.max(v1Arr.length, v2Arr.length);
  while (v1Arr.length < len) {
    v1Arr.push('0');
  }
  while (v2Arr.length < len) {
    v2Arr.push('0');
  }
  for (var i = 0; i < len; i++) {
    var num1 = parseInt(v1Arr[i]);
    var num2 = parseInt(v2Arr[i]);
    if (num1 > num2) {
      return 1;
    } else if (num1 < num2) {
      return -1;
    }
  }
  return 0;
}

/**
 * 去重
 */
function unique(arr, checkSame) {
  if (!checkSame) checkSame = function checkSame(a, b) {
    return a === b;
  };
  for (var i = 0; i < arr.length; i++) {
    for (var j = i + 1; j < arr.length; j++) {
      if (checkSame(arr[i], arr[j])) arr.splice(j, 1);
    }
  }
  return arr;
}

/**
 * 随机指定范围 [a, b) 的整数值
 */
function getRandom(a, b) {
  return ~~(Math.random() * (b - a) + a);
}

/**
 * 处理头像链接
 */
var dealWithAvatarUrl = function dealWithAvatarUrl(url) {
  return url ? "".concat(url.replace('http://', 'https://'), "/132") : 'https://res.wx.qq.com/op_res/jHKsTrAwAlwVYCKYfWT7DzEpBgAVRz4nMgNhcp1RVsqvAW76bfW0Dy2rTFkeZ5vquDOqaIrm7Pgx3mJyFAyzbg';
};

/**
 * 处理图片链接
 */
exports.dealWithAvatarUrl = dealWithAvatarUrl;
var dealWithImageUrl = function dealWithImageUrl(url) {
  var width = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 300;
  if (url.indexOf('wxaintpcos.wxqcloud.qq.com.cn/public/') >= 0 && url.indexOf('?') < 0) return "".concat(url, "?imageMogr2/thumbnail/").concat(width, "x/format/webp");
  return url;
};

/**
 * 格式化热度值
 */
exports.dealWithImageUrl = dealWithImageUrl;

function formatHotDegree(item) {
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    _ref$noMediaCount = _ref.noMediaCount,
    noMediaCount = _ref$noMediaCount === void 0 ? false : _ref$noMediaCount,
    _ref$needTheme = _ref.needTheme,
    needTheme = _ref$needTheme === void 0 ? false : _ref$needTheme,
    _ref$hotDegreeText = _ref.hotDegreeText,
    hotDegreeText = _ref$hotDegreeText === void 0 ? '热度' : _ref$hotDegreeText;
  var _item$theme = item.theme,
    theme = _item$theme === void 0 ? '' : _item$theme,
    _item$media_count = item.media_count,
    mediaCount = _item$media_count === void 0 ? 0 : _item$media_count;
  var _item$hot_degree = item.hot_degree,
    hotDegree = _item$hot_degree === void 0 ? 0 : _item$hot_degree;
  hotDegree = ~~hotDegree;
  if (hotDegree < 9999) {
    if (!noMediaCount) return needTheme ? "".concat(theme, "\xB7\u5168").concat(mediaCount, "\u96C6") : "\u5168".concat(mediaCount, "\u96C6");
    else return "".concat(hotDegree).concat(hotDegreeText);
  }
  var content = '';
  if (hotDegree < 99999) content = "".concat((~~(hotDegree / 1000) / 10).toFixed(1), "\u4E07").concat(hotDegreeText);
  else content = "".concat(~~(hotDegree / 10000), "\u4E07").concat(hotDegreeText);
  if (content && needTheme) content = "".concat(theme, "\xB7").concat(content);
  return content;
}

/**
 * 处理类别的显示
 */
function dealWithTheme(info) {
  var _info$style = info.style,
    style = _info$style === void 0 ? '' : _info$style,
    _info$theme = info.theme,
    theme = _info$theme === void 0 ? '' : _info$theme,
    _info$plot = info.plot,
    plot = _info$plot === void 0 ? '' : _info$plot,
    _info$role = info.role,
    role = _info$role === void 0 ? '' : _info$role;
  var infoList = [style, theme, plot, role];
  var arr = [];
  infoList.forEach(function(item) {
    item.split(/[、/]/ig).forEach(function(subItem) {
      if (subItem && subItem !== '其他' && subItem.toUpperCase() !== 'AI') arr.push(subItem);
    });
  });
  unique(arr);
  if (arr.length <= 3) {
    return arr.join('/');
  } else {
    var randomList = [];
    while (randomList.length < 3) {
      var num = getRandom(0, arr.length);
      if (randomList.indexOf(num) === -1) randomList.push(num);
    }
    return randomList.map(function(random) {
      return arr[random];
    }).join('/');
  }
}