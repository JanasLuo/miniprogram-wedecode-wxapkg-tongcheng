var t = require("../../store/index");
require("../../../../../util/userInfo"), getApp();
Component({
  options: {
    virtualHost: !0
  },
  properties: {
    isNew2025: {
      type: Boolean,
      value: !1
    },
    skin: {
      type: Object,
      value: null
    },
    list: {
      type: Array,
      value: [],
      observer: function(e) {
        if (e && e.length) {
          var i = t.commonVm.storage.markKeys;
          e.forEach((function(t) {
            var e = t.SubCacheKey;
            (t.SubscriptShow && e && i.indexOf(e) >= 0 || 0 == t.SubscriptShow) && (t.Subscript = 0), 0 === t.Subscript && (t.SubScriptUrl = ""), 2 === t.Subscript && (t.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_hot.png"), 3 === t.Subscript && (t.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_new.png")
          })), this.setData({
            list2: e,
            testA: !0
          }), this.iconsShow(e.slice(0, 5), 1)
        }
      }
    },
    tabFold: {
      type: Boolean,
      value: !1
    },
    tabHasMarkImg: {
      type: Number,
      value: 1
    }
  },
  data: {
    topColor: "#45CD6D",
    list2: [],
    testA: !1,
    firstScroll: !0,
    height: 124
  },
  lifetimes: {
    attached: function() {
      var t = this;
      this.setData({
        renderer: this.renderer,
        height: 124,
        topColor: this.data.isNew2025 ? "#45CC6D" : "#45CD6D"
      });
      try {
        getApp().commonEvent.listen((function(e) {
          var i = wx.tcUtil.get(e, "Data.comconfig.bigEvent", !1);
          t.setData({
            bigEvent: i
          })
        }))
      } catch (t) {}
      "skyline" == this.renderer && setTimeout((function() {
        var e, i = wx.homeUtil.getParent();
        try {
          t.applyAnimatedStyle(".icons_1", ((e = function() {
            return {
              opacity: i.navBarOpactiy.value,
              height: i.icon1Height.value + "rpx"
            }
          })._closure = {
            t: {
              navBarOpactiy: i.navBarOpactiy,
              icon1Height: i.icon1Height
            }
          }, e.asString = 'function _f(){const{t}=jsThis._closure;{return{opacity:t.navBarOpactiy.value,height:t.icon1Height.value+"rpx"};}}', e.__workletHash = 0xd522e44beeb, e.__location = "page/home/index/components/topicons/topicons.js (1:1253)", e.__worklet = !0, e)), t.applyAnimatedStyle(".ul1", function() {
            var t = function() {
              return {
                opacity: i.navBarOpactiy.value
              }
            };
            return t._closure = {
              t: {
                navBarOpactiy: i.navBarOpactiy
              }
            }, t.asString = "function _f(){const{t}=jsThis._closure;{return{opacity:t.navBarOpactiy.value};}}", t.__workletHash = 8040880790281, t.__location = "page/home/index/components/topicons/topicons.js (1:1372)", t.__worklet = !0, t
          }()), t.applyAnimatedStyle(".icons_2", function() {
            var t = function() {
              return {
                opacity: 1 - i.navBarOpactiy.value,
                height: i.icon2Height.value + "rpx",
                zIndex: i.navBarOpactiy.value > .8 ? 0 : 13
              }
            };
            return t._closure = {
              t: {
                navBarOpactiy: i.navBarOpactiy,
                icon2Height: i.icon2Height
              }
            }, t.asString = 'function _f(){const{t}=jsThis._closure;{return{opacity:1-t.navBarOpactiy.value,height:t.icon2Height.value+"rpx",zIndex:t.navBarOpactiy.value>0.8?0:13};}}', t.__workletHash = 0xf1e56c185c7, t.__location = "page/home/index/components/topicons/topicons.js (1:1462)", t.__worklet = !0, t
          }())
        } catch (i) {}
      }), 1e3)
    }
  },
  methods: {
    iconsShow: function(e, i) {
      var n = [];
      e.forEach((function(t) {
        0 != t.SubscriptShow && t.Subscript && n.push(t.OperTitle)
      }));
      var a = e.map((function(t) {
          return t.OperTitle
        })).join(","),
        o = e.map((function(t) {
          return t.EnName
        })).join(","),
        c = e.map((function(t) {
          return t.Id
        })).join(","),
        r = e[0].CityId || "",
        s = e[0].CityName || "",
        p = e[0].ProjectId || "",
        u = t.commonVm.getParent();
      if (u) {
        var l = "^当前项目:".concat(u.getFirstTabName(), "^曝光:").concat(a, "^角标曝光:").concat(n.join(","), "^").concat(r, "^").concat(s, "^").concat(o, "^").concat(i ? i + "屏" : "", "^后台模块id:").concat(p, "^资源id:").concat(c, "^");
        t.commonVm.ubtEvent("", "曝光", "顶部入口", l)
      }
    },
    scroll: function() {
      this.data.firstScroll && (this.setData({
        firstScroll: !1
      }), this.iconsShow(this.data.list2.slice(5), 2))
    },
    jump: function(e) {
      var i = e.currentTarget.dataset,
        n = i.item,
        a = i.index,
        o = (i.index1, i.from, this.data.list2),
        c = t.commonVm.locParamReplace(n.RedirectUrl),
        r = n.MiniAppId && 3 == n.JumpType ? n.MiniAppId : "",
        s = "#dachefenping#" == n.OperSubTitle || n.SplitScreen;
      wx.homeUtil.navigateTo({
        url: c,
        appId: r,
        embeddedApp: s
      });
      var p = wx.homeUtil.commonVm.storage.markKeys,
        u = n.SubCacheKey,
        l = !!n.Subscript;
      n.SubscriptShow && u && -1 == p.indexOf(u) && (o[a].Subscript = 0, this.setData({
        list2: o
      }), p.push(u), wx.homeUtil.commonVm.setStorage({
        topIcons: o
      }));
      var h = t.commonVm.getParent(),
        m = n.ProjectId || "",
        v = "^当前项目:".concat(h.getFirstTabName(), "^点击:").concat(n.OperTitle, "^顺序:").concat(a + 1, "^");
      v += "".concat(l ? "有" : "无", "角标^").concat(n.CityId || "", "^").concat(n.CityName || "", "^").concat(n.EnName || "", "^").concat(this.data.tabFold ? "悬浮" : "默认", "^").concat(this.data.testA ? (a > 4 ? 2 : 1) + "屏" : "", "^后台模块id:").concat(m, "^资源id:").concat(n.Id, "^"), t.commonVm.ubtEvent("", "点击", "顶部入口", v)
    }
  }
});