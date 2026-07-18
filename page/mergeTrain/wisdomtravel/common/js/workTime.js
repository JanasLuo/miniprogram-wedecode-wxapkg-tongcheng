function e() {
  return (0, i.getWorkTime)().then((function(e) {
    var r = new Date,
      i = (0, n.formatDate)(r, "YYYY/MM/DD hh:mm:ss");
    if ((0, a.checkIsSuccess)(e)) {
      s.isInit = !0;
      var o = e.data,
        u = o.time,
        T = o.IsWorkTime,
        f = o.WorkTimeList;
      s.currentTime = i, s.currentTimestamp = r.getTime(), s.sysTime = (0, n.formatDate)(u, "YYYY/MM/DD hh:mm:ss");
      var c = new Date(u).getTime();
      s.sysTimestamp = c, s.workTime = e.data.WorkTime, s.workTimeList = f, s.isWorkTime = T, s.restTime = function(e) {
        var t = [];
        return e.forEach((function(r, i) {
          0 === i && "00:00" !== r.startTime && t.push("00:00-" + r.startTime), i > 0 && t.push(e[i - 1].endTime + "-" + r.startTime), i === e.length - 1 && "23:59" !== r.endTime && t.push(r.endTime + "-23:59")
        })), t.join("，")
      }(f), s.nextStartTime = t(c, f), s.nextStartTimeNew = function(e) {
        for (var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [], r = (0, n.formatDate)(e, "YYYY/MM/DD"), i = "", a = 0; a < t.length; a++) {
          var m = t[a],
            s = new Date(r + " " + m.startTime + ":00").getTime(),
            o = new Date(r + " " + m.endTime + ":00").getTime();
          if (new Date(r + " 23:59:59").getTime(), !(e >= s && o > e))
            if (e > o) {
              if (a === t.length - 1) {
                i = m.startTime;
                break
              }
            } else if (s > e) {
            i = m.startTime;
            break
          }
        }
        return i
      }(c, f), m.setStorage("hx_minix_systime", s.sysTime)
    }
    return s
  }))
}

function t(e, t) {
  var i = (0, n.formatDate)(e, "hh:mm"),
    a = "",
    m = !0,
    s = !1,
    o = void 0;
  try {
    for (var u, T = t[Symbol.iterator](); !(m = (u = T.next()).done); m = !0) {
      var f = u.value;
      if (r(f.startTime) > r(i)) {
        a = f.startTime;
        break
      }
    }
  } catch (e) {
    s = !0, o = e
  } finally {
    try {
      !m && T.return && T.return()
    } finally {
      if (s) throw o
    }
  }
  return a
}

function r(e) {
  return parseInt((e || "").replace(":", ""), 10)
}
var i = require("./api/index"),
  n = require("./date"),
  a = require("./util"),
  m = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil")),
  s = {
    isInit: !1,
    isWorkTime: !0
  };
module.exports = {
  judgeNightOrder: function() {
    return e().then((function(e) {
      return {
        isNightOrder: !e.isWorkTime,
        restTime: e.restTime,
        nextStartTime: e.nextStartTime
      }
    }))
  },
  getWorkTime: e,
  diffWorkTime: function(e, t, r) {
    var i = m.getStorage("hx_minix_systime") || "";
    if (!i) return !0;
    if (!e || !t || !r) return !0;
    var n = wx.tcDate(i).format("YYYY/MM/DD") + " " + t + ":00",
      a = wx.tcDate(n);
    return !(60 * r * 1e3 > wx.tcDate(e.replace(/\-/g, "/")).diff(a))
  }
};