var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");
var t, r = (t = function(e) {
    return function() {
      var t = e.apply(this, arguments);
      return new Promise((function(e, r) {
        return function n(o, i) {
          try {
            var a = t[o](i),
              u = a.value
          } catch (e) {
            return void r(e)
          }
          return a.done ? void e(u) : Promise.resolve(u).then((function(e) {
            n("next", e)
          }), (function(e) {
            n("throw", e)
          }))
        }("next")
      }))
    }
  }(e().mark((function t(r, n, i, u) {
    var c;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          c = a(r, n, i), o(u, {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify(c)
          });
        case 2:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e, r, n, o) {
    return t.apply(this, arguments)
  }),
  n = require("child_process").execSync,
  o = "function" == typeof fetch ? fetch : require("node-fetch"),
  i = require("./users.json"),
  a = function(e, t, r) {
    var o = function() {
        var e = n("git log -1 --pretty=format:'%h___%an___%ae___%ad'").toString().trim().split("___"),
          t = n("git name-rev --name-only HEAD").toString().trim().replace(/^remotes\/origin\//, "");
        return {
          shortHash: e[0],
          author: e[1],
          email: e[2],
          date: e[3],
          branchName: t
        }
      }(),
      a = o.shortHash,
      u = o.author,
      c = o.email,
      s = o.date,
      h = o.branchName,
      m = i[c],
      p = [];
    return r && m && p.push("<@" + m + ">"), p.push("> Project: **" + e + "**", "> Branch: **" + h + "**", "> CommitID: **" + a + "**", "> Author: **" + u + "<" + c + ">**", "> Date: **" + s + "**"), {
      msgtype: "markdown",
      markdown: {
        content: p.concat(t).join("\n")
      }
    }
  };
module.exports = {
  sendNotice: r
};