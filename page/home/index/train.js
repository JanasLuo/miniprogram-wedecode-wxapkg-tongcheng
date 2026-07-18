var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  a = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  n = t(require("../../../util/util")),
  i = (require("../../../util/encrypt"), require("../../../util/common")),
  o = require("./store/train"),
  r = require("./util/index"),
  c = require("./store/index"),
  s = require("../../flightcommon/homeEvent/flightEV.js").wkev("首页", "0"),
  l = (getApp(), "");
try {
  l = wx.tcUtil.get
} catch (t) {
  (0, i.ev)("page/home/index/index", 2e3, "tcutil", t, "小程序公共监控上报", "微信前端js报错")
}
module.exports = {
  data: {
    trainFloatIcon: {
      t: "",
      state: 1,
      img: "",
      url: ""
    },
    trainHBInfo: {
      type: 1,
      amount: 0,
      count: 0,
      list: [],
      url: "",
      click: !1,
      show: !1
    },
    trainRecommend: null,
    trainRecommendAB: "Z",
    trainSelectACBArr: [],
    trainPassengerObj: {
      show: !1,
      list: [1, 0]
    },
    isCostSavingTask: !1,
    train12306Status: {},
    showTrainHomeSignTask: !1,
    trainViewportAB: "",
    trainViewportMsg: "",
    hideTrainViewport: !1
  },
  onLoad: function(t) {
    var a = this;
    l = wx.tcUtil.get, o.vm.loadOptions = t, o.vm.getParent = function() {
      return a
    }
  },
  onShow: function() {
    this.data.trainHBInfo.click && this.getTrainHBInfo()
  },
  trainOnshowHandler: function() {
    this.get12306LoginStatus()
  },
  onPullDownRefresh: function() {
    0 == this.data.active && this.getTrainHBInfo()
  },
  onPageScroll: function() {
    var t = this,
      a = this.data,
      e = a.active,
      n = a.trainFloatIcon,
      i = n.img,
      o = n.state,
      r = n.t;
    0 == e && i && (1 === o && (n.state = 2, this.setState({
      trainFloatIcon: n
    })), clearTimeout(r), n.t = setTimeout((function() {
      n.state = 1, t.setState({
        trainFloatIcon: n
      })
    }), 1e3))
  },
  trainTabEvent: function() {
    var t = this;
    return e(a().mark((function e() {
      var n, i, s;
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            try {
              n = c.commonVm.getEntrance(), i = 0, !o.vm.appStartTime && getApp().appStartTime && (o.vm.appStartTime = 2 === n ? getApp().appStartTime : Date.now(), i = Date.now() - getApp().appStartTime), c.hotelVm.trace("train_4", {
                e: n,
                d: i
              })
            } catch (t) {}
            try {
              (s = t.data.trainOperationList || []).length > 5 ? s = s.slice(0, 5) : s.length < 5 && (s = []), t.setState({
                trainOperationList: s
              }), (0, r.getUnionid)((function() {
                t.getTrainOperation(), c.commonVm.execSubFn("getUnpaidOrder", {
                  active: 0
                }), c.commonVm.execSubFn("getTrainOpe"), c.commonVm.execSubFn("getTrainCrowd")
              }))
            } catch (t) {}
          case 2:
          case "end":
            return a.stop()
        }
      }), e)
    })))()
  },
  hasClickTrain: !1,
  trainSearchInfo: {},
  flightSearchInfo: {},
  resetflightcity: function() {
    if (this.trainSearchInfo.goCity) {
      var t = getApp().globalData.flight,
        a = t.store,
        e = t.methods,
        i = t.storage;
      a.goCity = JSON.parse(JSON.stringify(this.trainSearchInfo.goCity)), a.backCity = JSON.parse(JSON.stringify(this.trainSearchInfo.backCity)), a.sDTime = this.trainSearchInfo.sDTime, a.sDTimeFull = this.trainSearchInfo.sDTimeFull, a.nDay = this.trainSearchInfo.nDay, a.bcDate = this.trainSearchInfo.bcDate, this.trainSearchInfo = {}, this.setState({
        goCity: a.goCity,
        backCity: a.backCity,
        sDTime: a.sDTime,
        sDTimeFull: a.sDTimeFull,
        nDay: a.nDay
      }), this.selfData.bcDate = a.bcDate, i.goCity = a.goCity, i.backCity = a.backCity, i.sDTime = a.sDTime, i.sDTimeFull = a.sDTimeFull, i.nDay = a.nDay, i.bcDate = a.bcDate, e.setStorage(), this.getStartCityTime();
      var o = n.default.format(new Date, "yyyy-MM-dd"),
        r = wx.tcDate(a.sDTimeFull).format("ddd"),
        c = wx.tcDate().format("ddd");
      s("国内搜索", "0_4", "查询数据加载", "0_4_6", "起抵城市:".concat(a.goCity.CityCode || "", "-").concat(a.backCity.CityCode || "", "^查询日期:").concat(a.sDTimeFull).concat(r, "^当前日期:").concat(o).concat(c, "^类型:6^分流:"))
    }
  },
  setFlightCity: function() {
    var t = this,
      a = o.vm.getData(),
      e = a.trainStartCity,
      i = a.trainEndCity,
      r = a.trainStartDate;
    this.getFlightCity(e.jumpName, i.jumpName).then((function(a) {
      var e = 0 == a[0].city.searchBoxType ? a[0].city : a[1].city;
      e = {
        type: 1,
        CityCode: e.code,
        CityCodeReal: e.cityCode,
        CityName: e.name || "",
        PortCode: e.airPortCode,
        PortName: "",
        CountryName: "",
        hasAirPort: e.hasAirPort,
        countAirport: e.countAirport,
        nameType: e.nameType,
        ShowName: e.name || ""
      };
      var i = 1 == a[0].city.searchBoxType ? a[0].city : a[1].city;
      i = {
        type: 1,
        CityCode: i.code,
        CityCodeReal: i.cityCode,
        CityName: i.name || "",
        PortCode: i.airPortCode,
        PortName: "",
        CountryName: "",
        hasAirPort: i.hasAirPort,
        countAirport: i.countAirport,
        nameType: i.nameType,
        ShowName: i.name || ""
      };
      var o = n.default.format(new Date(r.time), "MM月dd日"),
        c = n.default.format(new Date(r.time), "yyyy-MM-dd"),
        s = n.default.nearDay(r.time),
        l = c;
      t.trainSearchInfo = {
        goCity: e,
        backCity: i,
        sDTime: o,
        sDTimeFull: c,
        nDay: s,
        bcDate: l
      }
    })).catch((function(t) {}))
  },
  getFlightCity: function(t, a) {
    return new Promise((function(e, i) {
      n.default.unionidHttps({
        canDowngrade: !0,
        notMust: !0,
        pagePath: "page/home/index/index",
        method: "POST",
        url: "https://wx.17u.cn/homeapi/flightsearch/searchdropdown",
        data: {
          keyword: t + "到" + a,
          lat: "",
          lon: "",
          plat: 5,
          resTp: 1,
          resCityTp: 1,
          locCId: "",
          pgPath: "/flight/homepage",
          isFromTo: !0
        },
        success: function(t) {
          var a = t.data,
            n = ((a || {}).Data || {}).tl || [];
          if (n.length) {
            var o = n.filter((function(t) {
              return t.city && 0 == t.city.nameType
            }));
            2 == o.length ? e(o) : i(o)
          } else i(a)
        },
        fail: function(t) {
          i(t)
        }
      })
    }))
  },
  resetTrainCity: function() {
    var t, a;
    if (null !== (t = this.flightSearchInfo.startCity) && void 0 !== t && t.cityId && null !== (a = this.flightSearchInfo.endCity) && void 0 !== a && a.cityId) {
      var e = getApp().globalData.homeTrain;
      null != e && e.setCityDate(this.flightSearchInfo), this.flightSearchInfo = {}
    }
  },
  setTrainCityFromFlightSearch: function(t, a, e) {
    var i = this;
    if (this.flightSearchInfo = {}, 0 == (null == t ? void 0 : t.nameType) && 0 == (null == a ? void 0 : a.nameType)) {
      var r = o.vm.getData(),
        c = r.trainStartCity,
        s = r.trainEndCity;
      (null == t ? void 0 : t.CityName) && (null == a ? void 0 : a.CityName) && ((null == c ? void 0 : c.cityName) != t.CityName || (null == s ? void 0 : s.cityName) != a.CityName) && n.default.unionidHttps({
        method: "POST",
        url: "https://wx.17u.cn/homeapi/trainsearch/querytraindropdownlist",
        data: {
          service: "querycity",
          putIn: t.CityName + "到" + a.CityName,
          locCId: "",
          resTp: 1,
          plat: 5,
          pgPath: "/train/homepage",
          version: 367,
          departCityId: (null == c ? void 0 : c.cityId) || "",
          isMultiTrip: 0
        },
        canDomainDemotion: !0,
        success: function(t) {
          var a = t.data,
            n = l(a, "Data.recommends", {});
          if (n.showName && n.depart && n.dest) {
            var o = n.depart,
              r = n.dest;
            i.flightSearchInfo.startCity = {
              showName: o.city || "",
              jumpName: o.city || "",
              cityName: o.city || "",
              cityId: o.cityId || "",
              id: o.cityId || "",
              type: o.type || "",
              bizType: o.bizType || "",
              pinyin: o.pinyin || ""
            }, i.flightSearchInfo.endCity = {
              showName: r.city || "",
              jumpName: r.city || "",
              cityName: r.city || "",
              cityId: r.cityId || "",
              id: r.cityId || "",
              type: r.type || "",
              bizType: r.bizType || "",
              pinyin: r.pinyin || ""
            }, i.flightSearchInfo.date = e
          }
        }
      })
    }
  },
  getTrainHBInfo: function() {
    var t = this;
    return e(a().mark((function e() {
      return a().wrap((function(a) {
        for (;;) switch (a.prev = a.next) {
          case 0:
            c.commonVm.ajax4({
              alone: !0,
              data: {
                method: "train_couponremind"
              },
              success: function(a) {
                var e = a.data,
                  n = l(e, "Data.train_couponremind", {}),
                  i = "";
                n.AllowTransferCount && "A" != n.AbVer ? i = '您有<span style="color:#ff5548;">'.concat(n.AllowTransferCount, "</span>张代金券可赠送给好友，点击查看") : n.Count && n.Amount ? i = '您有<span style="color:#ff5548;">'.concat(n.Count, '</span>张代金券，今日下单最高省<span style="color:#ff5548;">').concat(n.Amount, "</span>元") : n.HtmlText && (i = n.HtmlText), i && (i = '\n            <div style="display: -webkit-flex; display: flex; justify-content: center; align-items: center; line-height: 1; font-size: 13px;">\n              <img src="https://file.40017.cn/touchweixinqq/wxapp/img/home/icon_homehotelhb.png" style="width: 13px; height: 15px;" >\n              <div style="padding: 0 5px; display: flex;">'.concat(i, '</div>\n              <img src="https://file.40017.cn/touchweixinqq/wxapp/img/home/arrow_gray.png" style="width: 5px; height: 9px;">\n            </div>'));
                var o = {
                  type: 2,
                  amount: n.Amount || 0,
                  count: n.Count || 0,
                  AllowTransferCount: n.AllowTransferCount || 0,
                  TransferUrl: n.TransferUrl || 0,
                  list: [],
                  txt: i,
                  url: n.ReceiveLink || "",
                  click: !1,
                  show: !1,
                  abVer: n.AbVer || "Z"
                };
                t.setState({
                  trainHBInfo: o
                });
                var r = o.count ? "有" : o.url ? "无" : "";
                r && (t.tcTrackEvent("", "火车票", "红包入口", "^曝光^".concat(r, "红包^")), t.tcTrackEvent("", "火车票", "券模块", "^曝光^ab:".concat(o.abVer, "^"))), n.AllowTransferCount && t.tcTrackEvent("", "火车票", "红包入口", "^曝光^可赠券")
              }
            });
          case 1:
          case "end":
            return a.stop()
        }
      }), e)
    })))()
  },
  getTrainHBList: function() {
    var t = this;
    c.commonVm.ajax4({
      data: {
        method: "train_couponlistv2"
      },
      success: function(a) {
        var e = a.data,
          n = t.data.trainHBInfo,
          i = l(e, "Data.train_couponlistv2", {});
        n.list = i.couponList || [], n.list.forEach((function(t) {
          t._font2 = new String(t.ReduceCost || "").length >= 4 ? "2" : ""
        })), n.expandAmountMax = i.expandAmountMax, n.expandUrl = i.expandUrl, n.show = !0, t.setState({
          trainHBInfo: n
        });
        var o = i.expandUrl ? "是" : "否";
        c.commonVm.ubtEvent("", "火车票", "红包弹框", "^曝光^红包弹框^是否有膨胀红包:".concat(o, "^"))
      }
    })
  },
  getTrainFloatIcon: function() {
    var t = this;
    c.commonVm.ajax4({
      alone: !0,
      data: {
        method: "floaticon",
        projectId: "10"
      },
      success: function(a) {
        var e = a.data,
          n = t.data.trainFloatIcon,
          i = l(e, "Data.floaticon", {});
        n.img = i.IconUrl || "", n.url = i.RedirectUrl || "", n._info = i, t.setState({
          trainFloatIcon: n
        }), n.img && t.tcTrackEvent("", "火车票", "右侧悬浮入口", "^名称:".concat(i.Title, "^类型:显示^人群名:").concat(i.CrowdName, "^场景:").concat(i.SceneId, "^"))
      }
    })
  },
  clickTrainFloatIcon: function() {
    var t = this.data.trainFloatIcon,
      a = t.state,
      e = t.url,
      n = t._info;
    2 !== a && (wx.homeUtil.navigateTo({
      url: e
    }), this.tcTrackEvent("", "火车票", "右侧悬浮入口", "^名称:".concat(n.Title, "^类型:点击^人群名:").concat(n.CrowdName, "^场景:").concat(n.SceneId, "^")))
  },
  hideTrainHB: function() {
    this.setState({
      "trainHBInfo.show": !1
    })
  },
  clickTrainPerson: function() {
    this.setState({
      trainPassengerObj: {
        show: !0,
        list: this.data.trainSelectACBArr.length > 0 ? this.data.trainSelectACBArr : this.data.trainPassengerObj.list
      }
    })
  },
  confirmTrainPeopleNum: function(t) {
    console.log(t.detail);
    var a = t.detail || {},
      e = a.list,
      n = void 0 === e ? [] : e;
    a.isCancel ? this.setState({
      "trainPassengerObj.show": !1
    }) : this.setState({
      trainSelectACBArr: n
    })
  },
  costsavingtaskInfo: function(t) {
    t && t.detail && 0 == this.data.active && this.setState({
      isCostSavingTask: !!t.detail.value
    })
  },
  getTrainRecommend: function() {
    var t = this;
    if (this.data.newHome) {
      var n, i = "20260416_daichuxingjiaocha";
      c.commonVm.ajax4({
        data: {
          method: "train_hotelusecarrecommend"
        },
        complete: (n = e(a().mark((function e(n) {
          var r, s, l;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                if (r = wx.tcUtil.get(n, "data.Data.train_hotelusecarrecommend", null), s = "Z", a.t0 = r && (r.hotelurl || r.carurl || r.hotelurlB || r.carurlB), !a.t0) {
                  a.next = 6;
                  break
                }
                return a.next = 5, o.vm.getABfromKey(i);
              case 5:
                s = a.sent;
              case 6:
                if (!r || "A" != s || r.hotelurl || r.carurl || (r = null), !r || "A" == s || r.hotelurlB || r.carurlB || (r = null), r && r.indate && (r._indate = wx.tcDate(r.indate).format("MM月DD日")), r && r.outdate && (r._outdate = wx.tcDate(r.outdate).format("MM月DD日")), !r || !r.productid) {
                  a.next = 13;
                  break
                }
                l = {
                  2: "机票",
                  23: "汽车票",
                  18: "火车票"
                } [r.productid] || "", r._productName = l;
              case 13:
                c.commonVm.updateViewportFloat("recommend", {
                  dataReady: !0,
                  hasData: !!r
                }), t.setState({
                  trainRecommend: r,
                  trainRecommendAB: s
                }, (function() {
                  if (c.commonVm.updateViewportFloat("recommend", {
                      viewReady: !0
                    }), r) {
                    var a = [];
                    "A" == s && r.hotelurl && a.push("酒店"), "A" == s && r.carurl && a.push("打车"), "A" != s && r.hotelurlB && a.push("酒店"), "A" != s && r.carurlB && a.push("打车");
                    var e = "20260604_huocheXerpingyindao",
                      n = t.data.trainViewportAB;
                    c.commonVm.ubtEvent("", "曝光", "火车票交叉", "^待出行项目:".concat(r._productName, "^曝光:").concat(a.join("、"), "^AB版本:").concat(i, "_").concat(s, ",").concat(e, "_").concat(n, "^"));
                    var o = t.createIntersectionObserver();
                    o.relativeToViewport({
                      bottom: -200
                    }).observe(".trainrecommend", (function(t) {
                      o.disconnect(), c.commonVm.ubtEvent("", "曝光", "火车票交叉", "^待出行项目:".concat(r._productName, "^曝光:").concat(a.join("、"), "^真曝光^AB版本:").concat(i, "_").concat(s, ",").concat(e, "_").concat(n, "^"))
                    }))
                  }
                }));
              case 14:
              case "end":
                return a.stop()
            }
          }), e)
        }))), function(t) {
          return n.apply(this, arguments)
        })
      })
    }
  },
  getTrainOperation: function() {
    var t = this;
    this.getTrainToolBox(), setTimeout((function() {
      t.getTrainHour()
    }), 500)
  },
  getTrainToolBox: function() {
    var t = this;
    c.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "train_toolbox"
      },
      success: function(a) {
        var e = a.data,
          i = n.default.getJSON(e, "Data.train_toolbox") || {};
        t.setState({
          trainToolBox: i
        })
      }
    })
  },
  getTrainHour: function() {
    var t = this,
      a = o.vm.storage.trainStartCity;
    if (a.cityId || a.code) c.commonVm.ajax4({
      url: "https://wx.17u.cn/homemarketapi/aggregator/index",
      data: {
        method: "train_hourreach",
        depCityId: a.cityId || "",
        depStationCode: a.code || "",
        depCityName: a.showName || ""
      },
      complete: function(a) {
        var e, n = a.data,
          i = wx.tcUtil.get(n, "Data.train_hourreach", {});
        (null == i || null === (e = i.routeList) || void 0 === e ? void 0 : e.length) > 0 ? t.setState({
          trainHourInfo: i
        }) : t.setState({
          trainHourInfo: {}
        }), c.commonVm.ubtEvent("", "火车票", "火车票推荐模块", "^小时达^")
      }
    });
    else try {
      var e = JSON.stringify(a);
      c.commonVm.ubtEvent("", "火车票", "火车票特价+小时达", "^曝光^没有出发地id^:出发地:".concat(e, "^"))
    } catch (a) {
      c.commonVm.ubtEvent("", "火车票", "火车票特价+小时达", "^异常:".concat(a, "^"))
    }
  },
  jumpCrowdAc: function(t) {
    var a = 1 * t.currentTarget.dataset.from,
      e = this.data.trainAdList[a];
    e.url && c.commonVm.navigateTo({
      url: e.url,
      appId: e.appId
    }), c.commonVm.ubtEvent("", "火车票", "火车票运营位", "^点击^位置:".concat(a, "^活动ID:").concat(e.code, "^"))
  },
  handleTrainSearchSignTask: function() {
    var t = "taskDetail-2025-hqishsam",
      a = wx.getStorageSync("".concat(t, "-status"));
    if (1 == a.DATA && a.EXPIRED && a.EXPIRED > Date.now()) {
      var e = this.selectComponent("#taskSign");
      if (e) return e.finishTask(), wx.removeStorageSync("".concat(t, "-status")), 1
    }
    return 0
  },
  handleToggleTrainSignTask: function(t) {
    var a;
    null != t && null !== (a = t.detail) && void 0 !== a && a.isClose ? this.setState({
      showTrainHomeSignTask: !1
    }) : this.setState({
      showTrainHomeSignTask: !this.data.showTrainHomeSignTask
    })
  }
};