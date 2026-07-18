require("../../../common/js/util.js"), require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    isFilghtMemberRisky: {
      type: Number,
      observer: function(t) {
        this.handleMaskPop(t)
      }
    },
    transferType: String,
    routes: {
      type: Array,
      value: [],
      observer: function(t) {
        Array.isArray(t) && t.length && this.getAirCodes()
      }
    },
    TIData: {
      type: Object,
      value: {}
    }
  },
  data: {
    iflightOrderCheckTypePop: null,
    airlinesCode: "",
    adtNum: 0,
    chdNum: 0
  },
  methods: {
    init: function(t, e, a) {
      var i = this.selectComponent("#iflightOrderCheckTypePop");
      return this.setData({
        iflightOrderCheckTypePop: i,
        adtNum: t,
        chdNum: e,
        iFlightScene: a
      }), this.show(), i
    },
    show: function() {
      this.data.iflightOrderCheckTypePop.setConfig({
        closeTouch: !0,
        isDealIphoneX: !0,
        exeCloseFn: !0,
        title: "下单人数和搜索人数不符",
        showCloseBtn: !0,
        safeAreaStyle: "background-color: #fff;"
      }).show()
    },
    onCancel: function() {
      this.data.iflightOrderCheckTypePop && this.data.iflightOrderCheckTypePop.hide()
    },
    onBack: function() {
      ((getApp() || {}).globalData || {}).IFlight2HXResetPersonNum = {
        adtNum: this.data.adtNum,
        chdNum: this.data.chdNum
      }, "iflight_mix" === this.data.iFlightScene && (getApp().iflightGlobalData || (getApp().iflightGlobalData = {}), getApp().iflightGlobalData.isForceToRefreshB1 = !0, getApp().iflightGlobalData.hxMisIsFrom = "back"), wx.navigateBack({
        delta: 2
      })
    },
    onAdd: function(t) {
      var e = t.currentTarget.dataset.type,
        a = this.data.adtNum,
        i = this.data.chdNum;
      9 > a + i && ("adt" === e ? (a += 1, this.setData({
        adtNum: a
      })) : 2 >= (i = this.data.chdNum + 1) / a && this.setData({
        chdNum: i
      }))
    },
    onSub: function(t) {
      var e = t.currentTarget.dataset.type,
        a = this.data.adtNum,
        i = this.data.chdNum;
      if ("adt" === e) {
        if (0 > (a -= 1)) return;
        this.setData({
          adtNum: a
        }), i / a > 2 && this.setData({
          chdNum: Math.floor(2 * a)
        })
      } else {
        if (0 > (i -= 1)) return;
        this.setData({
          chdNum: i
        })
      }
    }
  }
});