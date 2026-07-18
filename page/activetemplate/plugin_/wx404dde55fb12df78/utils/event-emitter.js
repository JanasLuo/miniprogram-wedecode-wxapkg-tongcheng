Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _classCallCheck2 = require("../@babel/runtime/helpers/classCallCheck");
var _createClass2 = require("../@babel/runtime/helpers/createClass");
var EventEmitter = /*#__PURE__*/ function() {
  function EventEmitter() {
    _classCallCheck2(this, EventEmitter);
    this.listeners = {};
  }
  _createClass2(EventEmitter, [{
    key: "emit",
    value: function emit(event, data) {
      if (this.listeners[event] && this.listeners[event].length > 0) {
        var needClean = false;
        this.listeners[event].forEach(function(listener) {
          if (listener.count !== 0) listener.cb(data);
          if (listener.count > 0) listener.count--;
          if (listener.count === 0) needClean = true;
        });
        if (needClean) {
          this.listeners[event] = this.listeners[event].filter(function(l) {
            return l.count !== 0;
          });
        }
        return true;
      }
      return false;
    }
  }, {
    key: "many",
    value: function many(event, cb, count) {
      if (!cb) return this;
      var listener = {
        count: count,
        cb: cb
      };
      if (this.listeners[event]) this.listeners[event].push(listener);
      else this.listeners[event] = [listener];
      return this;
    }
  }, {
    key: "on",
    value: function on(event, cb) {
      if (cb && typeof cb === 'function') {
        this.many(event, cb, -1);
        return cb;
      }
    }
  }, {
    key: "once",
    value: function once(event, cb) {
      if (cb && typeof cb === 'function') {
        this.many(event, cb, 1);
      }
    }
  }, {
    key: "off",
    value: function off(event, cb) {
      var callbackList = this.listeners[event];
      if (!callbackList) return false;
      for (var i = 0; i < callbackList.length; i++) {
        var listener = callbackList[i];
        if (listener.cb === cb) {
          listener.count = 0;
          if (callbackList.length === 1) return false;
          return true;
        }
      }
      return callbackList && callbackList.length > 0;
    }
  }, {
    key: "offAll",
    value: function offAll(event) {
      var callbackList = this.listeners[event];
      if (callbackList && callbackList.length) {
        this.listeners[event] = [];
      }
    }
  }]);
  return EventEmitter;
}();
exports.default = EventEmitter;