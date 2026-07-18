var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  a = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  i = require("../../../../../util/userInfo"),
  o = e(require("../../../../../util/uaccont")),
  r = require("../../util/index"),
  s = r.ajax,
  d = r.QSAjax,
  c = r.go,
  l = r.vm,
  u = r.queryString,
  h = r.showToast,
  f = new o.default;
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    wxrefid: {
      type: String,
      value: ""
    },
    refid: {
      type: String,
      value: ""
    },
    bind: {
      type: String,
      value: ""
    },
    inviteFlag: {
      type: String,
      value: ""
    },
    fromFlag: {
      type: String,
      value: ""
    },
    tabIndex: {
      type: String,
      value: ""
    }
  },
  data: {
    curGrade: l.storage.curGrade || 1,
    mInfo: l.storage.mInfo || {},
    operatingPosition: l.storage.operatingPosition || [],
    JointInterest: l.storage.JointInterest || [],
    centerbanner: l.storage.centerbanner || [],
    Welfares: l.storage.Welfares || [{}, {}, {}, {}],
    totalNavHeightNew: getApp().globalData.totalNavHeightNew,
    recordCount: 0,
    questionHasDot: !1,
    showQuestion: !1,
    isStyleV2: !1,
    isShowEliteIndex: -1,
    HeaderBarTitle: "",
    showUpLevel: !1,
    needGuideIdList: [{
      id: "#header >>> .t-item-3",
      status: -1,
      title: "新增我的卡包",
      subTitle: "权益卡、企业卡收入卡包啦，快去收集我的权益卡吧~",
      padding: [5, 0]
    }, {
      id: ".featureBenefits",
      status: -1,
      title: "新增精选权益",
      subTitle: "推荐会员权益，精选贴心服务!",
      padding: [5, 20]
    }],
    resourceInfoUrl: null,
    showDialog: !1,
    dialog: null,
    domQueryFun: null,
    _navbarTitle: "会员中心",
    _event: new wx.tcUtil.Event,
    _first: 0,
    _jsData: {
      questionGuidId: "",
      hasEnterQuestion: !1,
      allUrlObj: null,
      bindTcMember: !0,
      checkBind: !1,
      isLoading: !1
    },
    allUrlObj: null
  },
  observers: {
    curGrade: function(e, t) {
      e && this.triggerEvent("gradeChange", {
        grade: e
      }, {
        bubbles: !0,
        composed: !0
      })
    },
    tabIndex: function(e, t) {
      1 == e && (this.onShow(), this.onReady())
    }
  },
  pageLifetimes: {
    show: function() {
      this.onShow(), l.wxrefid = this.data.wxrefid || this.data.refid || "", console.log("member-show refid", l.wxrefid)
    },
    hide: function() {
      console.log("member-hide"), this.onHide()
    }
  },
  lifetimes: {
    attached: function() {
      this.onLoad(), console.log("member-attached refid", l.wxrefid)
    },
    ready: function() {
      console.log("member-ready"), this.onReady()
    },
    detached: function() {
      console.log("member-detached"), this.onHide()
    }
  },
  methods: {
    onLoad: function() {
      var e = this,
        t = {};
      if ("2" == this.data.fromFlag ? (t.isStyleV2 = !0, this.data._navbarTitle = "福利中心") : t.isStyleV2 = !1, t.HeaderBarTitle = " ", t.domQueryFun = this.createSelectorQuery, l.wxrefid = this.data.wxrefid || this.data.refid || "", this.data.inviteFlag) wx.tcfw.setStorageSync("member_show", this.data.inviteFlag), this.initSplitMember(this.data.inviteFlag, t);
      else if (wx.tcfw.getStorageSync("member_show")) {
        var a = wx.tcfw.getStorageSync("member_show");
        this.initSplitMember(a, t)
      } else(0, i.getMemberGrade)().then((function(a) {
        var n;
        n = 1 == a.vvipState || 1 == e.data.inviteFlag ? 1 : 2 == e.data.inviteFlag ? 2 : 0 == a.vvipState ? 1 : 2, e.initSplitMember(n, t)
      })).catch((function() {
        e.initSplitMember(2, t)
      }))
    },
    initSplitMember: function(e, t) {
      1 == e ? (t.isShowEliteIndex = 2, t.HeaderBarTitle = " ", l.pageName(1)) : 2 == e && (t.isShowEliteIndex = 1, t.HeaderBarTitle = this.data._navbarTitle), 1 == t.isShowEliteIndex && 1 == this.data.bind && (this.data._jsData.checkBind = !0, this.bindPhone()), this.setData(t), 2 != t.isShowEliteIndex && this.init()
    },
    changeMemberGrade: function() {
      var e = this;
      try {
        (0, i.getMemberGrade)().then((function(t) {
          t.grade != e.data.mInfo.grade && (0, i.getMemberGrade)(!0)
        }))
      } catch (e) {}
    },
    bindPhone: function(e) {
      var t = this;
      f.isBind().then((function(a) {
        if (a.IsBind) {
          if (console.log("已绑定"), e) return void(t.data._jsData.bindTcMember || l.ev("页面加载^引导绑定同程账号", "互通状态：绑定成功", "点击"));
          l.ev("页面加载^引导绑定同程账号", "互通状态：已绑定", "点击")
        } else {
          if (console.log("未绑定"), e) return;
          t.data._jsData.bindTcMember = !1, f.gotoBind({
            successAction: "navigateBack",
            link: ""
          }), l.ev("页面加载^引导绑定同程账号", "互通状态：未绑定", "点击")
        }
      })).catch((function(e) {}))
    },
    init: function() {
      var e = this;
      return n(a().mark((function t() {
        var n;
        return a().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              e.getAllUrl(), e.getMemberInfo(!0), e.getEquityOperation(), l.pageName();
              try {
                n = e.data.mInfo.businessCarriers[e.data.curGrade - 1], l.evVal = "^当前业务载体：".concat(n.businessCarrierCode, "_").concat(n.name, "^等级会员当前等级：").concat(e.data.mInfo.gradeName, "^会员当前星级：").concat(e.data.mInfo.star || "无", "星^等级分：").concat(e.data.mInfo.gradeScore, "^")
              } catch (e) {}
              e.getMixMemberInfo(), e.getLimitedPopInfo();
            case 3:
            case "end":
              return t.stop()
          }
        }), t)
      })))()
    },
    onShow: function() {
      var e = this;
      2 != this.data.isShowEliteIndex && (this.data._first++ > 0 && (this.data._jsData.checkBind && (this.bindPhone(!0), this.data._jsData.bindTcMember || setTimeout((function() {
        e.getMemberInfo()
      }), 500)), this.getMemberInfo(), this.getEquityOperation(), this.data._jsData.hasEnterQuestion && (this.data._jsData.hasEnterQuestion = !1, this.getQuestionPoint())), this.getRecordCount())
    },
    onReady: function() {},
    onHide: function() {
      wx.onAppHide && wx.onAppHide((function() {
        wx.tcfw.removeStorageSync("member_show")
      }))
    },
    getAllUrl: function() {
      var e = this;
      s({
        url: "config/batch",
        method: "get",
        data: {
          configUuid: "bckd5479e5d4b50448a8d5f95c44637c80e"
        }
      }).then((function(t) {
        var a = wx.tcUtil.get(t, "data.data[0]", null);
        e.data._jsData.allUrlObj = a || {};
        var n = e.data._jsData.allUrlObj.questionUrlWx;
        if (n) {
          var i = decodeURIComponent(u(n, "url"));
          i && (e.data._jsData.questionGuidId = u(i, "guid"), e.getQuestionPoint(), l.ev("问卷调查入口", "", "显示"))
        }
        e.setData({
          resourceInfoUrl: e.data._jsData.allUrlObj.resourceInfoUrl,
          allUrlObj: e.data._jsData.allUrlObj
        })
      })).catch((function(e) {}))
    },
    getMemberInfo: function(e) {
      var t = this;
      s({
        url: "member/info",
        method: "get"
      }).then((function(a) {
        var n = a.data || {};
        if (200 == n.code) {
          var i = {
              mInfo: n = n.data || {},
              showUpLevel: t.data.JointInterest.length && 1 != n.levelRisk && 1 != n.eliteRisk
            },
            o = !1;
          e ? i.curGrade = n.grade : n.grade != t.data.mInfo.grade && (i.curGrade = n.grade, o = !0), t.setData(i);
          var r = [];
          n.businessCarriers.forEach((function(e, a) {
            r.push(t.getCategoryWelfares(e.businessCarrierCode, a))
          })), Promise.all(r).then((function(a) {
            var n = {
              mInfo: t.data.mInfo,
              Welfares: t.data.Welfares
            };
            (e || o) && (n.curGrade = t.data.curGrade), l.setStorage(n), t.setInitialRenderingCache(l.storage)
          })).finally((function() {
            var e = t.data.Welfares[t.data.curGrade - 1],
              a = !1;
            e && (e.curatedWelfares && e.curatedWelfares.length > 0 || e.welfareMultipleInfo) && (a = !0, l.ev("页面加载^精选权益", "", "显示")), t.setData({
              "needGuideIdList[1].status": a ? 1 : 0
            })
          })), t.data._event.trigger();
          try {
            var s = n.businessCarriers[n.grade - 1];
            l.evVal = "^当前业务载体：".concat(s.businessCarrierCode, "_").concat(s.name, "^等级会员当前等级：").concat(n.gradeName, "^会员当前星级：").concat(t.data.mInfo.star || "无", "星^等级分：").concat(n.gradeScore, "^")
          } catch (e) {}
        }
        l.ev("页面加载", "", "访问"), l.ev("会员等级", "", "显示"), l.ev("里程余额", "", "显示"), t.getAuthInfo(), t.changeMemberGrade()
      })).catch((function(e) {
        l.ev("页面加载", "", "访问"), l.ev("会员等级", "", "显示")
      }))
    },
    getCategoryWelfares: function(e, a) {
      var n = this;
      return new Promise((function(i, o) {
        s({
          url: "welfare/getCategoryWelfares",
          method: "post",
          data: {
            businessCarrierCode: e
          }
        }).then((function(e) {
          if (e.data && 200 == e.data.code) {
            var o = e.data.data || {},
              r = o.curatedWelfares || [];
            r.length && o.welfares.forEach((function(e) {
              var a, n = t(r);
              try {
                for (n.s(); !(a = n.n()).done;) {
                  if (a.value.uuid == e.uuid) {
                    e.nativeIsCurated = 1;
                    break
                  }
                }
              } catch (e) {
                n.e(e)
              } finally {
                n.f()
              }
            }));
            var s = o.welfares.filter((function(e) {
              return 1 != e.nativeIsCurated
            }));
            o.welfares = s, o.welfares.length > 10 && (o.welfares.length = 10), n.data.Welfares[a] = o;
            var d = n.data.Welfares;
            d.length > n.data.mInfo.businessCarriers.length && (d = d.slice(0, n.data.mInfo.businessCarriers.length)), n.setData({
              Welfares: d
            })
          }
          i && i(e)
        })).catch((function(e) {
          i && i()
        }))
      }))
    },
    getEquityOperation: function() {
      var e = this;
      d({
        url: "page/config",
        method: "post",
        data: {
          pageId: "4f0d2278ed944f16a06f75bfcef99a65",
          platform: 2,
          isSDKRequest: !1
        }
      }).then((function(t) {
        console.log("getEquityOperation->", t);
        var a = wx.tcUtil.get(t, "data.data.moduleList", []),
          n = [],
          i = [],
          o = [],
          r = [];
        a.forEach((function(e, t) {
          "operatingPosition" == e.ide ? n = e.list || [] : "JointInterest" == e.ide ? i = e.list || [] : "centerbanner" == e.ide ? o = e.list || [] : "lianming" == e.ide && (r = e.list || [])
        })), n.sort((function(e, t) {
          return e.name - t.name
        })), i.length > 2 && (i.length = 2);
        var s = {
          operatingPosition: n,
          JointInterest: i,
          centerbanner: o,
          lianming: r,
          showUpLevel: i.length && 1 != e.data.mInfo.levelRisk && 1 != e.data.mInfo.eliteRisk
        };
        e.setData(s), l.setStorage(s), e.setInitialRenderingCache(l.storage);
        var d = e.createIntersectionObserver();
        d.relativeToViewport({
          bottom: -100
        }).observe(".banner", (function(e) {
          d.disconnect(), l.ev("腰部banner运营位", "", "显示")
        }));
        var c = e.createIntersectionObserver();
        c.relativeToViewport({
          bottom: -100
        }).observe(".operation", (function(e) {
          c.disconnect(), l.ev("腰部活动入口", "", "显示")
        })), e.data._event.listen((function() {
          try {
            l.ev("等级推荐活动运营位", "卡片对应的会员等级：".concat(e.data.mInfo.businessCarriers[e.data.curGrade - 1].name, "^会员等级推荐活动：").concat(e.data.operatingPosition[e.data.curGrade - 1].title), "显示")
          } catch (e) {}
        }))
      })).catch((function(e) {
        console.log(e)
      }))
    },
    getRecordCount: function() {
      var e = this;
      s({
        url: "welfare/getRecordCount",
        method: "get"
      }).then((function(t) {
        var a = t.data || {};
        200 == a.code && e.data.recordCount != a.data && e.setData({
          recordCount: a.data
        })
      })).catch((function(e) {}))
    },
    getQuestionPoint: function() {
      var e = this;
      d({
        url: "qa/getexamination",
        method: "post",
        data: {
          qaGuid: this.data._jsData.questionGuidId,
          platform: 2
        }
      }).then((function(t) {
        var a = wx.tcUtil.get(t, "data.code", 0),
          n = wx.tcUtil.get(t, "data.data", {}),
          i = !1;
        0 == a && 0 == n.isFinish && (i = !0), e.setData({
          questionHasDot: i,
          showQuestion: !0
        })
      })).catch((function(t) {
        e.setData({
          showQuestion: !0
        })
      }))
    },
    goOperation: function(e) {
      var t = e.currentTarget.dataset.item;
      c(t.jumpUrl, t.appId);
      var a = e.currentTarget.dataset.from || "";
      if ("等级推荐活动运营位" == a) l.ev(a, "卡片对应的会员等级：".concat(t.name, "^会员等级推荐活动：").concat(t.title));
      else {
        var n = e.currentTarget.dataset.index || 0;
        l.ev(a, "活动主标题：".concat(t.name, "^位置：").concat(n + 1))
      }
    },
    goQuestion: function() {
      this.data._jsData.hasEnterQuestion = !0, c(this.data._jsData.allUrlObj.questionUrlWx), l.ev("问卷调查入口", "", "")
    },
    goTop: function() {
      wx.pageScrollTo({
        scrollTop: 0
      }), l.ev("置顶功能", "", "")
    },
    onReachBottom: function(e) {
      this.setData({
        pullUp: !this.data.pullUp
      })
    },
    onPageScroll: function(e) {
      var t = e.scrollTop;
      t > 100 && !this.data.showNav ? this.setData({
        showNav: !0
      }) : t < 100 && this.data.showNav && this.setData({
        showNav: !1
      }), t > 1200 && !this.data.showGoTop ? this.setData({
        showGoTop: !0
      }) : t < 1200 && this.data.showGoTop && this.setData({
        showGoTop: !1
      })
    },
    onPullDownRefresh: function() {},
    refreshTask: function(e) {
      var t = e.detail.isShowList;
      this.setData({
        isShowList: t
      }), console.log("refreshTask->", t)
    },
    onShareAppMessage: function(e) {
      if (console.log("onShareAppMessage->", e), 2 != this.data.isShowEliteIndex) return {
        title: "会员中心",
        path: "page/activetemplate/membercenter/home/index",
        imageUrl: "https://file.40017.cn/touchweixinqq/wxapp/img/member/share-v".concat(this.data.mInfo.grade, ".png?2")
      };
      var t = this.selectComponent("#eliteCrileIndex");
      return t ? t.onShareAppMessage(e) : void 0
    },
    getMixMemberInfo: function() {
      var e = this,
        t = !1;
      s({
        url: "member/mix/info",
        method: "get"
      }).then((function(a) {
        var n = a.data || {};
        200 == n.code && ((n = n.data || "") && (n.cardPackageLinkUrl && (t = !0), e.setData({
          mixMember: n
        })))
      })).finally((function() {
        e.setData({
          "needGuideIdList[0].status": t ? 1 : 0
        })
      }))
    },
    changeQuestionIndex: function(e) {
      console.log(e), this.setData({
        qIndex: e.detail
      })
    },
    refresh: function(e) {
      (!e || e.detail.activated || e.detail.upevel) && this.getMemberInfo(!0)
    },
    getAuthInfo: function() {
      var e = this;
      s({
        url: "starvip/getAuthInfo",
        method: "get"
      }).then((function(t) {
        var a = t.data || {};
        e.setData({
          popContent: a.data
        }), a.data.starLandPageIcon && l.ev("会员等级^邀请函入口", "", "显示"), a.data.popPic && l.ev("会员等级^邀请函弹窗", "", "显示")
      })).catch((function(e) {}))
    },
    getLimitedPopInfo: function() {
      var e = this;
      s({
        url: "member/limitedtimecard/getpopinfo",
        method: "get"
      }).then((function(t) {
        var a = t.data || {};
        200 == a.code && a.data && a.data.popUp && (l.ev("限时升正式确认弹窗", "", "显示"), e.setData({
          dialog: {
            title: "升级提醒",
            content: '<p style="font-size: 14px;color: #666666;">恭喜您达到<span style="font-weight: 600;color: #000000;">正式'.concat(a.data.currMemberLevel || "", "</span>等级！</p>"),
            confirmText: "开心收下",
            cancelText: "暂不领取"
          },
          showDialog: !0
        }))
      }))
    },
    getLimitedConfirmPop: function() {
      if (!this.data._jsData.isLoading) {
        this.data._jsData.isLoading = !0;
        var e = this;
        s({
          url: "member/limitedtimecard/confirmPop",
          method: "post",
          data: {
            type: 2
          }
        }).then((function(t) {
          var a = t.data || {};
          200 != a.code || !a.data || a.data.errMessage ? h(a.data && a.data.errMessage ? a.data.errMessage : a.msg || "升级失败，请稍后试试") : setTimeout((function() {
            e.getMemberInfo(!0), e.getLimitedPopInfo()
          }), 500)
        })).catch((function(e) {
          h("升级失败，请稍后试试")
        })).finally((function(t) {
          e.data._jsData.isLoading = !1, e.setData({
            showDialog: !1
          })
        }))
      }
    },
    dialogMask: function() {
      console.log("dialogMask"), l.ev("限时升正式确认弹窗", "按钮状态：蒙层关闭", "点击"), this.setData({
        showDialog: !1
      })
    },
    dialogCancel: function() {
      console.log("dialogCancel"), l.ev("限时升正式确认弹窗", "按钮状态：暂不领取", "点击"), this.setData({
        showDialog: !1
      })
    },
    dialogConfirm: function() {
      console.log("dialogConfirm"), l.ev("限时升正式确认弹窗", "按钮状态：开心收下", "点击"), this.getLimitedConfirmPop(), this.setData({
        showDialog: !1
      })
    },
    indexChange: function(e) {
      var t = e.detail.index;
      this.setData({
        curGrade: t + 1
      });
      var a = t + 1;
      try {
        l.ev("等级推荐活动运营位", "卡片对应的会员等级：".concat(this.data.mInfo.businessCarriers[a - 1].name, "^会员等级推荐活动：").concat(this.data.operatingPosition[a - 1].title), "显示")
      } catch (e) {}
    }
  }
});