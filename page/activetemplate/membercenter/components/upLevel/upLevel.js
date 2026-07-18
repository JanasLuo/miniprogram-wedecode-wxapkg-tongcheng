var e = require("../../../../../@babel/runtime/helpers/defineProperty"),
  t = require("../../util/index"),
  a = t.ajax,
  i = t.go,
  s = t.vm,
  n = t.showToast;
Component({
  options: {
    virtualHost: !0,
    pureDataPattern: /^_/
  },
  properties: {
    pageName: {
      type: String,
      value: "会员中心首页"
    }
  },
  data: {
    mileageModule: "",
    remainMileage: "",
    ModuleData: "",
    isAgree: !1,
    isTipsUser: !1,
    mileageRule: "",
    isShowTips: !1,
    isShowSecTips: !1,
    cantChange: !1,
    level: [{
      name: "银卡",
      color: "#4E72AA",
      background: "#E6F2FF"
    }, {
      name: "金卡",
      color: "#B77A0F",
      background: "#FFF5E5"
    }, {
      name: "白金卡",
      color: "#894DD3",
      background: "#F9F1FF"
    }],
    AllFailGift: !1,
    isAgreeGift: !1,
    isTipsUserGift: !1,
    selectGiftIndex: 0,
    tabsGift: null,
    isShowSecTipsGift: !1,
    isShowRealNameTips: !1,
    isGiftPaying: !1,
    buttonTextGift: "立即购卡",
    hasUpdatingGift: !1,
    showScene: 0,
    showMileage: !1,
    isFirst: !0,
    _realNameLink: "/page/common/realname/index",
    _giftOrderLink: "https://wx.17u.cn/mileagemall/activity/GiftCard/orderList",
    imgPrefix: "https://file.40017.cn/img140017cnproduct/touch/pushcode/memberpromax/wechat/uplevel/"
  },
  lifetimes: {
    attached: function() {
      this.getUpLevel()
    }
  },
  pageLifetimes: {
    show: function() {
      this.data.isFirst || this.getUpLevel()
    }
  },
  methods: {
    getUpLevel: function() {
      var e = this;
      a({
        url: "exchangeGrade/exchangeIndex",
        method: "get",
        data: {}
      }).then((function(t) {
        var a = t.data || {};
        if (200 == a.code && a.data) {
          var i = a.data,
            n = i.mileageModule,
            r = i.giftCardModule,
            c = 0;
          if (n && n.length > 0) {
            s.evlevel("里程等级分^页面加载^", "^".concat(e.properties.pageName, "^"), "访问"), c = 2;
            var o = 0;
            n.forEach((function(t, a) {
              s.evlevel("里程兑等级分^升级里程tab^", "^".concat(e.properties.pageName, "^").concat(e.LevelName(t.grade), "^"), "显示"), 0 == t.exchangeState && (o++, t.active = 1 == o)
            })), e.setData({
              mileageModule: n,
              AllFail: !(o > 0)
            })
          }
          if (r && r.length > 0) {
            s.evlevelGift("礼品卡等级分^页面加载^", "^".concat(e.properties.pageName, "^"), "访问"), c = c > 0 ? 3 : 1;
            var l = 0,
              h = 0,
              f = !1,
              g = "立即购卡";
            if (r.forEach((function(t, a) {
                0 == t.exchangeState ? 1 == ++l ? (t.active = !0, h = a) : t.active = !1 : t.nativeDisable = !0, 3 == t.exchangeState && (f = !0), 2 == t.grade && (t.nativeName = "银卡", t.nativeIcon = "https://pic5.40017.cn/i/ori/1tAVSqeeUAU.png"), 3 == t.grade && (t.nativeName = "金卡", t.nativeIcon = "https://pic5.40017.cn/i/ori/1tAVUYqtUuA.png"), 4 == t.grade && (t.nativeName = "白金卡", t.nativeIcon = "https://pic5.40017.cn/i/ori/1tAVX49aMCc.png"), s.evlevelGift("礼品卡等级分^升级至tab^", "^".concat(e.properties.pageName, "^升级等级：").concat(t.nativeName, "^"), "显示")
              })), l > 0) {
              var d = r[e.data.selectGiftIndex];
              e.data.isFirst || e.data.selectGiftIndex == h || d.nativeDisable || (r[h].active = !1, r[e.data.selectGiftIndex].active = !0, h = e.data.selectGiftIndex)
            } else g = 3 == r[h = r.length - 1].exchangeState ? "等级分更新中" : "查看礼品卡";
            f && l > 0 ? (f = !0, g = "明日再来") : f = !1, 1 == a.data.hasPendingOrder && (g = "立即购卡"), e.setData({
              selectGiftIndex: h,
              hasUpdatingGift: f,
              buttonTextGift: g,
              tabsGift: r,
              AllFailGift: !(l > 0)
            })
          }
          e.setData({
            isFirst: !1,
            showScene: c,
            ModuleData: a.data
          })
        }
      }))
    },
    agreeExchange: function(e) {
      var t = this,
        i = this,
        r = this.data.mileageModule.filter((function(e) {
          return 1 == e.active
        }));
      this.data.AllFail ? n("暂无可兑换等级~") : r && 0 == r.length || (s.evlevel("里程兑等级分^升级里程tab^", "^".concat(this.properties.pageName, "^").concat(this.LevelName(r[0].grade), "^").concat(r[0].milage, "^").concat(r[0].score, "^").concat(this.ExchangeState(r[0].exchangeState), "^"), "点击"), this.isAgree ? (this.setData({
        isShowSecTips: !1
      }), a({
        url: "exchangeGrade/exchangeWithMileage",
        method: "post",
        data: {
          targetGrade: r[0].grade,
          pageName: this.properties.pageName
        }
      }).then((function(e) {
        var a = e.data || {};
        200 == a.code && a.data ? (n("兑换成功！"), i.getUpLevel(), t.triggerEvent("refreshEvent", {
          upevel: !0
        }), s.evlevel("里程兑等级分^兑换弹框^", "^".concat(t.properties.pageName, "^兑换成功^"), "显示")) : (wx.showModal({
          title: "兑换失败",
          content: a.msg || "",
          complete: function(e) {
            e.cancel, e.confirm
          }
        }), s.evlevel("里程兑等级分^兑换弹框^", "^".concat(t.properties.pageName, "^兑换失败^"), "显示"), i.getUpLevel())
      }))) : (n("请先同意相关协议！"), wx.vibrateLong(), this.setData({
        isTipsUser: !0
      }), setTimeout((function() {
        t.setData({
          isTipsUser: !1
        })
      }), 500)))
    },
    chooseChange: function(t) {
      var a = t.currentTarget.dataset,
        i = a.index,
        n = a.item,
        r = a.array,
        c = "mileageModule[" + i + "].active",
        o = r.filter((function(e) {
          return 1 == e.active
        }));
      o && 0 == o.length || (s.evlevel("里程兑等级分^升级里程tab^", "^".concat(this.properties.pageName, "^").concat(this.LevelName(o[0].grade), "^").concat(o[0].milage, "^").concat(o[0].score, "^"), "点击"), 0 == n.exchangeState && (r.forEach((function(e, t) {
        e.active = !1
      })), this.setData(e({
        mileageModule: r
      }, c, !0))))
    },
    agreeRule: function() {
      this.isAgree = !this.isAgree, this.setData({
        isAgree: this.isAgree
      })
    },
    jumpRule: function(e) {
      var t = e.currentTarget.dataset.item,
        a = t.mileageModule.filter((function(e) {
          return 1 == e.active
        }));
      i(t.mileageAgreementUrl), s.evlevel("里程兑等级分^里程明细入口^", "^".concat(this.properties.pageName, "^").concat(this.LevelName(a[0].grade), "^"), "点击")
    },
    checkMileage: function(e) {
      var t = e.currentTarget.dataset.item;
      i(t.mileageDetailUrl), s.evlevel("里程兑等级分^里程明细入口^", "^".concat(this.properties.pageName, "^"), "点击")
    },
    secConfirm: function(e) {
      var t = this,
        a = this.data.mileageModule.filter((function(e) {
          return 1 == e.active
        }));
      this.data.AllFail ? this.setData({
        cantChange: !0
      }) : 0 != a.length ? this.isAgree ? this.setData({
        isShowSecTips: !0
      }) : (n("请先同意相关协议！"), wx.vibrateLong(), this.setData({
        isTipsUser: !0
      }), setTimeout((function() {
        t.setData({
          isTipsUser: !1
        })
      }), 500)) : n("请选择兑换等级！")
    },
    EarnMileage: function() {
      i("/page/AC/sign/msindex/msindex?wxrefid=1057610114"), this.setData({
        cantChange: !1
      })
    },
    checkMileageRule: function(e) {
      e.currentTarget.dataset.item && (this.setData({
        isShowTips: !0
      }), s.evlevelGift("等级直升通道^规则介绍^", "^".concat(this.properties.pageName, "^"), "点击"))
    },
    closed: function() {
      if (this.data.isShowSecTipsGift) {
        var e = this.data.tabsGift[this.data.selectGiftIndex];
        s.evlevelGift("礼品卡等级分^支付弹框^", "^".concat(this.properties.pageName, "^升级等级：").concat(e.nativeName, "^按钮点击：取消支付"), "点击")
      }
      this.setData({
        isShowTips: !1,
        isShowSecTips: !1,
        cantChange: !1,
        isShowSecTipsGift: !1,
        isShowRealNameTips: !1
      })
    },
    LevelName: function(e) {
      switch (+e) {
        case 1:
        default:
          return "普卡";
        case 2:
          return "银卡";
        case 3:
          return "金卡";
        case 4:
          return "白金卡"
      }
    },
    ExchangeState: function(e) {
      switch (+e) {
        case 0:
          return "可兑换";
        case 1:
          return "里程不足";
        case 2:
          return "已升级";
        case 3:
          return "等级分更新中";
        default:
          return "不可兑"
      }
    },
    showMileageModule: function() {
      this.setData({
        showMileage: !this.data.showMileage
      })
    },
    checkOrderList: function() {
      s.evlevelGift("礼品卡等级分^查看订单入口^", "^".concat(this.properties.pageName, "^"), "点击"), i(this.data._giftOrderLink)
    },
    tabGiftGrade: function(e) {
      var t = e.currentTarget.dataset.item,
        a = e.currentTarget.dataset.index;
      if (a != this.data.selectGiftIndex && !t.nativeDisable) {
        s.evlevelGift("礼品卡等级分^升级至tab^", "^".concat(this.properties.pageName, "^升级等级：").concat(t.nativeName, "^"), "点击");
        var i = this.data.tabsGift;
        i[a].active = !0, i[this.data.selectGiftIndex].active = !1, this.setData({
          tabsGift: i,
          selectGiftIndex: a
        })
      }
    },
    agreeRuleGift: function() {
      this.isAgreeGift = !this.isAgreeGift, this.setData({
        isAgreeGift: this.isAgreeGift
      })
    },
    jumpRuleGift: function() {
      var e = this.data.tabsGift[this.data.selectGiftIndex];
      s.evlevelGift("礼品卡等级分^升级至tab^", "^".concat(this.properties.pageName, "^升级等级：").concat(e.nativeName, "^"), "点击"), i(this.data.ModuleData.giftCardAgreementUrl)
    },
    secConfirmGift: function() {
      var e = this,
        t = this.data.ModuleData,
        a = this.data.tabsGift[this.data.selectGiftIndex];
      return this.secConfirmGiftTrack(), 1 == t.hasPendingOrder ? (this.secConfirmGiftTrack("您有未付卡"), void i(this.data._giftOrderLink)) : this.data.hasUpdatingGift ? (n("今日已升级，明日再来"), void this.secConfirmGiftTrack("明日再来")) : this.data.AllFailGift ? (this.secConfirmGiftTrack(3 == a.exchangeState ? "等级分更新中" : "查看礼品卡"), void i(this.data._giftOrderLink)) : 0 != a.exchangeState ? (this.secConfirmGiftTrack("不可购卡"), void n("当前等级不可兑换")) : this.isAgreeGift ? (this.secConfirmGiftTrack("立即购卡"), s.evlevelGift("礼品卡等级分^支付弹框^", "^".concat(this.properties.pageName, "^升级等级：").concat(a.nativeName, "^"), "显示"), void this.setData({
        isShowSecTipsGift: !0
      })) : (n("请先同意相关协议！"), wx.vibrateLong(), this.setData({
        isTipsUserGift: !0
      }), void setTimeout((function() {
        e.setData({
          isTipsUserGift: !1
        })
      }), 500))
    },
    secConfirmGiftTrack: function(e) {
      var t = this.data.tabsGift[this.data.selectGiftIndex];
      s.evlevelGift("礼品卡等级分^立即购卡按钮^", "^".concat(this.properties.pageName, "^").concat(t.nativeName, "^等级分差额：").concat(t.score, "^可购礼品卡：").concat(t.amount, "^购买状态：").concat(e || "", "^"), "点击")
    },
    PayGift: function() {
      var e = this;
      if (!this.data.isGiftPaying) {
        var t = this.data.tabsGift[this.data.selectGiftIndex];
        s.evlevelGift("礼品卡等级分^支付弹框^", "^".concat(this.properties.pageName, "^升级等级：").concat(t.nativeName, "^按钮点击：确认支付"), "点击"), this.setData({
          isShowSecTipsGift: !1,
          isGiftPaying: !0
        }), a({
          url: "exchangeGrade/exchangeWithGiftCard",
          method: "post",
          data: {
            targetGrade: t.grade,
            pageName: this.properties.pageName
          }
        }).then((function(t) {
          e.setData({
            isGiftPaying: !1
          });
          var a = t.data || {};
          if (200 == a.code && a.data) {
            var s = a.data,
              r = s.code;
            return 1 == r ? void e.setData({
              isShowRealNameTips: !0
            }) : 0 == r && s.payUrl ? void i(s.payUrl) : void n("下单异常，请稍后再试~")
          }
          n(a.msg || "下单异常，请稍后再试~")
        })).catch((function(t) {
          e.setData({
            isGiftPaying: !1
          })
        }))
      }
    },
    GoRealName: function() {
      i(this.data._realNameLink), this.setData({
        isShowRealNameTips: !1
      })
    }
  }
});