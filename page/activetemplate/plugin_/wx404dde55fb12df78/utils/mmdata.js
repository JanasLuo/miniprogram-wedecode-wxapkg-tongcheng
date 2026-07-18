Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.resetSessionId = exports.reportMMData = exports.flush = exports.WEIGHT_ID = exports.RESULT_TYPE = exports.PAGE_NAME = exports.ACTION_TYPE = void 0;
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _index = require("./index");
var _operateWxData = _interopRequireDefault(require("./operate-wx-data"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var privateWx = require('/__wx__/plugin-private-api');
var sessionId = '';
var MAX_LOG_COUNT = 15;
var WAIT_TIME = 100;
var reportQueue = [];
var reportTimeout;

// 行为类型
var ACTION_TYPE = /*#__PURE__*/ function(ACTION_TYPE) {
  ACTION_TYPE[ACTION_TYPE["PAGE_APPEAR"] = 1] = "PAGE_APPEAR";
  ACTION_TYPE[ACTION_TYPE["COMPONENT_APPEAR"] = 2] = "COMPONENT_APPEAR";
  ACTION_TYPE[ACTION_TYPE["COMPONENT_CLICK"] = 3] = "COMPONENT_CLICK";
  ACTION_TYPE[ACTION_TYPE["PAGE_UNLOAD"] = 4] = "PAGE_UNLOAD";
  ACTION_TYPE[ACTION_TYPE["PAGE_HIDE"] = 5] = "PAGE_HIDE";
  ACTION_TYPE[ACTION_TYPE["PAGE_SHOW"] = 6] = "PAGE_SHOW";
  ACTION_TYPE[ACTION_TYPE["PAGE_TIMEOUT"] = 7] = "PAGE_TIMEOUT";
  ACTION_TYPE[ACTION_TYPE["TAB_CHANGE"] = 8] = "TAB_CHANGE";
  ACTION_TYPE[ACTION_TYPE["FEED_PAGE_CHANGE"] = 13] = "FEED_PAGE_CHANGE";
  ACTION_TYPE[ACTION_TYPE["FEED_SKIT_CHANGE"] = 14] = "FEED_SKIT_CHANGE";
  ACTION_TYPE[ACTION_TYPE["FEED_SKIT_LOAD_ERROR"] = 15] = "FEED_SKIT_LOAD_ERROR";
  ACTION_TYPE[ACTION_TYPE["RANK_LIST_SCROLL"] = 16] = "RANK_LIST_SCROLL";
  ACTION_TYPE[ACTION_TYPE["PAGE_VALID_APPEAR"] = 101] = "PAGE_VALID_APPEAR";
  ACTION_TYPE[ACTION_TYPE["COMPONENT_VALID_APPEAR"] = 102] = "COMPONENT_VALID_APPEAR";
  ACTION_TYPE[ACTION_TYPE["PULL_REFRESH"] = 103] = "PULL_REFRESH";
  ACTION_TYPE[ACTION_TYPE["UNKNOWN"] = 999] = "UNKNOWN";
  return ACTION_TYPE;
}({}); // 未知
// 当前小程序的来源
exports.ACTION_TYPE = ACTION_TYPE;
var ENTRANCE = {
  DEFAULT: 101,
  // 默认
  PLUGIN: 102,
  // 插件
  UNKNOWN: 999 // 未知
};

// 页面类型
var PAGE_NAME = {
  SKIT_COMBINE: 'skit-combine',
  SKIT_RECOMMEND: 'skit-recommend',
  UNKNOWN: 'unknown'
};

// 卡片的来源
exports.PAGE_NAME = PAGE_NAME;
var RESULT_TYPE = /*#__PURE__*/ function(RESULT_TYPE) {
  RESULT_TYPE[RESULT_TYPE["SEARCH_HISTORY"] = 1] = "SEARCH_HISTORY";
  RESULT_TYPE[RESULT_TYPE["SEARCH_RECOMMEND"] = 2] = "SEARCH_RECOMMEND";
  RESULT_TYPE[RESULT_TYPE["SEARCH_RESULT"] = 3] = "SEARCH_RESULT";
  RESULT_TYPE[RESULT_TYPE["HOT_NEW_SKIT"] = 4] = "HOT_NEW_SKIT";
  RESULT_TYPE[RESULT_TYPE["GUESS_WHAT_YOU_LIKE"] = 5] = "GUESS_WHAT_YOU_LIKE";
  RESULT_TYPE[RESULT_TYPE["RANK_RESULT"] = 6] = "RANK_RESULT";
  RESULT_TYPE[RESULT_TYPE["UNKNOWN"] = 999] = "UNKNOWN";
  return RESULT_TYPE;
}({}); // 未知
// 控件 id
exports.RESULT_TYPE = RESULT_TYPE;
var WEIGHT_ID = /*#__PURE__*/ function(WEIGHT_ID) {
  WEIGHT_ID[WEIGHT_ID["SKIT_CARD"] = 1] = "SKIT_CARD";
  WEIGHT_ID[WEIGHT_ID["SKIT_MORE"] = 2] = "SKIT_MORE";
  WEIGHT_ID[WEIGHT_ID["MORE_BUTTON"] = 3] = "MORE_BUTTON";
  WEIGHT_ID[WEIGHT_ID["SEARCH_BAR_LIST"] = 4] = "SEARCH_BAR_LIST";
  WEIGHT_ID[WEIGHT_ID["SEARCH_BAR_ENTRY"] = 5] = "SEARCH_BAR_ENTRY";
  WEIGHT_ID[WEIGHT_ID["SEARCH_HISTORY"] = 6] = "SEARCH_HISTORY";
  WEIGHT_ID[WEIGHT_ID["SEARCH_RECOMMEND"] = 7] = "SEARCH_RECOMMEND";
  WEIGHT_ID[WEIGHT_ID["SEARCH_BUTTON"] = 8] = "SEARCH_BUTTON";
  WEIGHT_ID[WEIGHT_ID["SEARCH_CONFIRM"] = 9] = "SEARCH_CONFIRM";
  WEIGHT_ID[WEIGHT_ID["SKIT_TAB"] = 10] = "SKIT_TAB";
  WEIGHT_ID[WEIGHT_ID["SKIT_POSTER"] = 11] = "SKIT_POSTER";
  WEIGHT_ID[WEIGHT_ID["SKIT_AGREEMENT"] = 12] = "SKIT_AGREEMENT";
  WEIGHT_ID[WEIGHT_ID["SKIT_RANK_SUBSCRIBE"] = 13] = "SKIT_RANK_SUBSCRIBE";
  WEIGHT_ID[WEIGHT_ID["SKIT_FEED_PLAY_RATE"] = 14] = "SKIT_FEED_PLAY_RATE";
  WEIGHT_ID[WEIGHT_ID["SKIT_FEED_NAVIGATE_WEAPP"] = 15] = "SKIT_FEED_NAVIGATE_WEAPP";
  WEIGHT_ID[WEIGHT_ID["SKIT_FEED_LIKE"] = 16] = "SKIT_FEED_LIKE";
  WEIGHT_ID[WEIGHT_ID["SKIT_FEED_SHARE"] = 17] = "SKIT_FEED_SHARE";
  WEIGHT_ID[WEIGHT_ID["SKIT_HOT_LABEL"] = 50] = "SKIT_HOT_LABEL";
  WEIGHT_ID[WEIGHT_ID["SKIT_HOT_RANK_DESC"] = 51] = "SKIT_HOT_RANK_DESC";
  WEIGHT_ID[WEIGHT_ID["CUSTOM_TAB_BAR"] = 52] = "CUSTOM_TAB_BAR";
  WEIGHT_ID[WEIGHT_ID["RANK_LIST"] = 53] = "RANK_LIST";
  WEIGHT_ID[WEIGHT_ID["SKIT_HOT_LABEL_FILTER_CONFIRM"] = 54] = "SKIT_HOT_LABEL_FILTER_CONFIRM";
  WEIGHT_ID[WEIGHT_ID["UNKNOWN"] = 999] = "UNKNOWN";
  return WEIGHT_ID;
}({}); // 未知
exports.WEIGHT_ID = WEIGHT_ID;

function getReportDevice() {
  var platform = _index.SystemInfo.platform;
  if (platform == 'ios') {
    return _index.SystemInfo.model.toLowerCase().includes('ipad') ? 13 : 1;
  } else if (platform === 'android') {
    return 2;
  } else if (platform === 'ohos') {
    return 42;
  } else if (platform === 'windows') {
    return 15;
  } else if (platform === 'mac') {
    return 14;
  } else if (platform === 'devtools') {
    return -1;
  } else {
    return -1;
  }
}

/**
 * 获取小程序 sessionId
 */
function getSessionId() {
  return new Promise(function(resolve) {
    // 不支持的版本直接返回空
    if (!privateWx || !privateWx.getInnerEnterOptions) {
      return resolve('');
    }
    privateWx.getInnerEnterOptions({
      complete: function complete(enterOptions) {
        resolve(enterOptions.sessionid || '');
      }
    });
  });
}

/**
 * 上报
 */
var reportMMData = /*#__PURE__*/ function() {
  var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(item) {
    var pages, currentPage, route, pageQuery, pagepath, reportItem;
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          if (sessionId) {
            _context.next = 5;
            break;
          }
          _context.next = 4;
          return getSessionId();
        case 4:
          sessionId = _context.sent;
        case 5:
          pages = getCurrentPages();
          currentPage = pages[pages.length - 1] || {
            route: '',
            options: {}
          };
          route = currentPage.route || '';
          pageQuery = currentPage.options || {};
          pagepath = "".concat(route, "?").concat(Object.keys(pageQuery).map(function(key) {
            return "".concat(key, "=").concat(pageQuery[key]);
          }).join('&'));
          reportItem = {
            action_type: item.actionType || ACTION_TYPE.UNKNOWN,
            entrance: ENTRANCE.PLUGIN,
            page_name: item.pageName || PAGE_NAME.UNKNOWN,
            pagepath: pagepath,
            weight_id: String(item.weightId || WEIGHT_ID.UNKNOWN),
            appid: item.appId || '',
            drama_id: item.dramaId || '',
            media_id: item.mediaId || '',
            src_appid: item.srcAppid || '',
            weight_content: item.weightContent || '',
            session_id: sessionId,
            search_id: '',
            // 目前没有搜索场景
            result_type: item.resultType || RESULT_TYPE.UNKNOWN,
            rank: item.rank || 0,
            source: 1,
            action_time: ~~(Date.now() / 1000),
            query: item.query || '',
            tab: item.tab || '',
            is_red_dot: 0,
            // 此处不会由红点进入
            red_dot: '0',
            // 此处不会有红点内容
            drama_name: item.dramaName || '',
            device: getReportDevice(),
            request_id: item.requestId || ''
          };
          if (reportQueue.length >= MAX_LOG_COUNT) {
            if (reportTimeout) reportTimeout = clearTimeout(reportTimeout);
            flush();
          }
          reportQueue.push(reportItem);
          if (!reportTimeout) {
            reportTimeout = setTimeout(function() {
              if (!reportQueue.length) return;
              flush();
            }, WAIT_TIME);
          }
          _context.next = 18;
          break;
        case 16:
          _context.prev = 16;
          _context.t0 = _context["catch"](0);
        case 18:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [
      [0, 16]
    ]);
  }));
  return function reportMMData(_x) {
    return _ref.apply(this, arguments);
  };
}();

/**
 * 清空上报队列
 */
exports.reportMMData = reportMMData;
var flush = function flush() {
  if (reportTimeout) reportTimeout = clearTimeout(reportTimeout);
  if (!reportQueue.length) return;
  var reportData = JSON.parse(JSON.stringify(reportQueue));
  reportQueue.length = 0;

  // https://mmdata.woa.com/#/mmdata/protocol/detail?log_id=30351
  return (0, _operateWxData.default)({
    query_string: 'action=reportdramadiscoverpage',
    post_data: JSON.stringify(reportData)
  });
};

/**
 * 重置 sessionId
 */
exports.flush = flush;
var resetSessionId = function resetSessionId() {
  sessionId = '';
};
exports.resetSessionId = resetSessionId;