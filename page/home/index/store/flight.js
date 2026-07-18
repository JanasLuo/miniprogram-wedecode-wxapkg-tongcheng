Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vm = void 0;
require("../util/index.js");
var e = "xcx_home_flight_20191028",
  t = require("./storage").storageInfo[e] || {};
t.clear_20210623 || (t.clear_20210623 = !0, t.goCity = "", t.backCity = ""), t.flightSearchHistory = t.flightSearchHistory || {
  list: [],
  abkey: "",
  ab: ""
}, t.flightSearchHistory && t.flightSearchHistory.list && t.flightSearchHistory.list.length > 0 && (t.flightSearchHistory.list = []), t.flightSearchHistoryNew = t.flightSearchHistoryNew || {
  list: [],
  abkey: "",
  ab: ""
}, t.oldSearchList = t.oldSearchList || [], t.IgoCity = t.IgoCity || {
  CityName: "上海",
  ShowName: "上海",
  CityCode: "SHA",
  CityCodeReal: "SHA",
  nameType: 0,
  countAirport: 2,
  hasAirPort: 1,
  type: 1
}, t.IbackCity = t.IbackCity || {
  CityName: "曼谷",
  ShowName: "曼谷",
  CityCode: "BKK",
  CityCodeReal: "BKK",
  CountryName: "泰国",
  type: 0,
  nameType: 1
}, t.RgoCity = t.RgoCity || {
  CityName: "上海",
  ShowName: "上海",
  CityCode: "SHA",
  CityCodeReal: "SHA",
  nameType: 0,
  countAirport: 2,
  hasAirPort: 1,
  type: 1
}, t.RbackCity = t.RbackCity || {
  CityName: "北京",
  ShowName: "北京",
  CityCode: "PEK",
  CityCodeReal: "BJS",
  nameType: 0,
  countAirport: 2,
  hasAirPort: 1,
  type: 1,
  cityNameSource: "北京"
}, t.newSFlightStartCity = t.newSFlightStartCity || [{
  type: 0,
  name: "上海",
  code: "SHA",
  nameType: "0"
}], t.newSFlightEndCity = t.newSFlightEndCity || [{
  code: "BJS",
  name: "北京",
  nameType: "0",
  type: 0
}, {
  code: "CAN",
  name: "广州",
  nameType: "0",
  type: 0
}, {
  code: "SZX",
  name: "深圳",
  nameType: "0",
  type: 0
}];
var i = getApp().globalData.flight = {
  defaultDomesticOD: {
    goCity: {
      CityName: "上海",
      ShowName: "上海",
      CityCodeReal: "SHA",
      CityCode: "SHA",
      nameType: 0,
      countAirport: 2,
      hasAirPort: 1,
      type: 1
    },
    backCity: {
      CityName: "北京",
      ShowName: "北京",
      CityCodeReal: "BJS",
      CityCode: "BJS",
      nameType: 0,
      countAirport: 3,
      hasAirPort: 1,
      type: 1
    }
  },
  storageKey: e,
  storage: t,
  store: {
    type: "",
    flightActive: "",
    goCity: "",
    backCity: "",
    bcDate: "",
    IgoCity: "",
    IbackCity: "",
    IbcDate: "",
    selectCity: ""
  },
  calendarInfo: {
    flightActive: "",
    calendarType: "",
    departure: "",
    arrival: "",
    gostartDate: "",
    golastDate: "",
    backstartDate: "",
    backlastDate: "",
    startport: "",
    endport: ""
  },
  methods: {
    setCity: function() {},
    setStorage: function(e) {
      i.setStorage(e)
    },
    setCalendar: function() {},
    isGAT: function(e) {
      return i.isGAT(e)
    }
  },
  getTabName: function(e) {
    return ["国内", "国际", "特价", "多程", "往返"][e = void 0 === e ? wx.homeUtil.getParent().data.flightActive : e] || ""
  },
  setCity: function() {},
  toSelectCity: function(e) {
    e = e || {}, i.store = e.options || {}, i.methods.setCity = i.setCity = function(t) {
      e.success && e.success(t)
    };
    var t = {
      url: "/page/common/cityflight/cityflight"
    };
    "skyline" == this.renderer && (t.routeType = "wx://modal"), wx.navigateTo(t)
  },
  flightHomeData: null,
  setFlightHomeData: function(e) {
    e && e.isClear ? i.flightHomeData = null : i.flightHomeData = Object.assign({}, i.flightHomeData, e)
  },
  setCalendar: function() {},
  isGAT: function(e) {
    var t = ((e = e || {}).CityCodeReal || e.CityCode || "").toUpperCase();
    if (t) return ["HKG", "MFM", "TW", "TPE", "KHH", "RMQ", "TNN", "TTT", "KNH", "HUN", "MZG", "CMJ", "CYI", "DSX", "GNI", "HCN", "HSZ", "KYD", "LZN", "MFK", "PIF", "WOT"].indexOf(t) >= 0
  },
  isIFlight: function(e) {
    return e = e || {}, 0 === i.nameTypeToType(e) || i.isGAT(e) || 0 === Number(e.type) || 2 == Number(e.applyScene) || 4 == Number(e.applyScene)
  },
  isIFlightNotGAT: function(e) {
    return i.isIFlight(e) && !i.isGAT(e)
  },
  isFlightNotGAT: function(e) {
    return e && (1 === i.nameTypeToType(e) || 1 === Number(e.type)) && !i.isGAT(e)
  },
  isBlur: function(e) {
    return !!(e && e.nameType && {
      4: 1,
      5: 1,
      7: 1,
      8: 1
    } [e.nameType])
  },
  nameTypeToType: function(e) {
    return (1 == (e = e || {}).type && 1 == e.nameType || 0 == e.type && 0 == e.nameType) && (e.nameType = void 0), {
      0: 1,
      1: 0,
      2: 1,
      3: 0,
      4: 1,
      5: 0,
      7: 0,
      8: 2
    } [e.nameType]
  },
  isSameCity: function(e, t) {
    return e && t && (e.CityCodeReal && e.CityCodeReal === t.CityCodeReal || e.CityCode && e.CityCode === t.CityCode)
  },
  isSameAir: function(e, t) {
    return i.isSameCity(e, t) && i.isAir(e) && i.isAir(t) && i.airCode(e) && i.airCode(e) == i.airCode(t)
  },
  isCity: function(e) {
    return e && ("0" == e.nameType || "1" == e.nameType)
  },
  isAir: function(e) {
    return e && ("2" == e.nameType || "3" == e.nameType)
  },
  isCityOrAir: function(e) {
    return i.isCity(e) || i.isAir(e)
  },
  cityFormat: function(e) {
    return {
      city: (e.countAirport > 1 ? e.PortName : e.CityName) || e.CityName || "",
      cn: e.CityName || ""
    }
  },
  cityCode: function(e) {
    return (e = e || {}).CityCodeReal || e.CityCode || ""
  },
  nameType: function(e) {
    return (void 0 === (e = e || {}).nameType || null === e.nameType ? "" : e.nameType).toString()
  },
  airCode: function(e) {
    return (e = e || {}).PortCode || e.CityCode || e.code || ""
  },
  airToCity: function(e) {
    return "2" != e.nameType && "3" != e.nameType || (e.PortCode = "", e.PortName = "", e.ShowName = e.CityName || "", e.nameType = {
      2: "0",
      3: "1"
    } [e.nameType]), e
  },
  countAirport: function(e) {
    var t = (e = e || {}).countAirport;
    return (null == t ? "" : t).toString()
  },
  setStorage: function(e) {
    for (var t in e) i.storage[t] = e[t];
    wx.setStorage({
      key: i.storageKey,
      data: i.storage
    })
  },
  json: function(e) {
    return JSON.parse(JSON.stringify(e))
  },
  toast: function(e) {
    wx.showToast({
      title: e,
      icon: "none"
    })
  }
};
exports.vm = i;