var e = require("../index/store/index"),
  a = getApp(),
  t = "../../../",
  i = (require(t + "util/util.js"), require(t + "util/userInfo.js")),
  n = require(t + "util/common.js");

function o(e, a, t) {
  n.ev("page/home/care/index", 2e3, e, a, "微信同程入口-首页-老年版", t || "点击")
}
Page({
  data: {
    totalNavHeight: a.globalData.totalNavHeightNew || 64,
    tabs: [{
      name: "火车票",
      img: "train1",
      url: "/page/home/subPackages/care/home/index?tab=0"
    }, {
      name: "机票",
      img: "flight1",
      url: "/page/home/subPackages/care/home/index?tab=1"
    }, {
      name: "酒店",
      img: "hotel1",
      url: "/page/hotel/pages/inlandnew/vitalviews/newlist/index?ref=wxqbh5&isLaunch=true&isPopup=0&indate=YYYY-MM-DD&outdate=YYYY-MM-DD&ch=laonianbanliebiao_shouye_01"
    }, {
      name: "汽车票",
      img: "bus1",
      url: "/page/home/subPackages/care/home/index?tab=2"
    }, {
      name: "旅游",
      img: "travel2",
      url: "/page/home/webview/webview?isSocket=pezde9teupfzdc1fr5bu9wxbjczibbic&src=https%3A%2F%2Fwx.17u.cn%2Fjourney%2Folderindex%3Fmodid%3DmNwy7Ij5D%26refid%3D2000037680"
    }, {
      name: "打车",
      img: "usecar",
      url: "/page/usecar/index/index?btype=specialCarIndex&stype=CAR_NOW&refid=1909215052&wxrefid=1909215052"
    }, {
      name: "门票",
      img: "scenery2",
      url: "/page/top/pages/scenery/adPortal/adPortal?q=%2Fpage%2Ftop%2Fpages%2Fscenery%2Flist%2Flist%3Fbm%3Dbm%26cityId%3D%26themeid%3D%26sortByOrderCount%3D1%26wxrefid%3D2000095884%26if%3D%26of%3Dsc00004096",
      className: "item2"
    }, {
      name: "一日游",
      img: "dayTrip2",
      url: "/page/scenery/localactivity/transfer/transfer?q=https%3A%2F%2Fwx.17u.cn%2Flocalactivity%2FdayTrip%2Flist%3FcityId%3D%26cityName%3D%26refid%3D2000095889%26of%3Dsc00004092",
      className: "item2"
    }, {
      name: "周边游",
      img: "zhoubian",
      url: "/page/scenery/travelaround/index/index?cityId=&cityName=&wxrefid=2000155826&of=sc00004841",
      className: "item2"
    }, {
      name: "出境游",
      img: "chujingyou1",
      url: "/page/home/webview/webview?src=https%3A%2F%2Fwx.17u.cn%2Ftourism%2Fchujing%3Frefid%3D2000086622%26modid%3Dm25jtJ2wI",
      className: "item2"
    }, {
      name: "邮轮",
      img: "youlun2",
      url: "/page/home/webview/webview?src=https%3A%2F%2Fwx.17u.cn%2Fyoulun%2F%3Frefid%3D2000121419%26modid%3Dmkp659LhY",
      className: "item2"
    }, {
      name: "定制游",
      img: "dingzhi",
      url: "/page/home/webview/webview?src=https%3A%2F%2Fwx.17u.cn%2Fjolly%2Ftailor%3Frefid%3D2000145889%26modid%3DmPjPm7ny4",
      className: "item2"
    }],
    serviceTel: {
      type: 0,
      tel: ""
    },
    isPrivate: !1,
    privateInfo: {},
    popShow: !1,
    isAnimate: !1,
    travelList: [],
    gui: !1
  },
  abInfo: {},
  onLoad: function(a) {
    var t = this,
      c = this.options.changeType,
      r = getApp().globalData.scene;
    r != e.commonVm.guiScene && r != e.commonVm.xwScene && (getApp().globalData.isCareMode = !0), 3 == c && r == e.commonVm.guiScene && this.setData({
      gui: !0
    }), a.shareUrl && wx.navigateTo({
      url: decodeURIComponent(a.shareUrl)
    }), i.getCareMode().then((function(e) {
      console.log(e), t.abInfo = e, o("进入小程序", "^进入^切量方式:".concat({
        1: "主动切量",
        2: "AB实验切量",
        3: "gui"
      } [c] || "", "^主动切量:").concat(["", "大搜", "首页顶部入口", "我的"][a.from || 0], "^版本:").concat(t.abInfo.abResult || "", "^refid:").concat(a.wxrefid || "", "^老年版^"), "公共"), o("项目宫格入口", "^曝光^旅游,火车票,机票,汽车票^版本:".concat(t.abInfo.abResult, "^老年版^"), "曝光")
    })), n.page("page/home/care/index", 2e3), this.getTel(), this.getTravelList()
  },
  onShow: function() {
    var a = this.options.changeType,
      t = getApp().globalData.scene;
    e.commonVm.getConfigData().then((function(i) {
      var n;
      (null == i || null === (n = i.common) || void 0 === n ? void 0 : n.guiSwitch) && t != e.commonVm.guiScene && 3 == a && wx.reLaunch({
        url: "/page/home/index/index"
      })
    })), this.setData({
      gui: t == e.commonVm.guiScene
    })
  },
  toSearch: function() {
    wx.navigateTo({
      url: "/page/common/search/search?tabid=0"
    })
  },
  backHome: function() {
    var e = this;
    n.ev("page/home/care/index", 2e3, "切回标准版二次确认弹屏", "^曝光^版本:".concat(this.abInfo.abResult, "^老年版^"), "微信老年版-弹屏", "曝光"), o("切回标准版", "^点击^版本:".concat(this.abInfo.abResult, "^老年版^")), wx.showModal({
      title: "温馨提示",
      content: "确认回到标准版本吗？",
      cancelText: "点错了",
      confirmText: "确认切回",
      confirmColor: "#40c468",
      success: function(a) {
        a.confirm && (wx.reLaunch({
          url: "/page/home/index/index?from=careMode"
        }), i.setCareMode(0)), n.ev("page/home/care/index", 2e3, "切回标准版二次确认弹屏", "^点击^".concat(a.confirm ? "回到小字版" : "点错了", "^版本:").concat(e.abInfo.abResult, "^老年版^"), "微信老年版-弹屏", "点击")
      }
    })
  },
  goOrder: function() {
    wx.navigateTo({
      url: "/page/home/ordernew/oldAgeEdition/index"
    }), o("订单", "^点击^版本:".concat(this.abInfo.abResult, "^老年版^"))
  },
  clickTap: function(e) {
    console.log(e);
    var a = e.currentTarget.dataset.item;
    wx.navigateTo({
      url: a.url
    }), o("项目宫格入口", "^点击^".concat(a.name, "^版本:").concat(this.abInfo.abResult, "^老年版^"))
  },
  goCustomer: function(e) {
    wx.navigateTo({
      url: "/page/home/webview/webview?src=" + encodeURIComponent("https://livechat.ly.com/techat/page/products?platformId=14&memToken=&jumpType=jump&extendInfo=&")
    }), o(1 == e ? "客服" : "客服浮层", "^点击^版本:".concat(this.abInfo.abResult, "^老年版^在线客服^"))
  },
  goCustomer2: function() {
    var e = this.data.serviceTel.tel;
    e && wx.makePhoneCall({
      phoneNumber: e
    }), o("客服浮层", "^点击^版本:".concat(this.abInfo.abResult, "^老年版^电话客服^"))
  },
  getTel: function() {
    var a = this;
    e.commonVm.ajax4({
      data: {
        method: "eldercstel"
      },
      complete: function(e) {
        var t = e.data,
          i = wx.tcUtil.get(t, "Data.eldercstel", "");
        a.setData({
          serviceTel: {
            type: 1,
            tel: i
          }
        }), o("客服", "^曝光^".concat(i ? "在线客服、电话客服" : "在线客服", "^"), "曝光")
      }
    })
  },
  getInfo: function(e) {
    var a = e.detail || {};
    try {
      a.nickName = a.alias.split("·")[0]
    } catch (e) {}
    this.setData({
      isPrivate: !0,
      privateInfo: a
    });
    try {
      var t = a.isAdded,
        i = a.userId,
        n = a.componentName,
        c = a.id;
      o("私域客服入口", "^曝光^".concat("^样式自定义^是否添加:".concat(t && i ? "是" : "否", "^场景名称:").concat(n, "^组件id:").concat(c), "^"), "曝光")
    } catch (e) {}
  },
  sendInfo: function(e) {
    console.log(e);
    var a = e.detail || {};
    try {
      var t = this.data.privateInfo,
        i = t.isAdded,
        n = t.userId,
        c = t.componentName,
        r = t.id,
        s = "^样式自定义^是否添加:".concat(i && n ? "是" : "否", "^场景名称:").concat(c, "^组件id:").concat(r);
      o("私域客服入口", "^点击^私域入口^".concat(s, "^")), 1 == a.type && a.data && a.data.isSucceed || o("私域浮层", "^曝光^".concat(s, "^"), "曝光")
    } catch (e) {}
  },
  open: function() {
    var e = this;
    o("私域客服入口", "^点击^客服入口^");
    var a = this.data.serviceTel;
    if (a.type && a.tel) return this.setData({
      popShow: !0
    }), setTimeout((function() {
      e.setData({
        isAnimate: !0
      })
    }), 20), void o("客服浮层", "^曝光^客服入口^", "曝光");
    this.goCustomer(1)
  },
  close: function() {
    var e = this;
    this.setData({
      isAnimate: !1
    }), setTimeout((function() {
      e.setData({
        popShow: !1
      })
    }), 300), o("客服浮层", "^点击^关闭^")
  },
  getTravelList: function() {
    var a = this;
    i.getUnionid((function(t, i, n, c) {
      e.commonVm.ajax4({
        data: {
          method: "dujia_eldertravelrecommand"
        },
        success: function(e) {
          var t = e.data;
          if ("0" == t.RspCode) {
            var i = wx.tcUtil.get(t, "Data.dujia_eldertravelrecommand.vacationSelectionList") || [],
              n = wx.tcUtil.get(t, "Data.dujia_eldertravelrecommand.cruiseSelectionList") || [],
              c = i.concat(n);
            a.setData({
              travelList: c
            });
            try {
              var r = "";
              i.forEach((function(e, a) {
                r += e.lineId + ","
              }));
              var s = "";
              n.forEach((function(e, a) {
                s += e.lineId + ","
              })), o("旅游特卖", "^曝光^线路类型:0^线路id:".concat(s, "^线路类型:1^线路id:").concat(r, "^"), "曝光")
            } catch (t) {}
          }
        },
        fail: function(e) {}
      })
    }))
  },
  jumpDetail: function(e) {
    var a = e.currentTarget.dataset.info,
      t = a.wxUrl,
      i = a.lineProperty,
      n = a.lineId;
    wx.homeUtil.navigateTo({
      url: t
    });
    try {
      o("旅游特卖", "^点击^线路类型:".concat(i, "^线路id:").concat(n, "^"), "点击")
    } catch (e) {}
  },
  goMall: function() {
    wx.homeUtil.navigateTo({
      url: "/page/home/webview/webview?isRdUserId=1&needwrap=1&src=https%3A%2F%2Fwx.17u.cn%2Fmileagemall%2Factivity%2FmallVue3%2FvalueCoupons%3FVNK%3D321%26refid%3D2000171321"
    }), o("领福利", "点击", "点击")
  },
  onShareAppMessage: function(e) {}
});