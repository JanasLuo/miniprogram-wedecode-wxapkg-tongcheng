var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = t(require("../../../../util/userInfo")),
  a = require("../store/index"),
  i = {
    data: {
      pureHotelAB: "B",
      hotelSugList: [],
      hotelNewGuest: {
        0: {
          init: 1
        },
        1: {
          init: 1
        },
        2: {
          init: 1
        },
        3: {
          init: 1
        }
      },
      hotelRank: {
        0: "",
        1: ""
      },
      hotelBaoDian: {
        0: "",
        1: ""
      },
      hotelUnpaidCard: {
        init: 1
      },
      hotelBtnTag: [],
      hcityRec: null
    },
    methods: {
      isHotelTab: function(t) {
        var e = t || this.data,
          a = e.active,
          i = e.hotelActive;
        return 3 == a && 0 == i
      },
      isPureHotelTab: function(t) {
        return this.isHotelTab(t)
      },
      clickHotelService: function() {
        var t = 1 == this.data.hotelActive ? "https://m.elongstatic.com/static/wxxcx/2022/h5page/ihotelpromise.html" : "https://m.elongstatic.com/static/wxxcx/2022/h5page/hotelpromise.html?t=20220707";
        a.commonVm.navigateTo(t)
      },
      hotelLocViewEvent: function() {
        var t = this.data,
          e = t.locationAuth,
          i = t.locationEnabled,
          o = t.hotelLocResType,
          c = "";
        1 === e || 2 === e ? c = "初始开启定位提示条" : 0 === e && 3 === i ? c = "手机系统定位失败提示条" : 3 === o && (c = "定位获取失败提示条"), c && a.hotelVm.ubtEvent({
          action: "view",
          label: c,
          value: {
            locationAuth: e,
            locationEnabled: i,
            hotelLocResType: o
          }
        })
      },
      setHotelTabCallBack: function(t) {
        var e = this;
        if (t && "home_hotel_tab" == t.from) {
          var a = this.data.hotelActive,
            i = t.opt || t.data || {},
            o = i.inDate || "",
            c = i.outDate || "";
          (2 == a ? o : o && c) && (0 == a ? this.setHomeInnerHotelDate([o, c]) : 1 == a ? this.getTimezone().then((function() {
            e.setIHotelDate(o, c)
          })) : 3 == a ? (this.setMinsuDate2(o, c, 1), this.getMinsuPreload()) : 2 == a && (this.setZhotelDate(o), this.getZhotelPreload()), this.setHotelSyncDate(o, c))
        }
      },
      aiSugViewEvent: function() {
        var t = this.data,
          e = t.hotelActive;
        !t.hotelAiSug || 0 != e && 1 != e || a.hotelVm.aiSugViewEvent || (a.hotelVm.aiSugViewEvent = 1, a.hotelVm.ubtEvent({
          action: "view",
          label: "语音按钮",
          leadlabel: "语音按钮"
        }))
      },
      getHotelTabCityMark: function() {
        var t = this,
          i = {
            type: 4
          };
        if (wx.tcDate().format() != a.hotelVm.storage.hotelTabMarkDate) {
          var o = "20260423_jiaochajiaobiao";
          e.default.getAbTesting([o], (function(e) {
            var c = e[o] || "Z";
            if ("B" == c) {
              var l = t.getHcityRecOpt();
              (null == l ? void 0 : l.project) && (c = Math.random() >= .5 ? "A" : "C", console.log(o, "random", c))
            }
            "A" == c || "B" == c ? function(e) {
              var o = "hotel_icocityrecommend",
                c = "".concat(o, "_hoteltab");
              a.commonVm.ajax4({
                apis: [{
                  method: o,
                  alias: c,
                  data: {
                    searchCityId: "",
                    searchCityName: "",
                    searchCityCode: "",
                    searchProject: "",
                    searchTime: "",
                    searchClickTime: ""
                  }
                }],
                complete: function(o) {
                  var l, r = o.data,
                    n = null === (l = r) || void 0 === l ? void 0 : l.ServerTime;
                  if ((r = wx.tcUtil.get(r, "Data.".concat(c)) || {}).cityName && n) {
                    var h = wx.tcDate(n).format();
                    if (h != a.hotelVm.storage.hotelTabMarkDate) {
                      i = {
                        ab: e,
                        type: "A" == e ? 2 : 3,
                        name: r.cityName
                      }, a.hotelVm.setStorage({
                        hotelTabMarkDate: h
                      });
                      var s = t.getFirstTabName();
                      a.commonVm.ubtEvent("", "曝光", "交叉角标", "^实验组[".concat(e, "]^角标城市[").concat(i.name, "]^当前tab[").concat(s, "]^"))
                    }
                  }
                  t.setState({
                    hotelTabMark: i
                  })
                }
              })
            }(c) : t.setState({
              hotelTabMark: i
            })
          }))
        } else this.setState({
          hotelTabMark: i
        })
      },
      getHcityRecOpt: function() {
        var t, e = wx.tcDate().format(),
          i = (wx.tcUtil.get(a.flightVm, "storage.flightSearchHistoryNew.list") || []).filter((function(t) {
            var i = t.startDate && (e == t.startDate || wx.tcDate(e).isBefore(t.startDate)),
              o = t.data && 0 == t.data.flightActive && a.flightVm.isCityOrAir(t.data.backCity);
            return t.clickTime && i && o
          }))[0] || {},
          o = null == i || null === (t = i.data) || void 0 === t ? void 0 : t.backCity;
        o = o && o.CityName ? {
          id: o.CityId || "",
          name: o.CityName || "",
          code: a.flightVm.cityCode(o),
          date: i.startDate,
          project: "jipiao",
          clickTime: i.clickTime
        } : null;
        var c = (wx.tcUtil.get(a.trainVm, "storage.btnSearchList[0]") || []).filter((function(t) {
            var a = t.date && (e == t.date || wx.tcDate(e).isBefore(t.date)),
              i = t.end && t.end.cityId && t.end.cityName;
            return t.clickTime && a && i
          }))[0] || {},
          l = c.end;
        l = l && l.cityName ? {
          id: l.cityId || "",
          name: l.cityName || "",
          code: "",
          date: c.date,
          project: "huoche",
          clickTime: c.clickTime
        } : null;
        var r = o || l || {};
        return o && l && (r = i.clickTime > c.clickTime ? o : l), r
      }
    }
  };
exports.default = i;