require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function n(e) {
  return function() {
    var n = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function t(i, o) {
        try {
          var a = n[i](o),
            s = a.value
        } catch (e) {
          return void r(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          t("next", e)
        }), (function(e) {
          t("throw", e)
        }))
      }("next")
    }))
  }
}
var r, t = require("fs"),
  i = require("path"),
  o = require("./noticeBot.js").sendNotice,
  a = i.join("__checkSizeTmp/build"),
  s = ["page/scenery/", "page/top/"],
  u = function(e) {
    var n, r = 0 > e ? "-" : "";
    return n = (e = Math.abs(e / 1024)).toFixed(2), "kb", Number(r + n) + "kb"
  },
  c = function(e) {
    var n = JSON.parse(t.readFileSync(i.join(e, "app.json")).toString()),
      r = [];
    n.subPackages.forEach((function(e) {
      r.push(e.root)
    })), r.sort(), r.push("__APP__"), r.push("__FULL__");
    var o = {};
    r.forEach((function(e) {
      o[e] = {
        files: [],
        size: 0
      }
    }));
    var a = function(e) {
      var n = [];
      return function e(r) {
        if (r) {
          var o = i.join(r),
            a = t.statSync(o);
          if (a && a.isDirectory()) t.readdirSync(o).forEach((function(n) {
            e(i.join(r, n))
          }));
          else a && a.isFile() && n.push({
            file: o,
            size: a.size,
            ext: i.extname(o).replace(/^\./, "")
          })
        }
      }(e), n
    }(e);
    a.forEach((function(n) {
      n.path = function(e, n) {
        return i.relative(e, n).replace(/\\/g, "/")
      }(e, n.file), delete n.file
    })), a.forEach((function(e) {
      for (var n = 0; n < r.length; n++) {
        var t = r[n];
        if (0 === e.path.indexOf(t)) {
          e.isok = 1;
          var i = o[t];
          i.files.push(e.path), i.size += e.size
        }
      }
      if (!e.isok) {
        var a = o.__APP__;
        a.files.push(e.path), a.size += e.size
      }
      var s = o.__FULL__;
      s.files.push(e.path), s.size += e.size
    }));
    var s = [];
    return r.forEach((function(e) {
      var n = o[e];
      n.files.sort(), s.push({
        name: e,
        size: n.size,
        sizeStr: u(n.size)
      })
    })), s
  },
  f = (r = n(e().mark((function n(r, t) {
    var i, a, s, c;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return i = 30720 > 2817024 - r ? "warning" : "info", a = "", r > 2817024 ? a = "小程序分包大小已超限制" : (s = u(2817024 - r), a = "小程序分包空间剩余" + s), c = ['## <font color="' + i + '">' + a + "</font>"], t.forEach((function(e) {
            c.push("> " + e.name + "：" + e.sizeStr)
          })), c.push('### 总大小：<font color="' + i + '">' + u(r) + "</font>", '### 上限：<font color="comment">' + u(2817024) + "</font>"), e.next = 8, o("tcel-sub-top", c, !0, "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=f3d4cc25-d555-42f1-b567-abfae7dbda46");
        case 8:
        case "end":
          return e.stop()
      }
    }), n, void 0)
  }))), function(e, n) {
    return r.apply(this, arguments)
  });
(function() {
  var r = n(e().mark((function n() {
    var r, t;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return (r = c(a)).sort((function(e, n) {
            return n.name - e.name
          })), r = r.filter((function(e) {
            return s.includes(e.name)
          })), t = 0, r.forEach((function(e) {
            t += e.size
          })), e.next = 7, f(t, r);
        case 7:
          console.log("分包大小", r), console.log("总大小:", t, u(t));
        case 9:
        case "end":
          return e.stop()
      }
    }), n, void 0)
  })));
  return function() {
    return r.apply(this, arguments)
  }
})()();