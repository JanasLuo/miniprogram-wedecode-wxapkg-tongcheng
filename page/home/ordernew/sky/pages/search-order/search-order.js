var t = require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),
  a = require("../../../commonLibs/utils/utils"),
  n = t(require("../../../commonLibs/utils/track")),
  i = t(require("../../../commonLibs/model/order")),
  s = require("../../../indents/search/searchConfig"),
  o = require("../../../commonLibs/utils/searchKey"),
  c = new i.default,
  u = "wx.order.search.historylist",
  h = "newSearch";
Page({
  data: {
    queryString: "",
    productIds: [],
    showDown: !1,
    hisrotyWrapperHeight: "128rpx",
    showSearchOrder: !1,
    pageSetting: {},
    hisArr: [],
    filterToggle: !1,
    filterParams: {
      startDate: 0,
      endDate: 0,
      projects: []
    },
    closeFilter: 0,
    focus: !1,
    pathSourceType: "",
    useFilter: !1,
    appSwitch: {
      aiChatRobotSwitch: !0,
      diySwitch: !0,
      thirdOrderSwitch: !0
    }
  },
  onLoad: function(t) {
    var e = t.pathSourceType;
    this.setData({
      pathSourceType: e,
      focus: !0
    }), this.getPageSetting(), this.loadSearchHis(), this.fetchAppSwitch(), (0, n.default)("订单搜索页曝光^render:".concat(this.renderer), h), (0, n.default)("^进入订单搜索页^", h, {
      action: "搜索"
    })
  },
  onShow: function() {
    this.handleShowDown()
  },
  onHide: function() {
    (0, n.default)("离开订单搜索页", h)
  },
  fetchAppSwitch: function() {
    var t = this;
    return new Promise((function(e, r) {
      wx.tcUtil.privacySettingSwitch({
        callback: function(r) {
          t.setData({
            appSwitch: r
          }), e(r)
        }
      })
    }))
  },
  onSclear: function(t) {
    var e = this;
    this.setData({
      queryString: ""
    }, (function() {
      e.setData({
        focus: !0
      })
    }))
  },
  loadSearchHis: function() {
    try {
      var t = wx.getStorageSync(u);
      if (t) {
        var e = JSON.parse(t);
        this.setData({
          hisArr: e
        })
      }
    } catch (t) {
      (0, n.default)("^获取历史搜索缓存失败^".concat(JSON.stringify(t)), h)
    }
  },
  onOpenFilter: function() {
    this.setData({
      filterToggle: !0
    }), (0, n.default)("打开订单筛选", h)
  },
  closeFilter: function() {
    this.setData({
      filterToggle: !1
    })
  },
  handleConfirm: function(t) {
    var e = this,
      r = t.detail;
    console.log("serch js handleConfirm", r), this.setData({
      filterParams: r
    }, (function() {
      if (r.startDate || r.endDate || r.projects.length > 0) {
        if (e.data.showSearchOrder) {
          var t = e.selectComponent("#OrderList");
          t && e.data.showSearchOrder && t.search()
        } else e.setData({
          showSearchOrder: !0
        });
        e.closeFilter()
      }
    })), (0, n.default)("确认订单筛选", h)
  },
  handleUseFilter: function(t) {
    var e = t.detail;
    this.setData({
      useFilter: e
    })
  },
  onHistory: function(t) {
    var e = this,
      r = t.currentTarget.dataset.item;
    this.setData({
      focus: !1
    }), setTimeout((function() {
      e.setData({
        queryString: r
      }), e.onSearch(r, !0)
    }), 200), (0, n.default)("点击历史记录搜索".concat(r), h)
  },
  onSearch: function(t) {
    var e = this,
      r = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
      a = r ? t : this.data.queryString;
    if ((0, n.default)("点击搜索".concat(a), h), !a) return wx.showToast({
      title: "请输入关键字",
      icon: "none",
      duration: 1e3
    }), void this.setData({
      focus: !0
    });
    (0, o.searchKeyFromAPI)(a, this.data.pageSetting) || this.checkQuickPort(a) ? this.storeWord(a) : this.setData({
      showSearchOrder: !0
    }, (function() {
      e.storeWord(a)
    }))
  },
  checkQuickPort: function(t) {
    var e = s.quickNames.indexOf(t);
    if (-1 == e) return !1;
    var r = e < s.quickProIndex ? "/page/home/ordernew/sky/pages/my-order/my-order?status=".concat(s.quickIds[e]) : "/page/home/ordernew/sky/pages/project-order/project-order?productId=".concat(s.quickIds[e], "&productName=").concat(t);
    return (0, a.openUrl)(r), !0
  },
  handleFocus: function() {
    this.setData({
      showSearchOrder: !1
    })
  },
  handleInput: function(t) {
    var e = t.detail.value,
      r = /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi;
    r.test(e) && (e = e.replace(r, "")), e = e.replace(/ /g, ""), this.setData({
      queryString: e
    })
  },
  handleShowDown: function() {
    var t = this;
    return r(e().mark((function r() {
      var n, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, a.getBoundingRect)("#historyWrapper", t);
          case 2:
            return n = e.sent, e.next = 5, (0, a.getBoundingRect)("#historyContainer", t);
          case 5:
            i = e.sent, n && i && n.height + 10 < i.height && t.setData({
              showDown: !0
            });
          case 7:
          case "end":
            return e.stop()
        }
      }), r)
    })))()
  },
  unfoldHistory: function() {
    var t = this;
    return r(e().mark((function r() {
      var n;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, a.getBoundingRect)("#historyContainer", t);
          case 2:
            n = e.sent, t.setData({
              hisrotyWrapperHeight: "".concat(n.height, "px"),
              showDown: !1
            });
          case 4:
          case "end":
            return e.stop()
        }
      }), r)
    })))()
  },
  storeWord: function(t) {
    var e = this,
      r = this.data.hisArr;
    if (-1 == r.indexOf(t) && t && (r.length >= 10 && (r = r.slice(0, r.length - 1)), r.unshift(t), this.setData({
        hisArr: r
      }, (function() {
        e.handleShowDown()
      }))), r && r.length) try {
      wx.setStorageSync(u, JSON.stringify(r))
    } catch (t) {
      wx.setStorage({
        key: u,
        data: JSON.stringify(r)
      }), (0, n.default)("^搜索历史缓存失败^".concat(JSON.stringify(t), "^"), h)
    }
  },
  onclearHis: function() {
    this.setData({
      hisArr: []
    }), wx.removeStorageSync(u), (0, n.default)("清空搜索历史记录", h)
  },
  getPageSetting: function() {
    var t = this;
    return r(e().mark((function r() {
      var n, i, s;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, (0, a.getAB)("20260325_order_union_api");
          case 2:
            if (e.t0 = e.sent, "A" !== e.t0) {
              e.next = 11;
              break
            }
            return n = "throttleParams", e.next = 7, c.getOrderUnionConfig({
              configTypes: [n]
            });
          case 7:
            i = e.sent, t.setData({
              pageSetting: i[n] || {}
            }), e.next = 15;
            break;
          case 11:
            return e.next = 13, c.getPageSetting();
          case 13:
            s = e.sent, t.setData({
              pageSetting: s
            });
          case 15:
          case "end":
            return e.stop()
        }
      }), r)
    })))()
  },
  goConsoult: function() {
    (0, a.goConsultFunc)(this.data.pageSetting), (0, n.default)("点击订单咨询", h)
  }
});