function e(e, t, a) {
  return t in e ? Object.defineProperty(e, t, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = a, e
}

function t() {
  var e = [{
    text: "首页",
    pagePath: "/page/home/index/index",
    iconPath: "/image/home/home_tab_sy.png",
    selectedIconPath: "/image/home/home_tab_sy_down.png",
    order: 0
  }, {
    text: "里程商城",
    pagePath: "/page/home/mall/mall",
    iconPath: "/image/home/home_tab_sc.png",
    selectedIconPath: "/image/home/home_tab_sc_down.png",
    order: 2
  }, {
    text: "订单",
    pagePath: "/page/home/order/order",
    iconPath: "/image/home/home_tab_dd.png",
    selectedIconPath: "/image/home/home_tab_dd_down_re.png",
    order: 3
  }, {
    text: "我的",
    pagePath: "/page/home/myinfonew/myinfonew",
    iconPath: "/image/home/home_tab_wd.png",
    selectedIconPath: "/image/home/home_tab_wd_down.png",
    order: 4
  }, {
    text: "目的地",
    pagePath: "/page/home/destination/destination",
    iconPath: "/image/home/home_tab_mdd.png",
    selectedIconPath: "/image/home/home_tab_mdd_down.png",
    order: 1
  }];
  return r.commonVm.storage.mallTabData && Object.assign(e[1], r.commonVm.storage.mallTabData), e
}
require("../../../@babel/runtime/helpers/Arrayincludes");
var a, n = require("../../../util/common"),
  o = require("../../../util/userInfo"),
  i = require("../../../util/switchScreen"),
  r = require("../../home/index/store/index"),
  c = (require("../../home/index/util/index"), require("./skin-controller")),
  m = (a = c) && a.__esModule ? a : {
    default: a
  },
  l = getApp(),
  s = !1,
  g = !1,
  h = !1,
  d = {},
  p = "myTabbar",
  u = "微信同程入口-首页-小程序",
  w = "点击",
  b = function(e) {
    return e ? "是" : "否"
  };
Component({
  properties: {
    current: {
      type: Number,
      value: 3
    }
  },
  data: {
    skin: null,
    list: t()
  },
  methods: {
    handleSkinImageError: function(e) {
      m.default.handleSkinImageError(e)
    },
    tabChange: function(e) {
      var t = e.currentTarget.dataset,
        a = t.index,
        o = t.item,
        i = this.data,
        c = i.current,
        m = i.list,
        f = c,
        x = wx.tcUtil.get(m[f], "pagePath", "");
      if (a !== f) {
        r.commonVm.tabbarClickData = {
          list: m,
          index: a,
          item: o
        };
        var S = o.pagePath;
        wx.switchTab({
          url: S
        });
        var v = getApp().globalData.bottomTab,
          D = wx.getStorageSync("bottom-tab-marks") || [],
          _ = v[a];
        _ && _.SubscriptShow && D.indexOf(_.SubCacheKey) < 0 && (D.push(_.SubCacheKey), wx.tcfw.setStorageSync("bottom-tab-marks", D), v[a] = "");
        var y = this.trkDt(),
          k = getApp().globalData,
          P = k.scene,
          I = k.wallet;
        (0, n.ev)(x, 2e3, "底部tab", "^" + o.text + "^" + y.sType + "^" + y.sCrowd + "^场景值:" + P + "^wallet:" + I + "^" + (o.abKey || "") + ":" + (o.abValue || "") + "^" + ("黑卡甄选" == o.text ? 1 == this.data.vvipState ? "已激活" : "未激活" : ""), "微信同程入口-首页-小程序", "点击"), 3 == a && function(e) {
          var t = function(t, a) {
            return (0, n.ev)(e, 2e3, t, a, u, w)
          };
          if (t("下拉拦截校验", "^已点击过我的:" + b(s) + "^场景值非1019:" + b(1019 != l.globalData.scene) + "^先知人群已过滤:" + b(!h) + "^切屏状态未满足:" + b(!g) + "^" + p + "^"), !s && 1019 == l.globalData.scene && h && g) {
            var a = wx.tcUtil.getSystemInfoSync(),
              o = a.platform,
              i = a.SDKVersion,
              c = ["android"].includes(o) && wx.tcUtil.compareVersion(i, "3.0.2");
            if (t("平台拦截校验", "^是否为非安卓:" + b(!c) + "^" + p + "^"), c) {
              var m = 6048e5,
                f = wx.getStorageSync("enter_1089_time") || 0;
              if (t("缓存拦截校验", "^七天内已点击过:" + b(Date.now() - f <= m) + "^" + p + "^"), !(Date.now() - f <= m)) {
                var x = r.commonVm.getNetwork && r.commonVm.getNetwork() || {},
                  S = x.isHighLevel,
                  v = x.isHighNetwork,
                  D = x.isWeakNetwork,
                  _ = S && v && !D;
                if (t("设备校验", "建议屏蔽触发:" + b(_) + "^低档机:" + b(!S) + ",弱网:" + b(D) + ",低手机网络:" + b(!v) + "^" + p + "^"), _) {
                  var y = (wx.getExptInfoSync && wx.getExptInfoSync(["expt_1769484109"]) || {}).expt_1769484109 || "";
                  if (t("底部tab进下拉切换AB", (y || "底部tab进下拉切换") + "^是否屏蔽触发:" + b(!_) + "^" + p + "^"), wx.setStorageSync("enter_1089_time", Date.now()), "A" === y || "B" === y) {
                    s = !0;
                    var k = wx.tcUtil.get(d, "android." + y, ""),
                      P = wx.tcUtil.get(d, "android.default", "");
                    console.log("---configABInfo->", k), console.log("---configDefaultInfo->", P);
                    var I = wx.tcUtil.get(__wxConfig, "envVersion", "release");
                    wx.openEmbeddedMiniProgram && wx.openEmbeddedMiniProgram({
                      appId: "wx6b6a007ad1999b5d",
                      path: "/subpackages/independent/transfer/index?path=" + encodeURIComponent(e) + "&wallet=" + l.globalData.wallet,
                      envVersion: I,
                      extraData: {
                        abTest: y,
                        startTime: Date.now(),
                        entrance: p,
                        configInfo: k || P || {}
                      }
                    }), l.globalData.pullDownState = !0, t("底部tab进下拉切换", "触发拉起半屏^" + p + "^")
                  }
                }
              }
            }
          }
        }(S)
      }
    },
    setBadge: function() {
      var e = getApp().globalData.bottomTab,
        t = this.data.current,
        a = null;
      e.forEach((function(e, n) {
        if (e && n != t) {
          var o = {
            2: "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_hot.png",
            3: "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_new.png",
            4: e.SubScriptUrl
          } [e.Subscript] || "";
          a = {
            index: n,
            type: e.Subscript,
            img: o,
            crowd: e.CrowedName
          }
        }
      })), this.setData({
        tabMark: a
      })
    },
    trkDt: function() {
      var e = this.data.tabMark;
      return {
        sType: e && e.type && ["", "小红点", "hot", "new", "自定义"][e.type] || "",
        sCrowd: e && e.crowd ? e.crowd : "",
        index: e && e.index >= 0 ? e.index : -1
      }
    },
    trkShow: function() {
      var e = this.trkDt(),
        t = getApp().globalData,
        a = t.scene,
        o = t.wallet,
        i = this.data.list;
      setTimeout((function() {
        i.forEach((function(t, i) {
          var r = t.pagePath,
            c = "^" + t.text + "^" + (e.index == i ? e.sType : "") + "^" + (e.index == i ? e.sCrowd : "") + "^场景值:" + a + "^wallet:" + o + "^" + (t.abKey || "") + ":" + (t.abValue || "") + "^";
          (0, n.ev)(r, 2e3, "底部tab", c, "微信同程入口-首页-小程序", "曝光")
        }))
      }), 300)
    },
    setBlackMember: function() {
      var t = Object.assign(this.data.list[1], {
        text: "黑卡甄选",
        iconPath: "https://pic5.40017.cn/i/ori/1BfrlMBN0D6.png",
        selectedIconPath: "https://pic5.40017.cn/i/ori/1BfrkjZuSpq.png"
      });
      2 == t.iconType && (delete t.iconType, r.commonVm.setStorage({
        mallTabData: null
      })), this.setData(e({}, "list[1]", t)), (0, n.ev)(wx.tcNowPath || "home", 2e3, "底部tab", "^黑卡甄选^黑卡状态:" + (1 == this.data.vvipState ? "已激活" : "未激活"), "微信同程入口-首页-小程序", "曝光")
    },
    setMailIcon: function() {
      var t = this;
      r.commonVm.maillTab.getData().then((function(a) {
        if (a) {
          r.commonVm.setStorage({
            mallTabData: a
          });
          var n = Object.assign(t.data.list[1], a);
          t.setData(e({}, "list[1]", n))
        }
      }))
    },
    setSwitchScreenStatus: function() {
      (0, i.getSwitchScreen)({
        activityId: "wodeyemianzhiruxiala"
      }).then((function(e) {
        console.log("---getSwitchScreen--wodeyemianzhiruxiala->", e), e && e.isOpen && (g = !0)
      }))
    }
  },
  lifetimes: {
    attached: function() {
      var e = this;
      m.default.initSkin(this), this.setData({
        list: t()
      }), this.setBadge(), r.commonVm.getTabbarVm = function() {
        return e
      }, r.commonVm.maillTab.getData(), (0, o.getMemberGrade)().then((function(t) {
        1 == t.vvipState || 0 == t.vvipState ? (e.setData({
          vvipState: 1
        }), e.setBlackMember()) : e.setMailIcon(), e.trkShow()
      })).catch((function(t) {
        e.setMailIcon(), e.trkShow()
      })), "android" === wx.tcUtil.getSystemInfoSync().platform && 1019 == l.globalData.scene && (r.commonVm.initNetwork && r.commonVm.initNetwork(), r.commonVm.getDropDownConfig && r.commonVm.getDropDownConfig().then((function(e) {
        console.log("---getDropDownConfig->", e), h = e.ioswalletswitchv2, d = e.dropDownConfig || {}
      })))
    },
    detached: function() {
      m.default.disposeSkin(this)
    }
  },
  pageLifetimes: {
    show: function() {
      this.setBadge(), "android" === wx.tcUtil.getSystemInfoSync().platform && 1019 == l.globalData.scene && this.setSwitchScreenStatus()
    }
  }
});