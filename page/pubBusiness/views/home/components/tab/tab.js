require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../config"),
  a = require("../../../../util/tool"),
  n = require("../../../../util/wrapConfig"),
  r = require("../util");
Component((0, n.wrapComponentConfig)({
  properties: {
    pageFrom: {
      type: String,
      value: ""
    },
    unRead: {
      type: Number,
      default: 0,
      observer: function(e) {
        e && this.hasMessageCenter() && (0, r.track)({
          action: "view",
          label: "未读消息",
          value: {
            messagecount: e
          }
        })
      }
    },
    backIconData: {
      type: Object,
      value: {}
    }
  },
  data: {
    tabIdx: 0,
    tabList: [{
      name: "首页",
      type: "home",
      jumpUrl: "/page/pubBusiness/views/home/home"
    }, {
      name: "福利中心",
      type: "privilege",
      icon: "https://pic5.40017.cn/i/ori/ed500-1EQfmHYAnL2.png",
      jumpUrl: "/tourism/privilege?qdid=qIibLWsNw&refid=2000462654"
    }, {
      name: "逛逛",
      type: "poster",
      jumpUrl: "/tourism/poster"
    }, {
      name: "消息中心",
      type: "msg",
      icon: "https://pic5.40017.cn/i/ori/ed500-1DaXm1nTBMQ.png",
      jumpUrl: "/tourism/message?qdid=qgetPx4IN&refid=2000240110"
    }, {
      name: "我的订单",
      type: "order",
      icon: "https://pic5.40017.cn/i/ori/ed500-1DaXi3jWH9C.png",
      jumpUrl: "/page/home/ordernew/indents/projects/projects?isSingle=0&productId=1009&productName=旅游度假"
    }],
    loading: !0
  },
  lifetimes: {
    attached: function() {
      this.getActivityIcon()
    }
  },
  methods: {
    getActivityIcon: function() {
      var n = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, a) {
            return function n(r, i) {
              try {
                var c = t[r](i),
                  o = c.value
              } catch (e) {
                return void a(e)
              }
              return c.done ? void e(o) : Promise.resolve(o).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var i, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, (0, a.djRequest)({
                method: "POST",
                url: t.baseURL + "/vacation/webapp/tabbar/activityIcon"
              });
            case 2:
              (i = e.sent) && i.icon && ((c = n.data.tabList).splice(2, 1, i), n.setData({
                tabList: c
              })), n.setData({
                loading: !1
              }), n.trackView();
            case 6:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    },
    trackView: function() {
      var e = this;
      wx.nextTick((function() {
        e.data.tabList.forEach((function(e) {
          (0, r.track)({
            action: "view",
            label: "底部导航栏曝光",
            value: {
              iconname: e.name
            }
          })
        })), (0, r.track)({
          action: "view",
          label: "底部导航栏推荐"
        })
      }))
    },
    checkMsgTabName: function(e) {
      return ["消息中心", "消息"].includes(e)
    },
    hasMessageCenter: function() {
      var e = this;
      return this.data.tabList.some((function(t) {
        return e.checkMsgTabName(t.name)
      }))
    },
    tabClick: function(e) {
      var t = e.currentTarget.dataset,
        n = t.index,
        i = t.item;
      if (n != this.data.tabIdx) {
        var c = i.jumpUrl,
          o = i.name,
          s = i.url;
        (0, r.track)({
          label: "底部导航栏点击",
          value: {
            iconname: o
          }
        }), this.checkMsgTabName(o) && this.data.unRead > 0 && (0, r.track)({
          label: "未读消息",
          value: {
            messagecount: this.data.unRead
          }
        }), (0, a.openUrl)(c || s)
      }
    },
    backHandler: function() {
      var e = this.data.backIconData;
      (0, r.track)({
        label: "底部导航栏推荐",
        value: {
          type: e.text
        }
      }), this.triggerEvent("backTo")
    }
  }
}));