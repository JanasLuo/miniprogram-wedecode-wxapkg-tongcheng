var t = require("../../../../../../../@babel/runtime/helpers/objectSpread2"),
  e = require("../utils"),
  a = require("../../../../../../../util/common.js");
Component({
  properties: {
    originActiveData: {
      type: Array,
      value: ""
    },
    signWeekDate: {
      type: Object,
      value: ""
    },
    signMonthsData: {
      type: Object,
      value: "",
      observer: function(t) {
        this.getInit(t)
      }
    },
    isSignPop: {
      type: Boolean,
      value: "",
      observer: function(t) {
        if (t) {
          var e = this.data.chooseMonth,
            a = this.data.chooseYear;
          this.changeMonth(a, e)
        }
      }
    },
    signInfo: {
      type: Object,
      value: ""
    },
    fissionInfo: {
      type: Object,
      value: "",
      observer: function(e) {
        var a = this.data.signInfo || {};
        if (e.isDisplay && 2 != e.status && a.todaySigned && a.canSign) {
          var i = t({
            titleImg: "https://file.40017.cn/img140017cnproduct/touch/pushcode/newwxsign/xsfb.png",
            taskText: '邀好友签到再得<span style="color:#EA7A37;">'.concat(e.todaySignMileageCount, "</span>里程积分"),
            projectE: "share"
          }, e);
          this.updateSwiperTaskList(i)
        } else e.isDisplay && 2 == e.status && a.todaySigned && a.canSign && this.removeSwiperTask(e.projectE)
      }
    },
    channelCode: {
      type: String,
      value: ""
    },
    trainTaskDetail: {
      type: Object,
      value: "",
      observer: function(e) {
        var a = this.data.signInfo || {};
        if (this.data.channelTask && 3 != (null == e ? void 0 : e.status) && a.canSign) {
          var i = t({
            taskText: "完成".concat(e.project, '搜索再领<span style="color:#EA7A37;">').concat(e.prizeTitle, "</span>里程")
          }, e);
          this.updateSwiperTaskList(i)
        } else this.data.channelTask && 3 == (null == e ? void 0 : e.status) && this.removeSwiperTask(e.projectE)
      }
    },
    isBenefitsCenter: {
      type: Boolean,
      value: !1
    },
    tabHeights: {
      type: Array,
      value: []
    },
    headerTop: {
      type: Object,
      value: ""
    },
    remainCoin: {
      type: Number,
      value: ""
    },
    signPop: {
      type: Object,
      value: ""
    },
    mileagePosition: {
      type: Object,
      value: ""
    },
    totalTopHeight: {
      type: Number,
      value: ""
    },
    isShowTab: {
      type: Boolean,
      value: !1
    },
    channelTask: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    week: ["一", "二", "三", "四", "五", "六", "日"],
    row1: [],
    row2: [],
    currDay: 0,
    currDayDetail: "",
    chooseYear: "",
    chooseMonth: "",
    currDayTag: 0,
    currYear: "",
    currMonth: "",
    isNext: !0,
    isPre: !0,
    startTime: "",
    endTime: "",
    signCoinList: ["", "", "", "", "", "", "", "", "", ""],
    swiperTaskList: [],
    currentIndex: 0,
    swiperShow: !0
  },
  methods: {
    preDate: function() {
      if (this.data.isPre) {
        var t = this.data.chooseMonth,
          e = this.data.chooseYear;
        0 == --t && (e--, t = 12), this.setData({
          chooseMonth: t,
          chooseYear: e
        }), this.changeMonth(e, t)
      } else a.showToast("仅支持查看近三个月日历", "none", 1500)
    },
    nextDate: function() {
      if (this.data.isNext) {
        var t = this.data.chooseMonth,
          e = this.data.chooseYear;
        ++t > 12 && (e++, t = 1), this.setData({
          chooseMonth: t,
          chooseYear: e
        }), this.changeMonth(e, t)
      } else a.showToast("仅支持查看近三个月日历", "none", 1500)
    },
    checkedDate: function() {
      var t = this.data.chooseYear,
        e = this.data.chooseMonth,
        a = this.data.currYear,
        i = this.data.currMonth;
      2023 == t && e == i - 1 ? this.setData({
        isPre: !1
      }) : this.setData({
        isPre: !0
      }), t == a && e == i + 1 ? this.setData({
        isNext: !1
      }) : this.setData({
        isNext: !0
      })
    },
    getCurrDayTotal: function(t, e) {
      return new Date(t, e, 0).getDate()
    },
    getInit: function() {
      var t, e, a = "".concat(this.data.chooseYear, "/").concat(this.data.chooseMonth, "/01"),
        i = (new Date).getDate(),
        n = new Date(a).getFullYear(),
        s = new Date(a).getMonth() + 1,
        o = this.getCurrDayTotal(n, s),
        r = new Date("".concat(this.data.chooseYear, "/").concat(this.data.chooseMonth, "/01")).getDay(),
        h = 0 == r ? 7 : r,
        c = [];
      t = this.data.week;
      for (var u = 1; u <= o; u++) this.data.signMonthsData && this.data.signMonthsData.dateInfo && c.push(this.data.signMonthsData.dateInfo[u - 1]);
      console.log("选择月的1号是星期", r);
      for (var g = 1; g < h; g++) c.unshift("");
      e = i + r, console.log("数据内容", JSON.stringify(c)), this.setData({
        row1: t,
        row2: c,
        currDayTag: e
      }), this.checkedDate()
    },
    changeCurrDay: function(t) {
      var a = t.currentTarget.dataset,
        i = a.item,
        n = a.contine,
        s = a.index,
        o = a.btn;
      this.triggerEvent("selectDate", {
        currDayDetail: i,
        index: s,
        contine: n,
        btn: o
      }), (0, e.trackEvent)("点击", "^连签天数^", "^已连续签到".concat(this.data.signInfo.periodContinuedSignDays, "天^"))
    },
    getFormatDate: function(t) {
      return [(t = new Date(t)).getFullYear(), t.getMonth() + 1, t.getDate()].map((function(t) {
        return (t = t.toString())[1] ? t : "0" + t
      })).join("/")
    },
    changeMonth: function(t, e) {
      if (t && e) {
        var a = {
          beginDate: t + "-" + e + "-01",
          endDate: t + "-" + e + "-" + this.getCurrDayTotal(t, e)
        };
        this.triggerEvent("changePopMonth", {
          params: a
        })
      }
    },
    clickShareFission: function() {
      this.triggerEvent("clickShareFission", {})
    },
    trainTipsClick: function() {
      this.triggerEvent("trainTipsClick", {})
    },
    jumpMileDetail: function() {
      var t = (this.data.headerTop || {}).monthExpireCoinUrl || "";
      wx.navigateTo({
        url: t
      }), (0, e.trackEvent)("点击", "^里程积分^", "^里程积分:".concat(this.data.remainCoin, "^"))
    },
    clickSign: function() {
      var t = this.data.signInfo || {};
      t.todaySigned ? this.triggerEvent("makeMoreMileage", {}) : this.triggerEvent("selectDate", {
        btn: "sign"
      }), (0, e.trackEvent)("点击", "^签到按钮^", "^签到按钮：".concat(t.todaySigned ? "做任务赚里程" : "立即签到", "^"))
    },
    updateSwiperTaskList: function(t) {
      var e = this.data.swiperTaskList || [],
        a = e.findIndex((function(e) {
          return e.projectE === t.projectE
        }));
      return -1 !== a ? e[a] = t : e.push(t), this.setData({
        swiperTaskList: e
      }), e
    },
    removeSwiperTask: function(t) {
      var e = this.data.swiperTaskList || [],
        a = e.findIndex((function(e) {
          return e.projectE === t
        })); - 1 !== a && (e.splice(a, 1), this.setData({
        swiperTaskList: e
      }))
    },
    onSwiperChange: function(t) {
      this.setData({
        currentIndex: t.detail.current
      })
    }
  },
  pageLifetimes: {
    show: function() {
      var t = this;
      this.setData({
        swiperShow: !1
      }, (function() {
        t.setData({
          swiperShow: !0
        })
      }))
    }
  },
  lifetimes: {
    attached: function() {
      this.setData({
        currYear: (new Date).getFullYear(),
        chooseYear: (new Date).getFullYear(),
        currMonth: (new Date).getMonth() + 1,
        chooseMonth: (new Date).getMonth() + 1
      }), this.getInit()
    },
    ready: function() {
      this.triggerEvent("newGetFissionDetail", {})
    },
    detached: function() {}
  }
});