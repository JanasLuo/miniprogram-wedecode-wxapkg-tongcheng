try {
  wx.onAppShow && wx.onAppShow((function(e) {
    "page/home/index/index" != e.path && wx.removeStorage({
      key: "exitPageInfo"
    })
  })), wx.onAppHide && wx.onAppHide((function() {
    var e = getCurrentPages();
    if (e.length) {
      var t = e[e.length - 1];
      if (t) {
        var o = (getApp().globalData.HomeGuideIntoPage || {})[t.route] || "";
        if (o) {
          var n = function() {
              var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
                t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                o = e.split(".");
              return o.forEach((function(e, o) {
                t = t[e] || ""
              })), decodeURIComponent(t)
            },
            a = n(o.keys[0], t.options),
            i = (o.tips || "").replace("{from}", a);
          o.keys[1] && (i = i.replace("{to}", n(o.keys[1], t.options))), a && wx.setStorage({
            key: "exitPageInfo",
            data: {
              time: Date.now(),
              data: {
                content: i,
                dateKey: o.dateKey,
                confirmText: o.ok,
                cancelText: o.cancel,
                project: o.project,
                tab: o.tab,
                path: t.route,
                query: Object.assign({}, t.options || {}, o.options || {})
              }
            }
          })
        }
      }
    }
  }))
} catch (e) {}