var t = require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  e = require("./delegate.js"),
  r = "",
  a = -1,
  u = wx.getSystemInfoSync().windowHeight || 0,
  n = require("../../../util/util.js");
Page({
  data: {
    letters: null,
    currentquhao: "86",
    currentname: "中国大陆",
    showCurrent: !1,
    rightLetters: ["当前", "热门", "A", "B", "C", "D", "E", "F", "G", "H", "J", "K", "L", "M", "N", "P", "Q", "R", "S", "T", "W", "X", "Y", "Z"],
    currentLetterShow: "",
    isCurrentLetterShow: !1,
    scrolleter: "A"
  },
  swipeRight: function(t) {
    var e = this,
      n = this.data.rightLetters,
      s = (t.touches || [])[0] || (t.changedTouches || [])[0];
    if (s && u) {
      var o = (u - 180) / n.length,
        h = s.pageY - 100,
        c = Math.floor(h / o),
        i = n[c = c < 0 ? 0 : c > n.length - 1 ? n.length - 1 : c],
        l = i;
      if ("touchend" == t.type || i != r) {
        "touchend" != t.type && wx.canIUse("vibrateShort") && wx.vibrateShort(), clearTimeout(a), this.setData({
          isCurrentLetterShow: !0,
          currentLetterShow: l
        }), a = setTimeout((function() {
          e.setData({
            isCurrentLetterShow: !1
          })
        }), 500), r = i;
        var f = "letter_" + ({
          "当前": "current",
          "热门": "hot"
        } [i] || i);
        this.setData({
          scrolleter: f
        })
      }
    }
  },
  afterselectquhao: null,
  onLoad: function(a) {
    var u = this;
    r = "";
    var n = (0, e.getmbdelegate)();
    this.afterselectquhao = n.afterselectquhao, this.setData({
      currentquhao: n.currentquhao || "86"
    }), this.setLetterData((function(e) {
      var r, a = t(e);
      try {
        for (a.s(); !(r = a.n()).done;) {
          var n, s = r.value,
            o = !1,
            h = t(s.List);
          try {
            for (h.s(); !(n = h.n()).done;) {
              var c = n.value;
              if (c.CountryCode === u.data.currentquhao) {
                u.setData({
                  showCurrent: !0,
                  currentname: c.NameShort
                }), o = !0;
                break
              }
            }
          } catch (t) {
            h.e(t)
          } finally {
            h.f()
          }
          if (o) break
        }
      } catch (t) {
        a.e(t)
      } finally {
        a.f()
      }
    }))
  },
  checkquhao: function(t) {
    "function" == typeof this.afterselectquhao && this.afterselectquhao(t.currentTarget.dataset.quhao, t.currentTarget.dataset.name), wx.navigateBack()
  },
  setLetterData: function(t) {
    var e = this;
    n.requestData({
      url: "https://wx.17u.cn/pub/countrycode/query",
      success: function(r) {
        e.setData({
          letters: r.data.Data
        }), t(r.data.Data)
      }
    })
  }
});