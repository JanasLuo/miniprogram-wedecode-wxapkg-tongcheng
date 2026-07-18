var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  s = require("../../../@babel/runtime/helpers/objectSpread2"),
  i = (t(require("../../../util/regenerator-runtime")), require("./store/index.js")),
  n = t(require("./modules/shiphb")),
  o = require("../../../util/reportAd.js"),
  r = getApp(),
  c = "../../../",
  d = require(c + "util/common.js"),
  u = require(c + "util/calendar.js"),
  y = require(c + "util/util.js"),
  l = (require(c + "util/userInfo.js"), require(c + "util/api.js")),
  f = require(c + "util/location.js"),
  h = "/page/home/index/index",
  m = d.eventTrack(h, 2e3, "微信同程入口-首页-小程序", "汽车票"),
  p = d.eventTrack(h, 2e3, "微信同程入口-首页-小程序", "船票");
d.eventTrack(h, 2e3, "微信同程入口-首页-小程序", "巴士快线");
module.exports = s(s({
  data: s(s({}, n.default.data), {}, {
    bshowDate: "",
    bweek: "",
    bdiff: "",
    busActive: 0,
    busStartCity: i.busVm.storage.busStartCity || {},
    busEndCity: i.busVm.storage.busEndCity || {},
    busPid: "",
    sfromCity: "",
    stoCity: "",
    sfromPort: "",
    stoPort: "",
    sshowDate: "",
    sweek: "",
    sdiff: "",
    sshowBackDate: "",
    sBackweek: "",
    sBackdiff: "",
    sshowBack: !1,
    shipLineFilter: {
      "深圳_珠海": 1,
      "珠海_深圳": 1
    },
    linetip: !0,
    shipSearchHistory: {
      lskey: "home_index_ship_searchlist",
      list: []
    },
    busSearchHistory: {
      lskey: "home_index_bus_searchlist",
      list: [],
      abkey: "",
      ab: "A"
    },
    busFloatIcon: {
      t: "",
      state: 1,
      img: "",
      url: ""
    },
    showBotmList: !1,
    isBusTravelAB: !1,
    busTabs: [{
      busActive: 0,
      index: 2,
      tabMark: 7,
      name: "汽车票"
    }, {
      busActive: 1,
      index: 4,
      tabMark: 8,
      name: "船票"
    }, {
      busActive: 3,
      index: 41,
      tabMark: 41,
      name: "机场巴士"
    }, {
      busActive: 4,
      index: 42,
      tabMark: 42,
      name: "巴士快线"
    }],
    busOtherParams: {},
    locationState: 1
  })
}, n.default.methods), {}, {
  selfData: {
    bdateStr: "",
    ssaleDays: 30,
    sdateStr: "",
    sBackdate: "",
    EnvFlag: 1,
    cycle: ["0"],
    busLineInfo: [],
    cdateStr: "",
    tempSCityName: "",
    tempECityName: ""
  },
  busSaleDays: {},
  normalSaleDays: 0,
  crossSaleDays: 30,
  onLoad: function() {
    i.busVm.busShowPageName = "", this.getBusShow()
  },
  getBusShow: function() {
    var t = this;
    "bus" != i.busVm.busShowPageName && (i.busVm.onShow = function() {
      var s = a(e().mark((function a(s) {
        var n, o, r, c, d, u, y;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (i.busVm.flightOnShow(s), i.busVm.travelOnShow(s), n = t.data.active, o = t.data.busActive, i.busVm.getParent = function() {
                  return t
                }, 2 == n && 0 == o && t.busHasInit && t.getBusHBInfo(), 2 == n && 1 == o && t.shipHasInit && t.getshipHBInfo(), !(s && s.data && s.from && ["home_bus_h5_city_dep", "home_bus_h5_city_des"].indexOf(s.from) >= 0)) {
                e.next = 14;
                break
              }
              return r = s.data.depCity, c = s.data.desCity, d = {}, r && (d.busStartCity = {
                id: r.cityId || 0,
                cityId: r.id || 0,
                cityName: r.city || "",
                stationId: r.siteId || 0,
                stationName: r.site || "",
                showName: r.site || r.city || "",
                newType: r.type || "",
                poiId: r.poiId || "",
                address: r.address || "",
                fullAddress: r.fullAddress || "",
                longitude: r.latitude || "",
                latitude: r.longitude || "",
                prefectureLevelCityTcId: r.prefectureLevelCityTcId || ""
              }), c && (d.busEndCity = {
                id: c.cityId || 0,
                cityId: c.id || 0,
                cityName: c.city || "",
                stationId: c.siteId || 0,
                stationName: c.site || "",
                showName: c.site || c.city || "",
                newType: c.type || "",
                poiId: c.poiId || "",
                address: c.address || "",
                fullAddress: c.fullAddress || "",
                longitude: c.latitude || "",
                latitude: c.longitude || "",
                prefectureLevelCityTcId: c.prefectureLevelCityTcId || ""
              }), console.log(d), t.setState(d), i.busVm.setStorage(d), e.next = 11, t.dateLogic();
            case 11:
              t.getBusSaleDay(), t.getBusSplines();
              try {
                u = d.busStartCity, y = d.busEndCity, m("汽车票h5城市监控", "出发城市:".concat(JSON.stringify(u), "^到达城市:").concat(JSON.stringify(y)), !0)
              } catch (t) {}
            case 14:
            case "end":
              return e.stop()
          }
        }), a)
      })));
      return function(t) {
        return s.apply(this, arguments)
      }
    }()), i.busVm.busShowPageName = "bus"
  },
  onPageScroll: function() {
    var t = this,
      e = this.data,
      a = e.active,
      s = e.busFloatIcon,
      i = s.img,
      n = s.state,
      o = s.t;
    2 == a && i && (1 === n && (s.state = 2, this.setState({
      busFloatIcon: s
    })), clearTimeout(o), s.t = setTimeout((function() {
      s.state = 1, t.setState({
        busFloatIcon: s
      })
    }), 1e3))
  },
  homeLoad: function(t) {},
  busTabEvent: function(t) {
    var e = this;
    t && t.busFlightActive && this.setState({
      busFlightActive: t.busFlightActive || 0
    }), t && t.wxrefid && this.setState({
      busWxRefid: t.wxrefid || ""
    }), 1 == this.options.freeorder && (wx.showToast({
      title: "在免单有效期内用券下单，可享免单哦",
      icon: "none",
      duration: 2500
    }), m("进入首页", "曝光^免单toast")), this.busInit(t), this.sinit(), this.bskxInit(t), i.commonVm.getUnionid((function() {
      e.busBargainimage(), e.getBusHBInfo(), e.getBusFloatIcon(), 2 == e.data.busActive && e.setBusActive("", 0)
    }))
  },
  bskxHasInit: !1,
  bskxInit: function(t) {
    var e = this.data,
      a = e.active,
      s = e.busActive;
    2 != a || 4 != s || this.busHasInit || (this.bskxHasInit = !0, t && 42 == t.tab && this.setState({
      bsData: t
    }), console.log("========bus===bskxInit", t))
  },
  busHasInit: !1,
  busInit: function(t) {
    var s = this;
    return a(e().mark((function a() {
      var n, o, r, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (n = s.data.active, o = s.data.busActive, 2 == n && 0 == o) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            r = i.busVm.storage.busStartCity || "", c = i.busVm.storage.busEndCity || "", r.id || r.cityId || (r = ""), c.id || c.cityId || (c = ""), r || c ? s.busInitHome({
              busStartCity: r,
              busEndCity: c,
              options: t
            }) : s.getBusLocInfo(!0, !0, t);
          case 5:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  busToLocation: function(t) {
    var e = t.currentTarget.dataset.toset;
    this.setState({
      locationState: 2
    }), this.getBusLocInfo(!1, !1, null, e), m("去定位", "汽车票^点击:分流:A^refid:".concat(this.data.wxrefid))
  },
  getBusLocInfo: function(t, s, i, n) {
    var o = this;
    return a(e().mark((function n() {
      var r, c, d, u, y;
      return e().wrap((function(n) {
        for (;;) switch (n.prev = n.next) {
          case 0:
            d = "", u = null === (r = wx.tcUtil.getSystemInfoSync()) || void 0 === r ? void 0 : r.locationEnabled, y = null === (c = wx.tcUtil.getSystemInfoSync()) || void 0 === c ? void 0 : c.locationAuthorized, f.location({
              cache: 3600,
              timeout: 3,
              isNoInit: t,
              isNewBus: !0,
              callback: function() {
                var t = a(e().mark((function t(a) {
                  var n, r, c, l, f;
                  return e().wrap((function(t) {
                    for (;;) switch (t.prev = t.next) {
                      case 0:
                        if (n = 2, !(a && a.Id && a.Name)) {
                          t.next = 12;
                          break
                        }
                        return d = {
                          id: 0,
                          cityId: a.Id || 0,
                          cityName: a.Name || "",
                          stationId: "",
                          stationName: "",
                          showName: a.Name || ""
                        }, t.next = 5, o.busAggregator({
                          busStartCity: d
                        });
                      case 5:
                        r = t.sent, c = r.busEndCity, l = void 0 === c ? {} : c, f = r.date, o.busInitHome({
                          busStartCity: d,
                          busEndCity: l,
                          date: f,
                          options: i
                        }), t.next = 13;
                        break;
                      case 12:
                        s && (d = {
                          id: 1328,
                          cityId: 324,
                          cityName: "成都",
                          stationId: "",
                          stationName: "",
                          showName: "成都"
                        }, o.busInitHome({
                          busStartCity: d,
                          busEndCity: "",
                          options: i
                        }));
                      case 13:
                        n = a && a.locationFail ? u && y ? 3 : 4 : 1, o.setState({
                          locationState: n
                        }), (3 == n || 4 == n) && m("去定位", "汽车票^曝光:分流:A^refid:".concat(o.data.wxrefid, "^state:").concat(n));
                      case 14:
                      case "end":
                        return t.stop()
                    }
                  }), t)
                })));
                return function(e) {
                  return t.apply(this, arguments)
                }
              }()
            });
          case 2:
          case "end":
            return n.stop()
        }
      }), n)
    })))()
  },
  busInitHome: function(t) {
    var s = this;
    return a(e().mark((function a() {
      var n, o, r, c, d, u, y, l, f, h, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return n = t.busStartCity, o = void 0 === n ? "" : n, r = t.busEndCity, c = void 0 === r ? "" : r, d = t.date, u = t.options, s.setState({
              busStartCity: o,
              busEndCity: c
            }), e.next = 4, s.dateLogic(d);
          case 4:
            u && s.dealBusOpt(u), s.getBusSaleDay(), s.getBusSplines(), y = s.data.busSearchHistory, l = y.lskey, y.list, h = y.abkey, m = y.ab, f = i._wx.getStorageSync(l) || [], s.setState({
              busSearchHistory: {
                lskey: l,
                list: f,
                abkey: h,
                ab: m
              }
            });
          case 9:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  dateLogic: function(t) {
    var s = this;
    return new Promise(function() {
      var n = a(e().mark((function a(n, o) {
        var r, c, d, u, l, f, h, m, p, b;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = i._wx.getStorageSync("bus_date"), c = new Date, d = y.format(c, "yyyy-MM-dd"), u = "", !(r && y.isValidDate(r) && r >= d)) {
                e.next = 5;
                break
              }
              u = s.dateDiff(r, d), c = y.parseDate(r), e.next = 15;
              break;
            case 5:
              if (f = s.data, h = f.busStartCity, m = f.busEndCity, e.t0 = t, e.t0) {
                e.next = 13;
                break
              }
              return e.next = 10, s.busAggregator({
                busStartCity: h,
                busEndCity: m
              }, "2");
            case 10:
              l = e.sent, t = l.date;
            case 13:
              p = y.format(new Date(Date.now() + 864e5), "yyyy-MM-dd"), b = (new Date).getHours() >= 18, c = t || (b ? p : c), u = s.dateDiff(c, d);
            case 15:
              s.selfData.bdateStr = y.format(c, "yyyy-MM-dd"), s.setState({
                bshowDate: y.format(c, "MM月dd日"),
                bdiff: u,
                bweek: y.format(c, "ww")
              }), n({
                date: c,
                diff: u
              });
            case 16:
            case "end":
              return e.stop()
          }
        }), a)
      })));
      return function(t, e) {
        return n.apply(this, arguments)
      }
    }())
  },
  busAggregator: function(t) {
    var e = this,
      a = t.busStartCity,
      s = t.busEndCity,
      n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "0";
    return new Promise((function(t, o) {
      if (a && (s || "2" != n)) {
        var r = a.id,
          c = a.cityId,
          d = a.cityName,
          u = s || {},
          y = u.id,
          l = u.cityId,
          f = u.cityName;
        d == e.selfData.tempSCityName && f == e.selfData.tempECityName || (e.selfData.tempSCityName = d, e.selfData.tempECityName = f, i.commonVm.ajax4({
          data: {
            method: "bus_homeopz",
            departureId: r,
            depCityId: c,
            depCityName: d,
            destinationId: y,
            desCityId: l,
            desCityName: f,
            flags: n
          },
          success: function(e) {
            var a, s, i = e.data,
              o = wx.tcUtil.get(i, "Data.bus_homeopz", {});
            "2" != n && o.desCityName && (a = {
              id: o.busCityId || 0,
              cityId: o.desCityId || 0,
              cityName: o.desCityName || "",
              stationId: "",
              stationName: "",
              showName: o.desCityName || ""
            }), "1" != n && (s = o.depDate || ""), t({
              busEndCity: a,
              date: s
            })
          },
          fail: function() {
            t({
              busEndCity: "",
              date: ""
            })
          }
        }))
      } else t({})
    }))
  },
  dealBusOpt: function(t) {
    var e = t;
    if (console.log("=======options--bus", t), "adprojectlist" != e.from) {
      var a = {},
        s = decodeURIComponent;
      if (2 == e.tab) {
        if (e.fromcity && (a.busStartCity = {
            id: e.fromcityid || 0,
            cityId: 0,
            cityName: s(e.fromcity || ""),
            stationName: s(e.fromstation || ""),
            showName: s(e.fromstation || e.fromcity || ""),
            stationId: e.fromstationid || ""
          }), e.tocity && (a.busEndCity = {
            id: e.tocityid || 0,
            cityId: 0,
            cityName: s(e.tocity || ""),
            stationName: s(e.tostation || ""),
            showName: s(e.tostation || e.tocity || "")
          }), e.pid && (a.busPid = e.pid), e.fromdate) {
          this.selfData.bdateStr = e.fromdate;
          var n = new wx.tcDate(e.fromdate),
            o = this.dateDiff(e.fromdate, new Date);
          this.setState({
            bshowDate: n.format("MM月DD日"),
            bdiff: o,
            bweek: n.format("ddd")
          })
        }
        var r = this.data.busOtherParams;
        e.supplierCode && (r.supplierCode = e.supplierCode), e.isOffline && (r.isOffline = e.isOffline), this.setState({
          busOtherParams: r
        }), Object.keys(a) && this.setState(a);
        try {
          i._wx.setStorageSync("bus_refid", this.data.wxrefid)
        } catch (t) {}
      }
    }
  },
  shipHasInit: !1,
  sinit: function() {
    var t = this,
      e = this.data.active,
      a = this.data.busActive;
    if (2 == e && 1 == a && !this.shipHasInit) {
      this.shipHasInit = !0, i.shipVm.lines = {}, i.commonVm.getUnionid((function() {
        t.getshipHBInfo()
      }));
      var s = i._wx.getStorageSync("ship_historySelect") || [],
        n = s[0] || {};
      if (n) {
        var o = 1 == n.IsRoundTripTicket;
        this.selfData.ssaleDays = n.PreSaleDays || 30, this.selfData.cycle = i.shipVm.getCycle(n), this.selfData.EnvFlag = n.EnvFlag || "", this.setState({
          sfromCity: n.DepartureCity || n.deCity || "北海",
          stoCity: n.ArriveCity || n.arrCity || "涠洲岛",
          sshowBack: o
        });
        var r = new Date(Date.now() + (i._wx.getStorageSync("serverTimeDiff") || 0)),
          c = y.addDay(0, r).day,
          d = i._wx.getStorageSync("ship_dateStr") || "";
        d && Date.parse(d.replace(/-/g, "/")) >= Date.parse(c.replace(/-/g, "/")) && (this.selfData.sdateStr = d, this.setState({
          sshowDate: y.format(d, "MM月dd日"),
          sweek: y.format(d, "ww"),
          sdiff: this.dateDiff(d, y.format(new Date, "yyyy-MM-dd"))
        }));
        var u = i._wx.getStorageSync("ship_backdateStr") || "";
        if (this.selfData.sdateStr && o && u && Date.parse(u.replace(/-/g, "/")) >= Date.parse(c.replace(/-/g, "/")) && (this.selfData.sBackdate = u, this.setState({
            sshowBackDate: y.format(u, "MM月dd日"),
            sBackweek: y.format(u, "ww"),
            sBackdiff: this.dateDiff(u, y.format(new Date, "yyyy-MM-dd"))
          })), this.selfData.sdateStr ? s[0] || this.setShipLinesCycle("1") : (this.setShipLinesCycle(), this.clearsBackDate("", 2)), !this.selfData.sdateStr) {
          var l = new Date(Date.now() + (i._wx.getStorageSync("serverTimeDiff") || 0)),
            f = y.addDay(0, l).day;
          this.selfData.sdateStr = f, this.setState({
            sshowDate: y.format(f, "MM月dd日"),
            sweek: y.format(f, "ww"),
            sdiff: this.dateDiff(f, y.format(new Date, "yyyy-MM-dd"))
          })
        }
        i.commonVm.execSubFn("initShipSearchHistory")
      } else this.setState({
        sfromCity: "",
        stoCity: "",
        sfromPort: "",
        stoPort: "",
        sshowDate: "",
        sweek: "",
        sdiff: "",
        sshowBack: !1
      })
    }
  },
  setShipLinesCycle: function(t) {
    var s = this;
    return a(e().mark((function a() {
      var n, o, r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, s.getShipLineInfo();
          case 2:
            if (n = e.sent) {
              e.next = 5;
              break
            }
            return e.abrupt("return");
          case 5:
            o = i.shipVm.getCycle(n), s.selfData.cycle = o, s.selfData.ssaleDays = n.PreSaleDays || 30, r = 1 == n.IsRoundTripTicket, s.setState({
              sshowBack: r
            }), !r && s.clearsBackDate("", 2), o.length && s.saveShipHistory(n), !t && s.getLastDate();
          case 9:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  getShipLineInfo: function() {
    var t = this;
    return new Promise((function(e) {
      var a = t.data,
        s = a.sfromCity,
        n = a.sfromPort,
        o = a.stoCity,
        r = a.stoPort,
        c = "".concat(s, "_").concat(n, "_").concat(o, "_").concat(r);
      if (i.shipVm.lines[c]) return e(i.shipVm.lines[c]);
      y.requestData({
        canDowngrade: !0,
        pagePath: "page/home/index/index",
        method: "post",
        url: "https://wx.17u.cn/shipapi/ShipLine/QueryCityLines",
        data: {
          Channel: "WXMobile",
          DepartureCity: s,
          ArriveCity: o
        },
        success: function(t) {
          var e = t.data,
            a = wx.tcUtil.get(e, "Data[0]");
          a && (i.shipVm.lines[c] = a)
        },
        complete: function() {
          e(i.shipVm.lines[c])
        }
      })
    }))
  },
  getLastDate: function() {
    var t = this.selfData.cycle,
      e = (new Date).getDay(),
      a = t.filter((function(t) {
        return t >= e
      }))[0],
      s = y.addDay(0).date;
    try {
      s = a ? y.addDay(a - e).date : y.addDay(1 * t[0] + 7 - e).date
    } catch (t) {}
    this.selfData.sdateStr = y.format(s, "yyyy-MM-dd"), this.setState({
      sshowDate: y.format(s, "MM月dd日"),
      sweek: y.format(s, "ww"),
      sdiff: this.dateDiff(y.format(s, "yyyy-MM-dd"), y.format(new Date, "yyyy-MM-dd"))
    })
  },
  bcalendarHandler: function(t) {
    m("日期选择", "类型:出发"), i.commonVm.ubtEvent("", "汽车票", "日期选择", {
      type: "出发"
    });
    var e = this,
      a = this.busSaleDays.saleBeginDate || y.addDay(0).day,
      s = this.busSaleDays.saleBeginDate || y.addDay(0).day,
      n = y.addDay(1 * this.busSaleDays.canSaleDay - 1 || 0, a, "yyyy-MM-dd").day,
      o = y.addDay(this.normalSaleDays - 1, new Date, "yyyy-MM-dd").day,
      r = n.split("-"),
      c = this.busSaleDays.subscribeDay > 0 ? "今天可提前预约".concat(r[1], "月").concat(r[2], "号之前的汽车票，开售后马上抢票") : this.busSaleDays.saleDay > 0 ? "今天可购买".concat(r[1], "月").concat(r[2], "号之前的汽车票，具体以车站为准") : "暂不支持在线预订，请前往车站购票";
    u.show({
      startDate: a,
      normalEndTime: o,
      endDate: n,
      selectDate: e.selfData.bdateStr,
      basePageUrl: "../../../",
      tipsMessage: c,
      soursePath: "bus",
      halfScreen: "skyline" == this.renderer,
      skylineMode: "skyline" == this.renderer,
      callback: function(t) {
        var a = y.parseDate(t.date),
          i = e.dateDiff(t.date, s),
          n = y.format(a, "MM月dd日");
        e.selfData.bdateStr = t.date, e.setState({
          bshowDate: n,
          bweek: y.format(a, "ww"),
          bdiff: i
        }), e.getBusSplines(), wx.setStorage({
          key: "bus_date",
          data: t.date
        })
      }
    })
  },
  scalendarHandler: function(t) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      if (p("船票日期选择", "类型:出发"), !e.data.sfromCity || !e.data.stoCity) return wx.showModal({
        content: "请先选择出发城市",
        showCancel: !1
      }), !1;
      var t = e.selfData.cycle;
      t.forEach((function(e, a) {
        t[a] = 1 * e
      }));
      var a = e,
        s = new Date,
        i = parseInt(a.selfData.ssaleDays, 10),
        n = y.format(s, "yyyy-MM-dd"),
        o = a.data.sshowBack && a.selfData.sBackdate ? a.selfData.sBackdate : y.addDay(i - 1, s, "yyyy-MM-dd").day,
        r = n.split("-");
      u.show({
        soursePath: "ship",
        startDate: n,
        endDate: o,
        currentDate: a.data.sshowBack && a.selfData.sBackdate ? [a.selfData.sdateStr, o] : [],
        rangeText: a.data.sshowBack ? ["去程", "返程", "去/返"] : [],
        fromCity: a.data.sfromCity,
        toCity: a.data.stoCity,
        selectDate: a.selfData.sBackdate ? "" : a.selfData.sdateStr,
        cycle: t,
        basePageUrl: "../../../",
        tipsMessage: "今天是" + r[1] + "月" + r[2] + "号",
        preSaleDays: a.selfData.ssaleDays,
        halfScreen: "skyline" == e.renderer,
        skylineMode: "skyline" == e.renderer,
        callback: function(t) {
          var e = y.parseDate(t.date),
            s = y.format(e, "MM月dd日");
          a.selfData.sdateStr = t.date, a.setState({
            sshowDate: s,
            sweek: y.format(e, "ww"),
            sdiff: a.dateDiff(t.date, y.format(new Date, "yyyy-MM-dd"))
          }), wx.setStorage({
            key: "ship_dateStr",
            data: t.date
          })
        }
      })
    }))
  },
  shipBackDate: function(t) {
    p("船票日期选择", "类型:返程");
    var e = this.selfData.cycle;
    e.forEach((function(t, a) {
      e[a] = 1 * t
    }));
    var a = this,
      s = new Date,
      i = parseInt(a.selfData.ssaleDays, 10),
      n = y.format(s, "yyyy-MM-dd"),
      o = y.addDay(i - 1, s, "yyyy-MM-dd").day,
      r = n.split("-"),
      c = a.selfData.sdateStr,
      d = a.selfData.sBackdate;
    u.show({
      startDate: c,
      currentDate: [c, d],
      rangeText: ["去程", "返程", "去/返"],
      rangeTipsOne: "请选择返程日期",
      endDate: o,
      soursePath: "ship",
      fromCity: a.data.sfromCity,
      toCity: a.data.stoCity,
      cycle: [0, 1, 2, 3, 4, 5, 6],
      basePageUrl: "../../../",
      tipsMessage: "今天是" + r[1] + "月" + r[2] + "号",
      preSaleDays: a.selfData.ssaleDays,
      isBack: !0,
      halfScreen: "skyline" == this.renderer,
      skylineMode: "skyline" == this.renderer,
      callback: function(t) {
        var e = y.parseDate(t.date),
          s = y.format(e, "MM月dd日");
        a.selfData.sBackdate = t.date, a.setState({
          sshowBackDate: s,
          sBackweek: y.format(e, "ww"),
          sBackdiff: a.dateDiff(t.date, y.format(new Date, "yyyy-MM-dd"))
        }), wx.setStorage({
          key: "ship_backdateStr",
          data: t.date
        })
      }
    })
  },
  clearsBackDate: function(t, e) {
    2 !== e && p("船票日期选择", "类型:删除"), this.selfData.sBackdate = "", this.setState({
      sshowBackDate: "",
      sBackweek: "",
      sBackdiff: ""
    });
    try {
      wx.removeStorage({
        key: "ship_backdateStr"
      })
    } catch (t) {}
  },
  sCityHandler: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      var e = t;
      r.globalData.shipCityCallback1 = function(t) {
        console.log(t), e.saveShipHistory(t), t.ShipCycle = t.ShipCycle.split(";");
        var a;
        a = t.ShipCycle && 0 != t.ShipCycle.length ? 1 == t.ShipCycle.length && 0 == t.ShipCycle[0] ? ["0", "1", "2", "3", "4", "5", "6"] : t.ShipCycle.map((function(t) {
          return 7 == t ? "0" : t + ""
        })) : [], t.ShipCycle = a, e.selfData.ssaleDays = t.PreSaleDays || "", e.selfData.cycle = t.ShipCycle, e.selfData.EnvFlag = t.EnvFlag, e.setState({
          sfromCity: t.DepartureCity || t.deCity,
          stoCity: t.ArriveCity || t.arrCity,
          sfromPort: t.ShowDepartPort || "",
          stoPort: t.ShowArrivePort || "",
          sshowBack: 1 == t.IsRoundTripTicket
        });
        var s = e.data,
          n = s.sfromCity,
          o = s.sfromPort,
          r = s.stoCity,
          c = s.stoPort,
          d = "".concat(n, "_").concat(o, "_").concat(r, "_").concat(c);
        i.shipVm.lines[d] = t, 1 == t.IsRoundTripTicket && (e.data.shipLineFilter["".concat(e.data.sfromCity, "_").concat(e.data.stoCity)] ? e.setState({
          linetip: !1
        }) : e.setState({
          linetip: !0
        })), 1 != t.IsRoundTripTicket && e.clearsBackDate("", 2), e.getLastDate()
      }, p("航线选择", "类型:航线选择");
      var a = "https://wx.17u.cn/shipnew/h5/?#/Function/LineCategory/Index?type=domestic&title=全部航线&name=".concat(e.data.sfromCity || "", "-").concat(e.data.stoCity || "", "&platform=tcelWeappHome&refid=").concat(t.data.wxrefid || r.globalData.wxrefid || "");
      wx.navigateTo({
        url: "/page/home/webview/webview?needwrap=1&src=".concat(encodeURIComponent(a), "&isSocket=tc_ship&newWay=1")
      })
    }))
  },
  saveBusHistory: function(t) {
    var e = i._wx.getStorageSync("bus_historySelect") || [],
      a = t,
      s = e.filter((function(t) {
        return !(t && t.Name == a.Name)
      }));
    s.unshift(a), s.length > 6 && (s.length = 6), i._wx.setStorageSync("bus_historySelect", s)
  },
  saveShipHistory: function(t) {
    var e = i._wx.getStorageSync("ship_historySelect") || [],
      a = t,
      s = e.filter((function(t) {
        if (a.DepartureCity && a.ArriveCity) return !(t && t.ArriveCity == a.ArriveCity && t.DepartureCity == a.DepartureCity)
      }));
    s.unshift(a), s.length > 4 && (s.length = 4), i._wx.setStorageSync("ship_historySelect", s)
  },
  bsetSwap: function() {
    this.setState({
      rotate: this.data.rotate - 180,
      busMove: !0
    }), clearTimeout(t);
    var t = setTimeout(a(e().mark((function t() {
      var a, s, n;
      return e().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            if (0 != (a = this.data).busActive) {
              t.next = 12;
              break
            }
            return m("城市选择", "类型:互换"), i.commonVm.ubtEvent("", "汽车票", "城市选择", {
              type: "互换"
            }), s = this.data.busEndCity || "", n = this.data.busStartCity || "", this.setState({
              busStartCity: s,
              busEndCity: n,
              busMove: !1
            }), i.busVm.setStorage({
              busStartCity: s,
              busEndCity: n
            }), t.next = 8, this.dateLogic();
          case 8:
            this.getBusSaleDay(), this.getBusSplines(), t.next = 13;
            break;
          case 12:
            1 == a.busActive && (p("航线选择", "类型:互换"), this.setState({
              sfromCity: a.stoCity,
              stoCity: a.sfromCity,
              sfromPort: a.stoPort,
              stoPort: a.sfromPort,
              busMove: !1
            }), this.setShipLinesCycle());
          case 13:
          case "end":
            return t.stop()
        }
      }), t, this)
    }))).bind(this), 300)
  },
  bsetSearch: function(t) {
    var e = this;
    getApp().syncIgnoreDo(this, (function() {
      (0, o.reportAdInfo)({
        url: "page/home/index/index?tab=2"
      });
      var t = e.data,
        a = t.busStartCity,
        s = t.busEndCity,
        n = t.busPid,
        c = t.busOtherParams;
      if (!a || a && !a.cityName) return wx.showToast({
        title: "请选择出发地后再进行查询",
        icon: "none"
      });
      if (!s || s && !s.cityName) return wx.showToast({
        title: "请选择到达地后再进行查询",
        icon: "none"
      });
      encodeURIComponent;
      var d = "",
        u = i._wx.getStorageSync("bus_refid") || 0,
        y = (r.globalData.locationInfo || {}).Id || "无";
      m("查询", "出发城市:" + a.cityName + "^到达城市:" + s.cityName + "^出发日期:" + e.selfData.bdateStr + "^refid:" + u + "^定位城市:" + y, !0);
      var l = "";
      try {
        var f = r.globalData.locationInfo || {},
          h = f.Id,
          p = f.Name,
          b = a.cityName,
          S = a.stationName,
          w = s.cityName,
          g = s.stationName;
        l = "出发城市:".concat(b || "", "^到达城市:").concat(w || "", "^出发日期:").concat(e.selfData.bdateStr, "^refid:").concat(u, "^定位城市:").concat(h, "^定位城市:").concat(p, "^出发点:").concat(S || b || "", "^到达点:").concat(g || w || ""), m("汽车出行查询", l, !0);
        var D = {
          startCity: b,
          endCity: w,
          startDate: e.selfData.bdateStr,
          locCityId: h
        };
        i.commonVm.ubtEvent("", "汽车票", "查询", D)
      } catch (a) {}
      try {
        m("汽车票查询监控", "出发城市:".concat(JSON.stringify(a), "^到达城市:").concat(JSON.stringify(s)), !0)
      } catch (a) {}
      var v = a.cityName || "",
        C = a.id || "",
        I = (a.cityId, a.stationName || ""),
        k = a.stationId || "",
        x = s.cityName || "",
        B = s.id || "",
        T = (s.cityId, s.stationName || ""),
        N = s.stationId || "",
        _ = e.selfData.bdateStr || "",
        M = n || "",
        E = r.globalData.wxrefid || "",
        P = e.innerRefId || "",
        A = c.supplierCode || "",
        H = c.isOffline || "";
      if (a.tabIndex && s.tabIndex && a.tabIndex === s.tabIndex)({
        productType: a.tabIndex
      });
      else {
        var L = {
          "scenery-scenery": 1,
          "flight-flight": 2,
          "cross-cross": 3
        } ["".concat(a.businessType, "-").concat(s.businessType)];
        L && {
          productType: L
        }
      }
      d = "/page/newbus/src/pages/book1/book1", d += "?fromcity=".concat(v, "&tocity=").concat(x, "&date=").concat(_, "&fromstation=").concat(I, "&fromstationid=").concat(k, "&tostation=").concat(T, "&tostationid=").concat(N, "&pid=").concat(M, "&bfCityId=").concat(C, "&btCityId=").concat(B, "&crossSource=&wxrefid=").concat(E, "&innerRefId=").concat(P), d += "&depCityId=".concat(a.cityId || "", "&desCityId=").concat(s.cityId || "", "&depFromProjectId=").concat(a.projectId || 0, "&projectSource=bus");
      var V = A ? "&supplierCode=".concat(A) : "";
      if (d += V += H ? "&isOffline=".concat(H) : "", "pickup" == a.newType) {
        var U = {
          depType: a.newType || "",
          depPoiId: a.poiId || "",
          depAddress: encodeURIComponent(a.address || ""),
          depFullAddress: encodeURIComponent(a.fullAddress || ""),
          depLon: a.latitude || "",
          depLat: a.longitude || "",
          depPrefectureLevelCityTcId: a.prefectureLevelCityTcId || ""
        };
        d += "&" + wx.tcUtil.JsonToQuery(U)
      }
      if ("pickup" == s.newType) {
        var F = {
          desType: s.newType || "",
          desPoiId: s.poiId || "",
          desAddress: encodeURIComponent(s.address || ""),
          desFullAddress: encodeURIComponent(s.fullAddress || ""),
          desLon: s.latitude || "",
          desLat: s.longitude || "",
          desPrefectureLevelCityTcId: s.prefectureLevelCityTcId || ""
        };
        d += "&" + wx.tcUtil.JsonToQuery(F)
      }
      wx.navigateTo({
        url: d
      }), console.log(d), e.setBusSearchList()
    }))
  },
  setBusSearchList: function() {
    var t = this.data,
      e = t.busStartCity,
      a = t.busEndCity,
      s = t.busSearchHistory;
    if (!(e.businessType && "station" != e.businessType || a.businessType && "station" != a.businessType)) {
      var n = s.list,
        o = "".concat(e.showName, "-").concat(a.showName);
      if (!n.filter((function(t) {
          return t && t.title == o
        })).length) {
        var r = {
          title: o,
          data: {
            busStartCity: e,
            busEndCity: a
          }
        };
        n.unshift(r), n.length > 10 && (n.length = 10), i._wx.setStorageSync(s.lskey, n), this.setState({
          busSearchHistory: s
        })
      }
    }
  },
  clickBusSearchHistory: function(t) {
    var e = t.detail.index || 0,
      a = this.data.busSearchHistory,
      s = a.list[e];
    if (s && s.data) {
      this.setState(s.data);
      var n = s.data,
        o = n.busStartCity,
        r = n.busEndCity;
      i.busVm.setStorage({
        busStartCity: o,
        busEndCity: r
      }), this.tcTrackEvent("", "汽车票", "首页历史记录", "^线路:".concat(s.title, "^")), i.commonVm.ubtEvent("", "汽车票", "首页历史记录", {
        content: s.title
      }), this.bsetSearch(2), a.list.splice(e, 1), this.setState({
        busSearchHistory: a
      }), this.setBusSearchList()
    } - 1 == e && (a.list = [], this.setState({
      busSearchHistory: a
    }), i._wx.setStorageSync(a.lskey, []), i.commonVm.ubtEvent("", "汽车票", "首页历史记录", {
      content: "清除历史"
    }))
  },
  ssetSearch: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      (0, o.reportAdInfo)({
        url: "page/home/index/index?tab=4"
      });
      var e = t.data;
      if (e.sfromCity) {
        try {
          d.newEv({
            pagename: h,
            productCode: 2e3,
            category: "微信同程入口-首页-小程序",
            action: "船票",
            label: "查询",
            value: "出发城市:" + e.sfromCity + "^到达城市:" + e.stoCity + "^出发日期:" + t.selfData.sdateStr + "^^openid:^",
            immediately: 1
          })
        } catch (v) {}
        var a = 7 == t.selfData.cycle.length ? "0" : t.selfData.cycle.join(",");
        a = 7 != t.selfData.cycle.length ? a.replace("0", "7") : a;
        var s = t.data,
          n = s.sfromCity,
          r = s.sfromPort,
          c = s.stoCity,
          u = s.stoPort,
          y = "".concat(n, "_").concat(r, "_").concat(c, "_").concat(u),
          l = i.shipVm.lines[y] || {},
          f = l.ShowDepartPortId || "",
          m = l.ShowArrivePortId || "";
        if (!f && !m) {
          var p, b = "".concat(c, "_").concat(u, "_").concat(n, "_").concat(r),
            S = i.shipVm.lines[b] || {},
            w = S.ShowDepartPortId || "",
            g = S.ShowArrivePortId || "";
          (w || g) && (f = (p = [g, w])[0], m = p[1])
        }
        t.data.sshowBack && t.selfData.sBackdate && (f = m = "");
        var D, v = encodeURIComponent;
        D = "https://wx.17u.cn/shipnew/h5/?#/Views/List/Index?start=".concat(t.selfData.sdateStr, "&end=").concat(t.selfData.sBackdate, "&from=").concat(v(t.data.sfromCity), "&to=").concat(v(t.data.stoCity), "&toPort=").concat(v(m), "&fromPort=").concat(v(f), "&refresh=1"), console.log(D);
        var C = "/page/home/webview/webview?needwrap=1&src=".concat(v(D), "&isSocket=tc_ship&newWay=1");
        wx.navigateTo({
          url: C
        }), i.commonVm.execSubFn("setShipSearchHistory", f, m)
      } else wx.showModal({
        title: "温馨提示",
        content: "请先选择航线和出发日期",
        showCancel: !1
      })
    }))
  },
  dateDiff: function(t, e) {
    var a, s, i, n;
    return t = y.format(t, "yyyy-MM-dd"), e = y.format(e, "yyyy-MM-dd"), a = t.split("-"), s = new Date(a[0], a[1] - 1, a[2]), a = e.split("-"), i = new Date(a[0], a[1] - 1, a[2]), n = parseInt(Math.abs(s - i) / 1e3 / 60 / 60 / 24), s - i >= 0 ? 0 === n ? "今天" : 1 === n ? "明天" : 2 === n ? "后天" : "" : ""
  },
  getBusSaleDay: function() {
    var t = this,
      e = this.data.busStartCity || {},
      a = this.data.busEndCity || {};
    y.requestData({
      canDowngrade: !0,
      pagePath: "page/home/index/index",
      url: l.busGetSaleDay,
      data: JSON.stringify({
        departure: e.cityName || "",
        destination: a.cityName || "",
        dptStationId: e.stationId || "",
        arrStationId: a.stationId || ""
      }),
      method: "POST",
      header: {
        "Content-Type": "application/json"
      },
      success: function(e) {
        var a = e.data;
        if (a.header && a.header.isSuccess) {
          t.busSaleDays = a.body, t.normalSaleDays = parseInt(a.body.saleDay);
          try {
            i._wx.setStorageSync("busSaleDays", t.busSaleDays), i._wx.setStorageSync("busNormalSaleDays", parseInt(a.body.saleDay))
          } catch (t) {}
          console.log("***********6-24判断用户是线上还是线下切客"), t.getBusSellType()
        }
      }
    })
  },
  toNewBusCity: function(t) {
    var e = this.data.busStartCity || {},
      a = this.data.busEndCity || {},
      n = i.busVm.getLocCity().str,
      o = {},
      r = {};
    "pickup" == e.newType && (o = {
      poiId: e.poiId || "",
      address: e.address || "",
      fullAddress: e.fullAddress || "",
      longitude: e.latitude || "",
      latitude: e.longitude || "",
      prefectureLevelCityTcId: e.prefectureLevelCityTcId || ""
    }), "pickup" == a.newType && (r = {
      poiId: a.poiId || "",
      address: a.address || "",
      fullAddress: a.fullAddress || "",
      longitude: a.latitude || "",
      latitude: a.longitude || "",
      prefectureLevelCityTcId: a.prefectureLevelCityTcId || ""
    });
    var c = "https://wx.17u.cn/beidou/busCitySelection/?m=1#/?mode=".concat(t, "&locCity=").concat(n, "&depCity=").concat(encodeURIComponent(JSON.stringify(s({
      id: e.cityId || 0,
      cityId: e.id || 0,
      city: e.cityName || "",
      siteId: e.stationId || 0,
      site: e.stationName || "",
      type: e.newType || ""
    }, o))), "&desCity=").concat(encodeURIComponent(JSON.stringify(s({
      id: a.cityId || 0,
      cityId: a.id || 0,
      city: a.cityName || "",
      siteId: a.stationId || 0,
      site: a.stationName || "",
      type: a.newType || ""
    }, r))));
    console.log(c), c = "/page/bus/app/views/webview/index?src=".concat(encodeURIComponent(c)), wx.navigateTo({
      url: c
    });
    try {
      var d = "dep" == t ? e : a;
      i.commonVm.ubtEvent("", "汽车票", "城市选择", "^类型:".concat("dep" == t ? "出发" : "到达", "^城市名称:").concat(d.cityName, "^填充关键字:").concat(d.showName, "^h5"));
      var u = "dep" == t ? "出发" : "到达";
      i.commonVm.ubtEvent("", "汽车票", "城市选择", {
        type: u,
        cityName: d.cityName,
        showName: d.showName
      })
    } catch (t) {}
    return !0
  },
  toBusStartCity: function() {
    this.toNewBusCity("dep")
  },
  toBusEndCity: function() {
    this.toNewBusCity("des")
  },
  toBusCalendar: function() {
    var t = this;
    getApp().syncIgnoreDo(this, (function() {
      t.bcalendarHandler()
    }))
  },
  busSellTypeHash: {},
  getBusSellType: function() {
    var t = this,
      e = this.data,
      a = e.busStartCity,
      s = e.wxrefid,
      n = a.cityName,
      o = a.stationName,
      r = "".concat(n, "_").concat(o);
    o && y.requestData({
      canDowngrade: !0,
      pagePath: "page/home/index/index",
      method: "POST",
      url: "https://wx.17u.cn/homemarketapi/bussearch/GetBusSellType",
      data: {
        departure: n,
        dptStation: o,
        refId: s
      },
      success: function(e) {
        var a = e.data;
        if (t.busSellTypeHash[r] = ((a || {}).Data || {}).sellType, 2 == t.busSellTypeHash[r]) {
          var s = t.busSaleDays;
          s.subscribeDay = 0, s.canSaleDay = s.saleDay, t.busSaleDays = s, console.log("6-24线下切客售卖日期信息：", t.busSaleDays);
          try {
            i._wx.setStorageSync("busSaleDays", t.busSaleDays), i._wx.setStorageSync("busNormalSaleDays", parseInt(t.busSaleDays.saleDay))
          } catch (a) {}
        }
      }
    })
  },
  getBusSplines: function() {},
  getBusHBInfo: function() {
    var t = this,
      e = "bus_couponremindv3";
    i.commonVm.ajax4({
      data: {
        method: e
      },
      success: function(a) {
        var s = a.data,
          n = wx.tcUtil.get(s, "Data.".concat(e), {}),
          o = {
            amount: n.MaxPrice || 0,
            count: n.Count || 0,
            list: n.List || [],
            click: !1,
            show: !1
          };
        o.txt && (o.txt = "<div class='flex'>".concat(o.txt, "</div>")), t.setState({
          busHBInfo: o
        });
        var r = o.count ? "有" : o.url ? "无" : "";
        r && t.tcTrackEvent("", "汽车票", "红包入口", "^曝光^".concat(r, "红包^")), r && i.commonVm.ubtEvent("", "汽车票", "红包入口", {
          event: "曝光",
          hb: "".concat(r, "红包")
        })
      }
    })
  },
  getBusHBList: function() {
    var t = this;
    i.commonVm.ajax4({
      data: {
        method: "bus_couponlistv3"
      },
      success: function(e) {
        var a = e.data,
          s = t.data.busHBInfo;
        s.list = wx.tcUtil.get(a, "Data.bus_couponlistv3.goodsInfo", []), s.list && s.list.length > 0 && (s.show = !0, t.setState({
          busHBInfo: s
        })), console.log("汽车票红包弹层_曝光"), t.tcTrackEvent("微信同程入口-首页-小程序", "汽车票", "红包弹窗", "^曝光^")
      }
    })
  },
  busCouponBtn: function() {
    var t = this.data.busHBInfo;
    t.count ? (this.getBusHBList(), this.tcTrackEvent("", "汽车票", "红包入口", "^点击^有红包^"), i.commonVm.ubtEvent("", "汽车票", "红包入口", {
      event: "点击",
      hb: "有红包"
    })) : (t.click = !0, wx.navigateTo({
      url: t.url
    }), this.tcTrackEvent("", "汽车票", "红包入口", "^点击^无红包^"), i.commonVm.ubtEvent("", "汽车票", "红包入口", {
      event: "点击",
      hb: "无红包"
    })), this.setState({
      busHBInfo: t
    })
  },
  closeBusCoupon: function() {
    console.log("汽车票红包弹层_关闭"), this.setState({
      "busHBInfo.show": !1
    }), this.tcTrackEvent("", "汽车票", "红包弹窗", "^关闭^")
  },
  jumpBusUse: function() {
    console.log("汽车票红包弹层_去使用"), this.setState({
      "busHBInfo.show": !1
    }), this.tcTrackEvent("微信同程入口-首页-小程序", "汽车票", "红包弹窗", "^点击^按钮文案：去使用^")
  },
  jumpBusDouble: function() {
    var t = this.data.busHBInfo;
    console.log("汽车票红包弹层_去翻倍"), this.setState({
      "busHBInfo.show": !1
    }), this.tcTrackEvent("微信同程入口-首页-小程序", "汽车票", "红包弹窗", "^点击^按钮文案：去翻倍^"), wx.navigateTo({
      url: t.url
    })
  },
  busBargainimage: function() {
    var t = this;
    i.commonVm.ajax4({
      data: {
        method: "bus_bargainimage"
      },
      success: function(e) {
        var a = e.data,
          s = y.getJSON(a, "Data.bus_bargainimage") || "";
        t.setState({
          busBargainimage: s
        })
      }
    })
  },
  getBusFloatIcon: function() {
    var t = this;
    i.commonVm.ajax4({
      alone: !0,
      data: {
        method: "floaticon",
        projectId: "30"
      },
      success: function(e) {
        var a = e.data,
          s = t.data.busFloatIcon,
          i = wx.tcUtil.get(a, "Data.floaticon", {});
        s.img = i.IconUrl || "", s.url = i.RedirectUrl || "", s._info = i, t.setState({
          busFloatIcon: s
        }), s.img && t.tcTrackEvent("", "汽车票", "右侧悬浮入口", "^名称:".concat(i.Title, "^类型:显示^人群名:").concat(i.CrowdName, "^场景:").concat(i.SceneId, "^"))
      }
    })
  },
  clickBusFloatIcon: function() {
    var t = this.data.busFloatIcon,
      e = t.state,
      a = t.url,
      s = t._info;
    2 !== e && (wx.homeUtil.navigateTo({
      url: a
    }), this.tcTrackEvent("", "汽车票", "右侧悬浮入口", "^名称:".concat(s.Title, "^类型:点击^人群名:").concat(s.CrowdName, "^场景:").concat(s.SceneId, "^")))
  }
});