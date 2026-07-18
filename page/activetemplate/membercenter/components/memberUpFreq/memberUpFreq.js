require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../util/index"),
  t = require("../../../../../util/userInfo.js");
Component({
  properties: {
    tabIndex: {
      type: String,
      value: ""
    },
    wxrefid: {
      type: String,
      value: ""
    },
    refid: {
      type: String,
      value: ""
    }
  },
  data: {
    _isFirst: !0,
    showMemberUpFreq: !1,
    nickName: "同程旅行会员",
    avatarUrl: "https://pic5.40017.cn/i/ori/1J7lAzHXIGI.png",
    info: null,
    showPopGuide: !0,
    resourceLabel: null,
    showResourceBanner: !1,
    resourcePrefix: "",
    feedsUpdate: !1,
    showedFeeds: !1
  },
  observers: {
    tabIndex: function(e, t) {
      1 == e && this.onPageShow()
    }
  },
  pageLifetimes: {
    show: function() {
      console.log("memberUpFreq-page-show"), this.data._isFirst || 1 != this.data.tabIndex || this.onPageShow()
    }
  },
  lifetimes: {
    attached: function() {
      console.log("memberUpFreq-attached"), e.vmV3.wxrefid = this.data.wxrefid || this.data.refid || ""
    },
    ready: function() {
      console.log("memberUpFreq-ready")
    },
    detached: function() {
      console.log("memberUpFreq-detached")
    }
  },
  methods: {
    onPageShow: function() {
      var e = this;
      console.log("memberUpFreq-onPageShow"), this.getUserInfo(), this.getMemberV2Info(), this.selectAllComponents(".auto-call-page-show").forEach((function(e) {
        e && "function" == typeof e.onPageShow && e.onPageShow()
      }));
      var t = this.selectComponent(".member-ai-news-footprints");
      t && t.queryData(), this.selectComponent(".member-rec-feeds") && this.setData({
        feedsUpdate: !0
      }, (function() {
        setTimeout((function() {
          e.setData({
            feedsUpdate: !1
          })
        }), 300)
      }))
    },
    getUserInfo: function() {
      var e = this;
      t.getUserInfo1((function(t) {
        e.setData({
          nickName: t.nickName || "同程旅行会员",
          avatarUrl: t.avatarUrl || "https://pic5.40017.cn/i/ori/1J7lAzHXIGI.png"
        })
      }), (function() {}))
    },
    getMemberV2Info: function() {
      var t = this;
      (0, e.ajax)({
        url: "member/v2/info",
        method: "get",
        data: {}
      }).then((function(n) {
        var o = n.data || {};
        if (200 != o.code || !o.data) throw Error("会员等级信息获取失败");
        var i = o.data;
        e.vmV3.suffix = "^当前会员等级：".concat(i.gradeName, "^当前会员星级：").concat(i.star || "无", "^会员阶段：").concat([2, 8].includes(i.showType) ? "升级" : "保级", "^");
        var r = e.vmV3.suffix;
        r = (r = r.slice(1)).slice(0, -1), t.setData({
          _isFirst: !1,
          showMemberUpFreq: !0,
          info: i,
          resourceLabel: "".concat(i.gradeName, "专享"),
          resourcePrefix: r
        }), t.triggerEvent("initResult", {
          isInit: o.data
        }), e.vmV3.evFreq("会员身份模块", "曝光^提醒文案：".concat(i.reminderTxt || "无"), "曝光")
      })).catch((function() {
        t.triggerEvent("initResult", {
          isInit: !1
        })
      }))
    },
    clickGradeScore: function() {
      e.vmV3.evFreq("会员身份模块", "点击：当前等级分^提醒文案：".concat(this.data.info.reminderTxt || "无"), "点击"), (0, e.go)("https://wx.17u.cn/wxmembercenterh5/html/max/center/ratingRule?refid=".concat(e.vmV3.wxrefid))
    },
    clickMemberCenter: function() {
      e.vmV3.evFreq("会员身份模块", "点击：会员等级^提醒文案：".concat(this.data.info.reminderTxt || "无"), "点击"), (0, e.go)("/page/activetemplate/membercenter/home/index?wxrefid=".concat(e.vmV3.wxrefid))
    },
    onFootprintsShow: function(e) {
      console.log("onFootprintsShow", e), this.setData({
        showResourceBanner: e.detail.show
      })
    },
    onFeedsInitOk: function(e) {
      var t;
      (null === (t = e.detail) || void 0 === t ? void 0 : t.isInit) && this.setData({
        showedFeeds: !0
      })
    }
  }
});