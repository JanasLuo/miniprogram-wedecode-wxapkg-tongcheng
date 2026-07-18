var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function n(e) {
  return function() {
    var n = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function t(i, s) {
        try {
          var u = n[i](s),
            o = u.value
        } catch (e) {
          return void r(e)
        }
        return u.done ? void e(o) : Promise.resolve(o).then((function(e) {
          t("next", e)
        }), (function(e) {
          t("throw", e)
        }))
      }("next")
    }))
  }
}
var r, t = require("eslint").ESLint,
  i = require("./noticeBot.js").sendNotice,
  s = (r = n(e().mark((function n() {
    var r, i;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return r = new t({
            extensions: [".ts", ".js"]
          }), e.next = 3, r.lintFiles(["./"]);
        case 3:
          return i = e.sent, e.abrupt("return", i.filter((function(e) {
            return e.messages && e.messages.some((function(e) {
              return 2 === e.severity
            }))
          })).map((function(e) {
            return {
              filePath: e.filePath,
              messages: e.messages.filter((function(e) {
                return 2 === e.severity
              }))
            }
          })));
        case 5:
        case "end":
          return e.stop()
      }
    }), n, void 0)
  }))), function() {
    return r.apply(this, arguments)
  }),
  u = function(e) {
    var n = ["## 请修复以下错误"];
    return e.forEach((function(e) {
      n.push("> " + o(e.filePath)), e.messages.map((function(e) {
        n.push(">  `" + e.line + ":" + e.column + "  error:  " + e.message + "`")
      }))
    })), n
  },
  o = function(e) {
    var n = e.split("/tcel-miniprogram");
    return n[n.length - 1]
  };
(function() {
  var r = n(e().mark((function n() {
    var r, t;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return e.next = 2, s();
        case 2:
          if (!(r = e.sent).length) {
            e.next = 7;
            break
          }
          console.log("❌ ESLint errors found!"), e.next = 9;
          break;
        case 7:
          return console.log("✅ No ESLint errors found!"), e.abrupt("return");
        case 9:
          return t = u(r), e.next = 12, i("tcel-sub-top", t, !0, "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=095da970-e350-48df-ba58-ed0cc708dd3b");
        case 12:
        case "end":
          return e.stop()
      }
    }), n, void 0)
  })));
  return function() {
    return r.apply(this, arguments)
  }
})()();