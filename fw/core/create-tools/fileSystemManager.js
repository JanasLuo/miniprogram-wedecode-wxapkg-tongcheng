Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.createFileSystemManager = function(t) {
  return function() {
    var t = e({}, wx.getFileSystemManager());
    return t.writeJson = function(e, n) {
      var c = [Date.now()],
        a = function(e) {
          return e.replace(/\\/g, "/").replace(/\/[^/]*$/, "")
        }(e = r(e));
      try {
        t.accessSync(a)
      } catch (e) {
        try {
          t.mkdirSync(a, !0), console.log("mkdir success", a)
        } catch (e) {
          try {
            ! function(e) {
              var r = wx.env.USER_DATA_PATH,
                n = e.slice(r.length).split("/"),
                c = r;
              n.forEach((function(e) {
                if ("" !== e) {
                  c += "/" + e;
                  try {
                    t.accessSync(c)
                  } catch (e) {
                    t.mkdirSync(c)
                  }
                }
              }))
            }(a), console.log("mkdir success", a)
          } catch (e) {
            console.error("mkdir failed", e)
          }
        }
      }
      c.push(Date.now());
      try {
        var s = JSON.stringify(n);
        return c.push(Date.now()), t.writeFileSync(e, s, "utf8"), c.push(Date.now()), t.lastWriteJsonTimes = c, !0
      } catch (e) {}
      return t.lastWriteJsonTimes = [], !1
    }, t.readJson = function(e) {
      var n = [Date.now()];
      e = r(e);
      try {
        var c = t.readFileSync(e, "utf8");
        n.push(Date.now());
        var a = JSON.parse(c || "null");
        return n.push(Date.now()), t.lastReadJsonTimes = n, a
      } catch (e) {}
      return t.lastReadJsonTimes = [], null
    }, t.readdirInfos = function(e) {
      var n = [];
      try {
        return (n = t.statSync(r(e), !0)).forEach((function(r) {
          r.path = (e + "/" + r.path).replace(/\/+/g, "/")
        })), n
      } catch (e) {}
      return n
    }, t.remove = function(e) {
      e = r(e);
      try {
        t.statSync(e).isDirectory() ? t.rmdirSync(e, !0) : t.unlinkSync(e)
      } catch (e) {}
    }, t
  }()
};
var e = require("../../../@babel/runtime/helpers/objectSpread2");

function r(e) {
  return "/" !== (e = e.replace(/\\/g, "/").replace(/\/+/g, "/"))[0] && (e = "/" + e), wx.env.USER_DATA_PATH + "/fw" + e
}