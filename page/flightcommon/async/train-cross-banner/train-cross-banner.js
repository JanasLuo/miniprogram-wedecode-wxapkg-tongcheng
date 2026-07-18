var t = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var i in a) Object.prototype.hasOwnProperty.call(a, i) && (t[i] = a[i])
    }
    return t
  },
  e = require("../../util/request"),
  a = require("../common/train"),
  i = require("../../wk/index").WuKongJS;
Component({
  properties: {
    depDate: {
      type: String,
      value: ""
    },
    depCityName: {
      type: String,
      value: ""
    },
    arrCityName: {
      type: String,
      value: ""
    },
    depCityCode: {
      type: String,
      value: ""
    },
    arrCityCode: {
      type: String,
      value: ""
    },
    cabin: {
      type: Number,
      value: 0
    },
    childrenNum: {
      type: Number,
      value: 0
    },
    babyNum: {
      type: Number,
      value: 0
    },
    adCode: {
      type: String,
      value: ""
    },
    tourInfo: {
      type: Object,
      value: {}
    },
    biParams: {
      type: Object,
      value: {}
    },
    bizData: {
      type: Object,
      value: {}
    },
    traceInfo: {
      type: Object,
      value: {}
    },
    extendStyle: {
      type: String,
      value: ""
    },
    shareTapped: {
      type: Boolean,
      value: !1
    }
  },
  options: {
    pureDataPattern: /^_/
  },
  data: {
    crossInfo: null,
    iconCls: "",
    iconTxt: "",
    _historyCache: [],
    _curKey: "",
    _today: "",
    isShowAd: !0
  },
  lifetimes: {
    attached: function() {
      this.setData({
        _curKey: "" + this.data.depCityCode + this.data.arrCityCode + this.data.depDate.replace(/-/g, ""),
        _today: this.getToday()
      }), this.validIsNeedQueryBanner() && this.queryBanner()
    }
  },
  methods: {
    validIsNeedQueryBanner: function() {
      var t = this;
      if (0 != this.data.cabin || 0 != this.data.childrenNum || 0 != this.data.babyNum) return !1;
      var e = wx.tcfw.getStorageSync("train-cross-banner-history");
      if (e && Array.isArray(e.list)) {
        var a = this.data._today === e.exp ? e.list : [];
        if (a.find((function(e) {
            return e === t.data._curKey
          }))) return !1;
        this.setData({
          _historyCache: a
        })
      }
      return !0
    },
    getToday: function() {
      var t = new Date,
        e = t.getMonth() + 1,
        a = t.getDate();
      return t.getFullYear() + "-" + (10 > e ? "0" + e : e) + "-" + (10 > a ? "0" + a : a)
    },
    queryBanner: function() {
      var i = this,
        r = getApp().fp,
        n = wx.tcUtil.getUser(),
        o = {
          depDate: this.data.depDate,
          depCityName: this.data.depCityName,
          arrCityName: this.data.arrCityName,
          depCityCode: this.data.depCityCode,
          arrCityCode: this.data.arrCityCode,
          memberId: n.memberId,
          unionId: n.unionId,
          openId: n.openId,
          deviceId: r
        };
      (0, e.request)({
        url: "https://wx.17u.cn/mihawkapi/traincross/banner",
        data: o,
        method: "POST",
        success: function(e) {
          if (e && e.data && e.data.data) {
            var r = e.data.data,
              n = "",
              o = "";
            "GUARANTEE" === r.type ? (n = "bd", o = "火车保底") : "TRAIN" === r.category ? (n = "train", o = "火车直达") : "TRANSFER" === r.category ? (n = "zz", o = "火车中转") : "FREE_RIDE" === r.category && (n = "fr", o = "顺风车"), i.setData({
              crossInfo: r,
              iconCls: n,
              iconTxt: o
            }), i.updateCache(), i.sendEvent({
              rootPageName: "flight_danbanner",
              subPageName: "show",
              actionName: "show",
              actionCode: "flight_danbanner_show",
              extra: i.handleEventJson(t({
                fromid: i.data.depCityCode,
                toid: i.data.arrCityCode,
                jumptype: "CROSS" === r.type ? 0 : 1,
                fmstation: i.data.depCityName,
                tostation: i.data.arrCityName,
                startdate: r.depDate,
                lowprice: r.price
              }, (0, a.getEventData)(r)))
            })
          }
        }
      })
    },
    onClickBtn: function() {
      this.sendEvent({
        rootPageName: "flight_danbanner",
        subPageName: "click",
        actionName: "click",
        actionCode: "flight_danbanner_click",
        extra: this.handleEventJson(t({
          jumptype: "CROSS" === this.data.crossInfo.type ? 0 : 1,
          startdate: this.data.crossInfo.depDate,
          lowprice: this.data.crossInfo.price,
          fromid: this.data.depCityCode,
          toid: this.data.arrCityCode,
          fmstation: this.data.depCityName,
          tostation: this.data.arrCityName
        }, (0, a.getEventData)(this.data.crossInfo)))
      }), wx.navigateTo({
        url: this.data.crossInfo.url
      })
    },
    updateCache: function() {
      this.data._historyCache.length >= 10 && this.data._historyCache.shift(), this.data._historyCache.push(this.data._curKey), wx.setStorage({
        key: "train-cross-banner-history",
        data: {
          list: this.data._historyCache,
          exp: this.data._today
        }
      })
    },
    adUnShow: function() {
      this.setData({
        isShowAd: !1
      }), this.triggerEvent("willNotShow")
    },
    showAdDetail: function(t) {
      this.triggerEvent("showAdDetail", {
        imageUrl: t.detail.imageUrl,
        titleUrl: t.detail.titleUrl
      })
    },
    showAdSharePop: function(t) {
      this.triggerEvent("showAdSharePop", {
        imageUrl: t.detail.imageUrl,
        shareInfo: t.detail.shareInfo
      })
    },
    adShown: function(t) {
      this.triggerEvent("adShown", {
        crossCodes: t.detail.crossCodes,
        ext: t.detail.ext
      })
    },
    adOffer: function(t) {
      this.triggerEvent("adOffer", t.detail)
    },
    adClick: function(t) {
      this.triggerEvent("adClick", t.detail)
    },
    sendEvent: function(t) {
      i.sendEvent2(Object.assign({
        projectId: "1"
      }, t))
    },
    handleEventJson: function(t) {
      return JSON.stringify(t)
    }
  }
});