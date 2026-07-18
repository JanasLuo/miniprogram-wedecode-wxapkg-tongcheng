var e, o = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  n = require("../../../util/index"),
  a = require("../../../../../../util/encrypt"),
  c = function() {
    return e = e || require("../../../../../home/index/store/index").commonVm
  };
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    outStyle: {
      type: String,
      value: ""
    },
    couponList: {
      type: Array,
      value: []
    },
    project: {
      type: String,
      value: ""
    }
  },
  observers: {
    "couponList.**": function(e, o) {
      if (console.log("couponList changed:", e), Array.isArray(e) && e.length) {
        var a = !e.find((function(e) {
            return 1 != e.couponStatus
          })),
          c = e.find((function(e) {
            return 1 == e.couponStatus
          })),
          i = "领更多券",
          r = "超值好券直接领",
          s = 0,
          u = "场景①：无浏览";
        this.data.project && (a && e.length >= 3 ? (r = '<span>超值<span style="color: #FF5346;">'.concat(this.data.project, "</span>优惠券可用</span>"), i = "更多优惠券", s = 1, u = "场景④：有浏览有券（大于3张）") : c ? (r = "券上加券，好券直接领", u = "场景③：有浏览有券（不足3张）") : (r = "超值好券免费送", u = "场景②：有浏览无券")), this.setData({
          "couponInfo.title": r,
          "couponInfo.moreBtn": i,
          "couponInfo.styleType": s,
          "couponInfo.scene": u
        });
        var p, l = t(e);
        try {
          for (l.s(); !(p = l.n()).done;) {
            var d = p.value;
            n.vmV2.evEPV2("券", "场景[".concat(u, "]^券名称[").concat(d.couponName, "]"), "曝光")
          }
        } catch (e) {
          l.e(e)
        } finally {
          l.f()
        }
      }
    }
  },
  data: {
    couponInfo: {
      title: "超值好券直接领",
      moreBtn: "领更多券",
      styleType: 0,
      scene: ""
    },
    _errCount: 0
  },
  pageLifetimes: {
    show: function() {
      console.log("coupon-show refid", n.vmV2.refid)
    }
  },
  lifetimes: {
    attached: function() {
      console.log("coupon-attached refid", n.vmV2.refid)
    },
    ready: function() {
      console.log("coupon-ready")
    },
    detached: function() {
      console.log("coupon-detached")
    }
  },
  methods: {
    onTest: function() {},
    getCouponUrl: function(e) {
      var o = "https://m.17u.cn/activity/sspa/weixinPub/myCard",
        t = -1;
      switch (+e) {
        case 110:
        case 133:
        case 134:
        case 135:
          t = 3;
          break;
        case 109:
        case 131:
        case 132:
          t = 1;
          break;
        case 108:
        case 116:
        case 129:
          t = 0;
          break;
        case 112:
          t = 33;
          break;
        case 113:
          t = 2;
          break;
        case 111:
          t = 24
      }
      return t >= 0 && (o = "/page/home/index/index?" + (t >= 0 ? "tab=" + t : "")), o
    },
    onCouponDetail: function(e) {
      var o = e.currentTarget.dataset.index,
        t = e.currentTarget.dataset.item,
        a = "";
      if (1 == t.couponStatus) {
        var i = t.couponUrl || this.getCouponUrl(2 == t.couponSource ? t.orgProjectType : 0);
        c().navigateTo(i), a = "去使用", 0 === (null == i ? void 0 : i.indexOf("/page/home/index/index")) && this.triggerEvent("close", {
          type: 1,
          msg: "close"
        }, {
          bubbles: !0,
          composed: !0
        })
      } else 2 == t.couponStatus ? (this.receiveCoupon(t, o), a = "立即领取") : (0, n.showToast)("优惠券不可用");
      n.vmV2.evEPV2("券", "场景[".concat(this.data.couponInfo.scene, "]^券名称[").concat(t.couponName, "]^点击按钮文案[").concat(a, "]"), "点击")
    },
    _getData: function(e, o) {
      var t, n;
      return 200 == (null == e || null === (t = e.Data) || void 0 === t || null === (n = t[o]) || void 0 === n ? void 0 : n[o + "__code"]) && e.Data[o]
    },
    receiveCoupon: function(e, t) {
      var i = this,
        r = function() {
          i.data._errCount++, (0, n.showToast)(i.data._errCount >= 3 ? "已为您上报处理异常，请耐心等待" : "网络异常，请稍后再试")
        };
      e.xeData ? (wx.showLoading({
        title: "领取中",
        mask: !0
      }), (0, a.encryptData)(e.xeData).then((function(a) {
        var s = a.data,
          u = a.version;
        c().ajax4({
          alone: !0,
          url: "".concat(n.vmV2.apiUrl, "/homemarketapi/aggregator/index"),
          apis: [{
            method: "logolhfreceivecoupon",
            data: {
              xeData: s,
              xeVersion: u,
              osType: wx.tcUtil.getSystemInfoSync().platform
            }
          }],
          timeout: 6e3,
          success: function(a) {
            var c = a.data;
            wx.hideLoading();
            var s = i._getData(c, "logolhfreceivecoupon");
            if (console.log("receivecouponData", s), 0 == (null == s ? void 0 : s.code)) {
              (0, n.showToast)("领取成功！");
              var u = s.coupon,
                p = Object.assign({}, e, {
                  couponExpireTime: u.couponExpireTime,
                  couponRemainingTime: u.couponRemainingTime,
                  couponStatus: u.couponStatus
                });
              i.setData(o({}, "couponList[".concat(t, "]"), p))
            } else r()
          },
          fail: function(e) {
            wx.hideLoading(), console.log(e), r()
          }
        })
      })).catch((function(e) {
        console.log("coupon encryptData", e), r()
      }))) : r()
    },
    onMoreCoupons: function() {
      0 === this.data.couponInfo.styleType ? (0, n.go)("https://wx.17u.cn/wxmembercenterh5/html/max/coupon/center?refid=2000257246", "", !0) : (0, n.go)("/page/home/webview/webview?needwrap=1&src=https%3A%2F%2Fm.17u.cn%2Factivity%2Fsspa%2FweixinPub%2FmyCard%3Fsid%3D1%26refid%3D2000257247"), n.vmV2.evEPV2("券", "场景[".concat(this.data.couponInfo.scene, "]^券名称[]^点击按钮文案[").concat(this.data.couponInfo.moreBtn, "]"), "点击")
    }
  }
});