Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.updateEnterOptions = exports.reportWecube = exports.flush = void 0;
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _index = require("./index");
var _operateWxData = _interopRequireDefault(require("./operate-wx-data"));
var _logger = _interopRequireDefault(require("./logger"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var enterOptions = wx.getEnterOptionsSync();
var brand = _index.SystemInfo.brand,
  model = _index.SystemInfo.model,
  version = _index.SystemInfo.version,
  SDKVersion = _index.SystemInfo.SDKVersion,
  platform = _index.SystemInfo.platform,
  system = _index.SystemInfo.system;
var MAX_LOG_COUNT = 15;
var WAIT_TIME = 100;
var VALUE_TYPE = {
  string: 0,
  integer: 1,
  // Int64
  float: 2
};
var Logger = (0, _logger.default)('monitor');
var reportQueue = [];
var reportTimeout;

/**
 * 多维上报：https://wecube.woa.com/wego/wecubeweb/biz/16060/log/filter
 */
var reportWecube = /*#__PURE__*/ function() {
  var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
    var action,
      msg,
      pages,
      currentPage,
      _enterOptions,
      scene,
      now,
      reportItem,
      _args = arguments;
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          action = _args.length > 0 && _args[0] !== undefined ? _args[0] : '';
          msg = _args.length > 1 && _args[1] !== undefined ? _args[1] : {};
          Logger.debug(action, msg);
          try {
            pages = getCurrentPages();
            currentPage = pages[pages.length - 1];
            _enterOptions = enterOptions, scene = _enterOptions.scene;
            now = new Date();
            reportItem = {
              action: action,
              brand: brand,
              scene: +scene,
              version: _index.APP_VERSION || '',
              lib_version: SDKVersion,
              client_version: version,
              system: platform,
              system_version: system.replace(/\w+ /, ''),
              model: model,
              cost_time: msg.costTime || 0,
              report_time: "".concat((0, _index.formatTime)(now, 'yyyy-MM-dd HH:mm:ss'), ":").concat(now.getMilliseconds()),
              msg: JSON.stringify(msg),
              route: (currentPage === null || currentPage === void 0 ? void 0 : currentPage.route) || ''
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
          } catch (err) {
            err = VM2_INTERNAL_STATE_DO_NOT_USE_OR_PROGRAM_WILL_FAIL.handleException(err);
            Logger.error(err);
          }
        case 4:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function reportWecube() {
    return _ref.apply(this, arguments);
  };
}();
exports.reportWecube = reportWecube;
var flush = function flush() {
  if (reportTimeout) reportTimeout = clearTimeout(reportTimeout);
  if (!reportQueue.length) return;
  (0, _operateWxData.default)({
    query_string: 'action=reportmultimon',
    post_data: JSON.stringify({
      multi_mon_list: reportQueue.map(function(item) {
        return {
          id: 16060,
          item: Object.keys(item).map(function(key) {
            var value = item[key];
            var tmp = {
              key: key,
              value: value,
              valueType: 0
            };

            // 支持 string、int64、float 三种字段类型
            if (typeof value === 'string') {
              tmp.value = value;
            } else if (typeof value === 'number') {
              tmp.value = value;
              tmp.valueType = Number.isInteger(value) ? VALUE_TYPE.integer : VALUE_TYPE.float;
            } else {
              tmp.value = String(value);
            }
            return tmp;
          })
        };
      })
    })
  });
  reportQueue.length = 0;
};
exports.flush = flush;
var updateEnterOptions = function updateEnterOptions(newEnterOptions) {
  enterOptions = newEnterOptions;
};
exports.updateEnterOptions = updateEnterOptions;