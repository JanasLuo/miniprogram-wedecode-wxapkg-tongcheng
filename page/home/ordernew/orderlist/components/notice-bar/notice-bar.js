var e = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = e(require("../../../commonLibs/model/order")),
  i = require("../../../commonLibs/utils/utils"),
  n = e(require("../../../commonLibs/utils/track")),
  o = new a.default,
  s = getApp().globalData.totalNavHeightNew;
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    isOld: {
      type: Boolean,
      default: !1
    },
    page: String,
    orderType: Number,
    extendHeight: {
      type: Number,
      default: 0
    }
  },
  data: {
    top: s,
    isShow: !1,
    notice: "",
    linkUrl: ""
  },
  lifetimes: {
    attached: function() {
      this.getNoticeInfo()
    }
  },
  methods: {
    getNoticeInfo: function() {
      var e = this;
      return r(t().mark((function r() {
        var a, i, s, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return a = e.data, i = a.page, s = a.orderType, t.next = 5, o.getNoticeInfo(i, s);
            case 5:
              l = t.sent, e.setData({
                notice: l.description,
                linkUrl: l.linkUrl
              }), l.description && (e.setData({
                isShow: !0
              }), e.triggerEvent("noticeShow", e.data.isShow), (0, n.default)("^公告曝光^", e.data.page));
            case 7:
            case "end":
              return t.stop()
          }
        }), r)
      })))()
    },
    toggleShow: function(e) {
      var t = e.currentTarget.dataset.value;
      this.setData({
        isShow: t
      }), (0, n.default)("^关闭公告^", this.data.page)
    },
    openLink: function() {
      this.data.linkUrl && ((0, i.openUrl)(this.data.linkUrl), (0, n.default)("^点击公告跳转^", this.data.page))
    }
  }
});