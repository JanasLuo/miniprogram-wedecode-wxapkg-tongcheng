require("../../../../util/common");
var e = null;
module.exports = {
  initCacheManager: function() {
    try {
      if (e || !wx.createCacheManager) return;
      (e = wx.createCacheManager()).addRules([{
        id: "home-aggregator-rule",
        method: "POST",
        url: "https://wx.17u.cn/xcxhomeapi/aggregator/index",
        maxAge: 864e5,
        dataSchema: [{
          name: "apis",
          schema: {
            type: "any",
            value: function(e) {
              var a = !1;
              return e.forEach((function(e, t) {
                var n = "banner" == e.method,
                  r = wx.tcUtil.get(e, "data.projectId");
                a = n && 10 == r || a
              })), a
            }
          }
        }]
      }, {
        id: "home-converge-rule",
        method: "POST",
        url: "https://wx.17u.cn/xcxhomeapi/home/converge",
        maxAge: 864e5,
        dataSchema: [{
          name: "method",
          schema: {
            type: "string",
            value: "opeicon"
          }
        }, {
          name: "projectid",
          schema: {
            type: "number",
            value: function(e) {
              return 240 == e || 11 == e
            }
          }
        }]
      }]), e.on("request", (function(a) {
        return new Promise((function(t, n) {
          var r = e.match(a);
          r && r.data ? (console.log(r.data, a, "cacheManagerInstance  request success"), t(r.data)) : n({
            errMsg: "catch not found: ".concat(a.url)
          })
        }))
      }))
    } catch (e) {}
  }
};