var t = require("../../../../@babel/runtime/helpers/typeof");

function e(t, e, n) {
  return e in t ? Object.defineProperty(t, e, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = n, t
}
var n = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(e) {
  return t(e)
} : function(e) {
  return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : t(e)
};
Component({
  data: {
    isIphoneX: wx.tcValidate.isIPhoneX(),
    modalList: [],
    top: "",
    renderer: ""
  },
  methods: {
    noAction: function() {},
    getCustomNavBar: function() {
      if (!this._hasGet) {
        this._hasGet = !0;
        var t = getApp(),
          e = wx.getSystemInfoSync() || {};
        e.screenHeight == e.windowHeight && t.globalData && t.globalData.totalNavHeightNew && (this.customNavBarHeight = t.globalData.totalNavHeightNew), this.pxBase = e.windowWidth ? e.windowWidth / 750 : .5
      }
    },
    dealOptions: function(t, i, o) {
      var a = this;
      if (t.title && (t.title = "object" != n(t.title) ? {
          text: t.title
        } : t.title), t.button && t.button.length) {
        var s = t.type || "A";
        t.buttons = t.button.map((function(e, n) {
          return "A" == s && ("cancel" == e.type || t.button.length > 1 && 0 == n && !e.color && !e.style) && (e.color = "#999"), !e.style && e.color && (e.style = "color:" + e.color + ";"), e
        }))
      }
      var r = o || {
        index: i,
        scrollTop: 0,
        type: "A",
        bgCanClose: !1,
        bgCloseFn: "",
        showCross: !1,
        icon: "",
        title: "",
        isSlot: !1,
        content: "",
        contentStyle: "",
        buttons: [{
          text: "确定"
        }]
      };
      return Object.assign(r, t), r._update = function(t) {
        var n = a.data.modalList.findIndex((function(t) {
          return t.index == i
        })); - 1 != n && a.setData(e({}, "modalList[" + n + "]", a.dealOptions(t, i, a.data.modalList[n])))
      }, r._hide = function(t) {
        a.btnEvent(i, 0, t)
      }, r
    },
    show: function() {
      var t = this,
        e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        n = this.data.modalList.length,
        i = this.dealOptions(e, n);
      return this.data.modalList.push(i), this.getCustomNavBar(), this.setData({
        renderer: this.renderer,
        top: this.customNavBarHeight ? "top: " + this.customNavBarHeight + "px;" : "",
        modalList: this.data.modalList
      }, (function() {
        t.fitSkyLine(n)
      })), i
    },
    rpxToPx: function(t) {
      return t ? +(t * (this.pxBase || .5)).toFixed(2) : 0
    },
    fitSkyLine: function(t) {
      var n = this;
      if (!("skyline" != this.renderer || 0 > t)) {
        var i = this.createSelectorQuery();
        i.select(".checkbox" + t).boundingClientRect(), i.exec((function(i) {
          var o, a = "height: 600rpx;",
            s = n.rpxToPx(600);
          i && i.length && i[0] && i[0].height && i[0].height < s && (a = "height:" + i[0].height + "px;");
          var r = n.data.modalList.findIndex((function(e) {
            return e.index == t
          })); - 1 != r && n.setData((e(o = {}, "modalList[" + r + "].scrollHeight", a), e(o, "modalList[" + r + "].realShow", "show"), o))
        }))
      }
    },
    bgClose: function(t) {
      var e = t.currentTarget.dataset.index;
      this.btnEvent(e, 0, "bgClose")
    },
    clickBtn: function(t) {
      var e = t.currentTarget.dataset.index,
        n = t.currentTarget.dataset.j;
      this.btnEvent(e, n, "btnClick")
    },
    clickLinkBtn: function(t) {
      var e = t.currentTarget.dataset.index;
      this.btnEvent(e, 0, "linkBtnClick")
    },
    btnEvent: function(t, e, n) {
      var i = this.data.modalList.findIndex((function(e) {
          return e.index == t
        })),
        o = this.data.modalList[i];
      if (!o || !(o.buttons || [])[e].checkFn || (o.buttons || [])[e].checkFn()) {
        var a = this.data.modalList.splice(i, 1)[0] || {};
        if (this.setData({
            modalList: this.data.modalList || []
          }), "btnClick" == n) {
          var s = (a.buttons || [])[e] || {};
          s.fn && s.fn()
        } else if ("linkBtnClick" == n) {
          var r = a.linkBtn || {};
          r.fn && r.fn()
        } else "bgClose" == n ? a.bgCloseFn && a.bgCloseFn() : n && n()
      }
    }
  }
});