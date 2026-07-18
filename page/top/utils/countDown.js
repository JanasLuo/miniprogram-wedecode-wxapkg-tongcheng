Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = function(n) {
  var e = {
    setUp: 1e3,
    microse: 3e3,
    updateFn: function(n) {},
    callBackFn: function() {}
  };
  Object.assign(e, n);
  var t, i = (new Date).getTime() + e.microse,
    o = void 0;
  return t = function() {
    o && clearInterval(o)
  }, o = setInterval((function() {
    var n = i - (new Date).getTime();
    return 0 >= n ? (t(), n = 0, e.updateFn({
      day: 0,
      hour: 0,
      minute: 0,
      second: 0,
      minsecond: 0,
      microse: 0
    }), e.callBackFn(), !1) : void e.updateFn({
      day: parseInt(n / 1e3 / 60 / 60 / 24, 10),
      hour: parseInt(n / 1e3 / 60 / 60 % 24, 10),
      minute: parseInt(n / 1e3 / 60 % 60, 10),
      second: parseInt(n / 1e3 % 60, 10),
      minsecond: parseInt(n % 1e3 / 100, 10),
      microse: n
    })
  }), e.setUp), t
};
exports.default = function(e) {
  var t = {
    getTime: -1,
    startTime: "",
    endTime: "",
    nowTime: "",
    updateFn: function() {},
    nobeginFn: function() {},
    ingFn: function() {},
    endFn: function() {}
  };
  return Object.assign(t, e), new function(e) {
    return function(e) {
      var t = {
          getTime: -1,
          startTime: 0,
          nowTime: 0,
          endTime: 0,
          updateFn: function() {},
          nobeginFn: function() {},
          ingFn: function() {},
          endFn: function() {}
        },
        i = function() {},
        o = -1;
      return Object.assign(t, e), -1 != t.getTime ? (o = 1, t.ingFn(), i = n({
        setUp: 300,
        microse: t.getTime - 3e3,
        updateFn: function(n) {
          t.updateFn(n, o)
        },
        callBackFn: function() {
          o = 0, t.endFn()
        }
      })) : (t.nowTime < t.startTime ? (o = -1, t.nobeginFn(), i = n({
        setUp: 300,
        microse: t.startTime - t.nowTime,
        updateFn: function(n) {
          t.updateFn(n, o)
        },
        callBackFn: function() {
          o = 1, t.ingFn(), i = n({
            setUp: 300,
            microse: t.endTime - t.startTime - 3e3,
            updateFn: function(n) {
              t.updateFn(n, o)
            },
            callBackFn: function() {
              o = 0, t.endFn()
            }
          })
        }
      })) : t.nowTime >= t.startTime && t.nowTime < t.endTime ? (o = 1, t.ingFn(), i = n({
        setUp: 300,
        microse: t.endTime - t.nowTime - 3e3,
        updateFn: function(n) {
          t.updateFn(n, o)
        },
        callBackFn: function() {
          o = 0, t.endFn()
        }
      })) : (o = 0, t.endFn()), i)
    }({
      getTime: e.getTime,
      startTime: e.startTime,
      nowTime: e.nowTime,
      endTime: e.endTime,
      updateFn: e.updateFn,
      nobeginFn: e.nobeginFn,
      ingFn: e.ingFn,
      endFn: e.endFn
    })
  }(t)
};