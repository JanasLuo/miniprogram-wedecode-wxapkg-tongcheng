Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getRequestId = exports.bizRequest = void 0;
var _regeneratorRuntime2 = require("../@babel/runtime/helpers/regeneratorRuntime");
var _objectSpread2 = require("../@babel/runtime/helpers/objectSpread2");
var _asyncToGenerator2 = require("../@babel/runtime/helpers/asyncToGenerator");
var _index = require("./index");
var _constants = require("./constants");
var _operateWxData = _interopRequireDefault(require("./operate-wx-data"));
var _monitor = require("./monitor");
var _logger = _interopRequireDefault(require("./logger"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var requestId = Date.now();
var Logger = (0, _logger.default)('bizRequest');
var getRequestId = function getRequestId() {
  return String(++requestId);
};
exports.getRequestId = getRequestId;
var bizRequest = /*#__PURE__*/ function() {
  var _ref = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee(action, data) {
    var opt,
      _opt$method,
      method,
      startTime,
      reqData,
      _args = arguments;
    return _regeneratorRuntime2().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          opt = _args.length > 2 && _args[2] !== undefined ? _args[2] : {};
          data = _objectSpread2({
            f: 'json',
            action: action,
            appid: _index.APP_ID,
            appversion: _index.IS_RELEASE ? _index.APP_VERSION : '0',
            weapp_version: _index.IS_RELEASE ? _index.APP_VERSION : '0',
            device: _constants.IS_IOS ? 1 : 2,
            device_version: _index.SystemInfo.system || ''
          }, data);
          _opt$method = opt.method, method = _opt$method === void 0 ? 'GET' : _opt$method;
          startTime = Date.now();
          reqData = {
            query_string: "action=".concat(action),
            post_data: '{}'
          };
          if (method.toUpperCase() === 'POST') {
            reqData.post_data = JSON.stringify(data);
          } else {
            reqData.query_string = Object.keys(data).map(function(key) {
              return "".concat(encodeURIComponent(key), "=").concat(encodeURIComponent(data[key]));
            }).join('&');
          }
          return _context.abrupt("return", (0, _operateWxData.default)(reqData).then(function(res) {
            var costTime = Date.now() - startTime;
            Logger.debug("request ".concat(action, " success -> cost:"), costTime, 'req:', data, 'res:', res);
            (0, _monitor.reportWecube)("request ".concat(action, " res"), {
              req: data,
              res: res,
              costTime: costTime
            });
            return res;
          }).catch(function(err) {
            var costTime = Date.now() - startTime;
            Logger.error("request ".concat(action, " fail -> cost:"), costTime, 'req:', data, 'err:', err);
            (0, _monitor.reportWecube)("request ".concat(action, " fail"), {
              err: err,
              costTime: costTime
            });
            throw err;
          }));
        case 7:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function bizRequest(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
exports.bizRequest = bizRequest;