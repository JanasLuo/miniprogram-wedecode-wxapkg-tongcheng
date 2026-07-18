Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = _default;
var _toConsumableArray2 = require("../@babel/runtime/helpers/toConsumableArray");
var _index = require("./index");

function _log(moduleName, level, args) {
  var _console$method, _console;
  var now = new Date();
  var method = level === 'info' || level === 'debug' ? 'log' : level;
  // eslint-disable-next-line no-console
  (_console$method = (_console = console)[method]) === null || _console$method === void 0 ? void 0 : _console$method.call.apply(_console$method, [_console, "[playlet-plugin][".concat(level.toUpperCase(), "][").concat(moduleName, "] ").concat((0, _index.formatTime)(now, 'yyyy-MM-dd HH:mm:ss'), " ->")].concat(_toConsumableArray2(args)));
}

function _default(moduleName) {
  return {
    info: function info() {
      var level = 'info';
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _log(moduleName, level, args);
    },
    debug: function debug() {
      var level = 'debug';
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      _log(moduleName, level, args);
    },
    log: function log() {
      var level = 'log';
      for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
        args[_key3] = arguments[_key3];
      }
      _log(moduleName, level, args);
    },
    warn: function warn() {
      var level = 'warn';
      for (var _len4 = arguments.length, args = new Array(_len4), _key4 = 0; _key4 < _len4; _key4++) {
        args[_key4] = arguments[_key4];
      }
      _log(moduleName, level, args);
    },
    error: function error() {
      var level = 'error';
      for (var _len5 = arguments.length, args = new Array(_len5), _key5 = 0; _key5 < _len5; _key5++) {
        args[_key5] = arguments[_key5];
      }
      _log(moduleName, level, args);
    }
  };
}