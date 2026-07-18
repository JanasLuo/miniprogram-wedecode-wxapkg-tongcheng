var t = require("../../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../../orderlist/behavior/orderListAll.js"),
  s = require("./searchConfig"),
  a = require("../../orderlist/util/util.js"),
  i = (require("../../../../../util/common.js"), require("../../../../../util/userInfo"), new e.OrderListAll),
  r = "wx.order.search.historylist";
Page(t(t({
  data: t(t({
    words: "",
    focus: !1,
    pageSettingReady: !0,
    viewHis: !0,
    hasSearched: !1,
    hisArr: [],
    sclearclass: "s-clear",
    requesteNo: [],
    isViewRcm: !0,
    fromPage: ""
  }, i.data), {}, {
    filterToggle: !1,
    filterParams: {
      startDate: 0,
      endDate: 0,
      projects: []
    },
    useFilter: !1,
    filterIcon: "https://file.40017.cn/saiooc/wxordercenter/assets/filter.svg",
    filterIconSelected: "https://file.40017.cn/saiooc/wxordercenter/assets/filter-done.svg",
    closeFilter: 0,
    disabled: !1
  })
}, i.methods), {}, {
  listenFilterBox: function(t) {
    var e = this,
      s = t.detail;
    this.data.filterToggle ? 0 === s ? (wx.showToast({
      title: "无匹配的订单请修改筛选条件试试",
      icon: "none",
      duration: 3e3
    }), setTimeout((function() {
      e.setData({
        disabled: !1
      })
    }), 3e3)) : (this.closeFilter(), this.setData({
      disabled: !1
    })) : this.setData({
      disabled: !1
    })
  },
  handleConfirm: function(t) {
    this.setData({
      disabled: !0
    });
    var e = t.detail;
    this.setData({
      filterParams: e
    }), e.startDate || e.endDate || e.projects.length > 0 ? this.setData({
      useFilter: !0
    }) : this.setData({
      useFilter: !1
    }), !0 === this.data.viewHis && this.setData({
      viewHis: !1,
      hasSearched: !0
    });
    var s = this.selectComponent(".listnode");
    null != s && s.onSearch(this.data.words, this.data.filterParams), (0, a.searchTrack)("^搜索订单^条件搜索^".concat(this.data.fromPage, "^").concat(JSON.stringify(e), "^"))
  },
  closeFilter: function() {
    this.setData({
      filterToggle: !1
    })
  },
  onOpenFilter: function() {
    this.setData({
      filterToggle: !0
    }), (0, a.searchTrack)("^搜索订单^条件搜索^点击条件搜索^")
  },
  input: function(t) {
    var e = t.detail.value;
    this.setData({
      words: e
    })
  },
  onSearchfocus: function(t) {
    !0 !== this.data.isOnRefreshing ? (this.setData({
      viewHis: !0
    }), (0, a.searchTrack)("^点击搜索框^".concat(this.data.fromPage, "^"))) : this.setData({
      isOnRefreshing: !1
    })
  },
  onSearchTap: function(t) {
    var e = this.data.words;
    this.searchWord(e), (0, a.searchTrack)("^搜索订单^".concat(this.data.fromPage, "^").concat(e, "^"))
  },
  onRefresh: function() {
    console.log("onRefresh");
    var t = this.data.words;
    t && this.searchWord(t)
  },
  inputConfirm: function(t) {
    var e = this.data.words;
    this.searchWord(e), (0, a.searchTrack)("^搜索订单^".concat(this.data.fromPage, "^").concat(e, "^"))
  },
  filterWord: function(t) {
    if (!t) return t;
    var e = /[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF][\u200D|\uFE0F]|[\uD83C|\uD83D|\uD83E][\uDC00-\uDFFF]|[0-9|*|#]\uFE0F\u20E3|[0-9|#]\u20E3|[\u203C-\u3299]\uFE0F\u200D|[\u203C-\u3299]\uFE0F|[\u2122-\u2B55]|\u303D|[\A9|\AE]\u3030|\uA9|\uAE|\u3030/gi;
    return e.test(t) && (t = t.replace(e, "")), t.replace(/ /g, "")
  },
  emptyAlert: function() {
    var t = this;
    setTimeout((function() {
      wx.showToast({
        title: "请输入搜索关键字",
        icon: "none",
        duration: 1800,
        complete: function() {
          t.setData({
            focus: !0,
            words: "",
            sclearclass: "s-clear"
          })
        }
      })
    }), 500)
  },
  currentLimit: function() {
    var t = Date.now();
    if (10 == this.data.requesteNo.length) {
      if (t - this.data.requesteNo[0] < this.data.pageSetting.time) return setTimeout((function() {
        wx.showToast({
          title: "请求太频繁了，请稍后再试~",
          icon: "none",
          duration: 1e3
        })
      }), 800), !1;
      this.data.requesteNo.shift(), this.data.requesteNo.push(t)
    } else this.data.requesteNo.push(t);
    return !0
  },
  searchWord: function(t) {
    if (t = this.filterWord(t)) {
      if (this.currentLimit()) {
        if (!0 === this.data.viewHis && this.setData({
            viewHis: !1,
            hasSearched: !0
          }), this.checkQuickPort(t)) return this.storeWord(t), void this.setData({
          viewHis: !0
        });
        var e = this.selectComponent(".listnode");
        null != e && e.onSearch(t, this.data.filterParams), this.storeWord(t)
      }
    } else this.emptyAlert()
  },
  storeWord: function(t) {
    var e = this.data.hisArr; - 1 == e.indexOf(t) && (e.length >= 10 && (e = e.slice(0, e.length - 1)), e.unshift(t), this.setData({
      hisArr: e
    })), e && e.length && wx.setStorageSync(r, JSON.stringify(e))
  },
  onSclear: function(t) {
    var e = this;
    this.setData({
      words: ""
    }), setTimeout((function() {
      e.setData({
        focus: !0
      })
    }), 300)
  },
  onclearHis: function() {
    this.setData({
      hisArr: []
    }), wx.removeStorageSync(r), (0, a.searchTrack)("^清空搜索历史记录^".concat(this.data.fromPage, "^"))
  },
  hisBtnTab: function(t) {
    var e = t.target.dataset.item;
    if (e) {
      var s = this.data.hisArr,
        i = s.indexOf(e);
      (0, a.searchTrack)("^点搜索历史^".concat(this.data.fromPage, "^").concat(e, "^").concat(i, "^")), (s = s.slice(0, i).concat(s.slice(i + 1, s.length))).unshift(e), this.setData({
        hisArr: s
      }), this.setData({
        words: e,
        sclearclass: "s-clear-img"
      }), this.searchWord(e)
    }
  },
  onLoad: function(t) {
    this.getpageSetting();
    var e = wx.getStorageSync(r);
    if (e) {
      var s = JSON.parse(e);
      this.setData({
        hisArr: s
      })
    }
    var i = "^进入订单搜索页^";
    if (t && t.refid) {
      var o = t.refid;
      "1032930567" === o && this.setData({
        fromPage: "ordertab"
      }), "myorder" === o && this.setData({
        fromPage: "myorder"
      }), i = "".concat(i).concat(this.data.fromPage, "^")
    }(0, a.searchTrack)(i)
  },
  onReachBottom: function() {
    console.log("onRefresh"), this.doOnReachBottom("search")
  },
  onShow: function() {
    this.setData({
      isOnRefreshing: !0
    }), (0, a.ckIsFresh)({
      pageFunc: this.onRefresh,
      singleFunc: this.refreshCard,
      that: this
    })
  },
  onPageScroll: function(t) {
    this.doOnPageScroll(t)
  },
  checkQuickPort: function(t) {
    var e = s.quickNames.indexOf(t);
    if (-1 == e) return !1;
    var a = e < s.quickProIndex ? "/page/pubBusiness/views/indents/mineindent/mineindent?status=".concat(s.quickIds[e]) : "/page/home/ordernew/indents/projects/projects?isSingle=0&productName=".concat(t, "&productId=").concat(s.quickIds[e]);
    return wx.navigateTo({
      url: a
    }), !0
  }
}));