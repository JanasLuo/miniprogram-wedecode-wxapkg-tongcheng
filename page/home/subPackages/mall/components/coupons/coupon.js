var t = require("../../../../../../@babel/runtime/helpers/defineProperty"),
  e = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  a = getApp(),
  i = require("../../util/util.js"),
  s = require("../../util/memberUtil.js");
Component({
  properties: {
    wxrefid: {
      type: String,
      value: ""
    },
    fromType: {
      type: Number,
      value: 1
    }
  },
  data: {
    tabList: [],
    tabActive: 0,
    scrollLeft: 0,
    scrollIntoView: "",
    viewIdx: 0,
    configData: {},
    pageInfo: {
      page: 1,
      size: 30,
      isLoading: !1,
      isEmpty: !1,
      isFinish: !1,
      isError: !1
    },
    tabs: [{
      title: "精选",
      currentType: ""
    }, {
      title: "国内酒店",
      currentType: "国内酒店"
    }, {
      title: "国内机票",
      currentType: "国内机票"
    }, {
      title: "火车票",
      currentType: "火车票"
    }],
    resList: [],
    groupItem: {},
    lastReq: 0,
    rule: "",
    isShowRule: !1,
    resListInit: 1,
    fail: !1,
    isShow: !0
  },
  lifetimes: {
    attached: function() {
      var t = a.globalData || {};
      t.totalNavHeightNew, t.hideNavBar, t.userInfo;
      getCurrentPages(), this.getAbTest();
      var e = this.data.wxrefid || "";
      s.ev("领券福利", "^模块名称：领券福利^".concat(e, "^"), "显示", this.getCategory())
    }
  },
  pageLifetimes: {
    show: function() {},
    hide: function() {},
    resize: function(t) {}
  },
  methods: {
    getCategory: function() {
      return 2 === this.data.fromType ? "下单省钱频道页" : "下单省钱"
    },
    onProjectTab: function(t) {
      var e = this,
        a = t.currentTarget.dataset.index;
      if (0 !== this.data.tabs.length) {
        this.data.tabActive !== a && (this.setData({
          tabActive: a
        }), this.data.fail ? this.setData({
          resList: [],
          resListInit: 0
        }) : this.onTabChange());
        var i = this.createSelectorQuery();
        i.select(".tt-coupons").boundingClientRect(), i.selectAll(".c-title").boundingClientRect(), i.exec((function(t) {
          if (t[0] && t[1] && t[1][a]) {
            var i = t[0].width,
              s = t[1][a].left - t[0].left - (i - t[1][a].width) / 2;
            e.setData({
              scrollLeft: Math.max(0, s),
              scrollIntoView: "cur_".concat(a)
            })
          }
        }))
      }
    },
    getAbTest: function() {
      var t = this;
      i.intPostUnifi({
        servicename: "decorationApi/home/getABTestResult",
        param: {
          expNo: "20260305_xiadanshenqian"
        },
        success: function(e) {
          200 == e.code && "A" != e.data ? (t.getTabConfig(), t.getRule()) : t.setData({
            isShow: !1
          })
        },
        complete: function(t) {},
        fail: function(e) {
          t.getTabConfig(), t.getRule()
        }
      })
    },
    onTabChange: function() {
      this.setData({
        "pageInfo.page": 1
      }), this.getCoupons()
    },
    getRule: function() {
      var t = this;
      s.configAjax({
        url: "qiushiinnerapi/userRule/getById/51",
        method: "get"
      }, 1).then((function(e) {
        var a = e.data || {};
        0 == a.code && t.setData({
          rule: a.data
        })
      }))
    },
    getTabConfig: function() {
      var t = this;
      s.QSCReq({
        url: "/configcenter/tabConfig",
        method: "post",
        data: {
          key: "CouponCenter.Pulldown"
        }
      }, 1).then((function(e) {
        var a = e.data || {};
        0 == a.code && a.data ? (t.setData({
          tabList: a.data.tabList,
          configData: a.data
        }), t.getCoupons()) : t.setData({
          resList: [],
          resListInit: 0,
          fail: !0
        })
      }))
    },
    getCoupons: function() {
      var t = this,
        e = this.data,
        a = e.pageInfo,
        i = (e.resList, e.configData),
        n = (e.tabList, e.tabActive);
      if (!a.isLoading) {
        this.setData({
          "pageInfo.isLoading": !0,
          "pageInfo.isEmpty": !1,
          "pageInfo.isFinish": !1,
          "pageInfo.isError": !1
        }), 1 == a.page && this.setData({
          resListInit: 1,
          resList: []
        });
        var o = Date.now();
        this.data.lastReq = o;
        var r = 0,
          c = [],
          u = 0;
        s.QSCReq({
          url: "/common/list",
          method: "post",
          data: {
            schGuid: i.schGuid,
            groupGuid: i.groupGuid,
            currentType: t.data.tabs[n].currentType,
            pageIndex: a.page,
            pageSize: a.size,
            enableSubscribe: !1
          }
        }, "handPick").then((function(e) {
          var a, i, d;
          if (o == t.data.lastReq) {
            var l = null === (a = e.data) || void 0 === a || null === (i = a.data) || void 0 === i || null === (d = i.groupList) || void 0 === d ? void 0 : d[0];
            if (0 == e.data.code) {
              var g, h = t.data.resList;
              null != l && null !== (g = l.resList) && void 0 !== g && g.length && (h = h.concat(l.resList), u = l.resList.length), +(null == l ? void 0 : l.resTotalPage) > 0 && (r = +l.resTotalPage), h && h.forEach((function(e, a) {
                e.dynamicDto.isSuggestHide || (e.dynamicDto.isReceived || e.dynamicDto.isOtherReceived ? s.ev("领券福利", "^模块名称：领券福利^".concat(t.data.tabs[n].currentType ? "精选" : t.data.tabs[n].currentType, "^").concat(e.staticDto.subtitle, "^去使用^").concat(t.data.wxrefid, "^"), "点击", t.getCategory()) : s.ev("领券福利", "^模块名称：领券福利^".concat(t.data.tabs[n].currentType ? "精选" : t.data.tabs[n].currentType, "^").concat(e.staticDto.subtitle, "^立即领取^").concat(t.data.wxrefid, "^"), "点击", t.getCategory()), c.push(e))
              })), t.setData({
                resList: c,
                resListInit: 0
              }), 0 == c.length && s.ev("领券福利", "^模块名称：领券福利^".concat(t.data.tabs[n].currentType ? "精选" : t.data.tabs[n].currentType, "^暂无可用券^无^").concat(t.data.wxrefid, "^"), "点击", t.getCategory())
            }
          }
        })).catch((function() {
          o == t.data.lastReq && t.setData({
            resList: [],
            resListInit: 0
          })
        })).finally((function() {
          var e;
          o == t.data.lastReq && (t.setData({
            "pageInfo.isLoading": !1
          }), (0 == r || a.page >= r) && (null !== (e = t.data.resList) && void 0 !== e && e.length || t.setData({
            "pageInfo.isEmpty": !0
          }), t.setData({
            "pageInfo.isFinish": !0
          })), u <= 3 && setTimeout((function() {
            return t.checkNextPage()
          }), 1))
        }))
      }
    },
    checkNextPage: function() {
      this.isCanLoadMore() && (this.setData({
        "pageInfo.page": this.data.pageInfo.page + 1
      }), this.getCoupons())
    },
    isCanLoadMore: function() {
      var t = this.data.pageInfo;
      return !t.isLoading && !t.isFinish && !t.isError
    },
    onBtnClick: function(i) {
      var n, o = i.currentTarget.dataset,
        r = o.action,
        c = o.item,
        u = (null === (n = c.dynamicDto) || void 0 === n ? void 0 : n.resType) || 0,
        d = -1,
        l = this;
      if ("toUse" == r)
        if (c.dynamicDto.wxJumpUrl) s.jumpToUrl(c.dynamicDto.wxJumpUrl);
        else {
          switch (+u) {
            case 110:
            case 133:
            case 134:
            case 135:
              d = 3;
              break;
            case 109:
            case 131:
            case 132:
              d = 1;
              break;
            case 108:
            case 116:
            case 129:
              d = 0
          }
          if (d >= 0) return a.globalData.homeOptions = {
            tab: d
          }, void wx.switchTab({
            url: "/page/home/index/index"
          });
          s.jumpToUrl("https://m.17u.cn/activity/sspa/weixinPub/myCard")
        }
      else "onReceive" == r ? s.QSCReq({
        url: "/common/kill",
        method: "post",
        data: {
          schGuid: c.staticDto.schGuid,
          resGuid: c.staticDto.resGuid,
          ignoreResRequiredFields: 0,
          refid: "2000615646"
        }
      }, 1).then((function(a) {
        var i = a.data || {};
        if (0 == i.code && i.data) {
          s.showToast("领取成功");
          var n = l.data.resList,
            o = n.findIndex((function(t) {
              return t.staticDto.resGuid === c.staticDto.resGuid
            }));
          if (-1 !== o) {
            var r = e(e({}, n[o]), {}, {
              dynamicDto: e(e({}, n[o].dynamicDto), {}, {
                isReceived: !0,
                isOtherReceived: !0,
                isQSReceived: !0
              })
            });
            l.setData(t({}, "resList[".concat(o, "]"), r))
          }
        } else s.showToast(i.message || "稍后再试")
      })) : s.showToast("已抢光~")
    },
    checkRule: function() {
      this.setData({
        isShowRule: !0
      })
    },
    closed: function() {
      this.setData({
        isShowRule: !1
      })
    }
  }
});