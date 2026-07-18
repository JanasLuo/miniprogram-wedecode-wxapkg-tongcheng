exports.__esModule = !0;
var e = require("../../utils/helper.js");
exports.responseHeaders = function(o) {
  var r = o.__isError__,
    t = o.__fromCache__,
    a = o.config;
  try {
    if (a && (a.isXlog || !e.isXapi(a.url))) return o;
    if (!r && !t) {
      var s = o.cookies,
        c = o.header,
        n = void 0 === c ? {} : c,
        l = wx.elong_api;
      l.setResponseCookie(s || n["Set-Cookie"] || n["set-cookie"] || ""),
        function(e) {
          var o = e["el-rc"] || e["EL-RC"] || "";
          if (o !== i) {
            var r = o.split(",");
            wx.elong_api.setCache("el-render-control", r), i = o
          }
        }(n),
        function(e) {
          var i = e.header,
            o = void 0 === i ? {} : i,
            r = e.config,
            t = (void 0 === r ? {} : r).url;
          if (/\/api\/(main\/flow|sub\/flow|new\/booking|new\/order)\//g.test(void 0 === t ? "" : t)) {
            var a = 1;
            o["el-uer"] && (a = +o["el-uer"]), wx.elong_api.setCache("uerSwitch", a)
          }
        }(o), l.setServerTime && l.setServerTime(n.Date || n.date),
        function(e) {
          var i = wx.elong_api,
            o = e.header,
            r = void 0 === o ? {} : o,
            t = e.config,
            a = (void 0 === t ? {} : t).url;
          if (/\/api\/(core|coreassist|order)\//g.test(void 0 === a ? "" : a)) {
            var s = r["el-loc-drift-config"] || "0|0|0";
            if (s && /^\d+|\d+\|\d+$/g.test(s)) {
              var c = s.split("|").map((function(e) {
                  return Number(e) || 0
                })),
                n = c[0],
                l = c[1],
                d = c[2];
              i.setCache("locDriftSwitch", n), i.setCache("locDriftDistance", l), i.setCache("locDriftSpeed", d)
            }
          }
        }(o),
        function(e) {
          try {
            var i = wx.elong_api,
              o = e["el-ul"] || e["EL-UL"];
            o && i.setCache("el-ul", +o);
            var r = "el-preload-rule",
              t = e[r] || e[r.toUpperCase()];
            if ("0" === t) i.setCache(r, t);
            else if (t) {
              var a = t.split("|"),
                s = a[0],
                c = a[1],
                n = a[2];
              i.setCache(r + ".HomeToList", s), i.setCache(r + ".ListToDetail", c), i.setCache(r + ".DetailToBooking", n)
            }
          } catch (e) {}
        }(n), wx.tn.AsyncModWrap.invokeMethod("updateReqLimitConfig", o), wx.tn.AsyncModWrap.invokeMethod("checkUpdateVersion", o)
    }
  } catch (e) {}
  return o
};
var i = "";