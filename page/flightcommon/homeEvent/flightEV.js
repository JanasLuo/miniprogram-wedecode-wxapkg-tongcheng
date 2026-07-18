var e = require("../wk/index.js").WuKongJS,
  o = {
    wkev: function(o, a, n) {
      return function(t, r, d, u, g, i, c, m) {
        e.sendEvent2({
          projectId: "0",
          pageUrl: "page/home/index/index",
          traceId: c,
          rootPageName: o,
          rootPageCode: a,
          orgpagename: n,
          moduleId: i,
          subPageName: t,
          subPageCode: r,
          actionName: d,
          actionCode: u,
          extra: g,
          extend: m
        })
      }
    }
  };
module.exports = {
  wkev: o.wkev
};