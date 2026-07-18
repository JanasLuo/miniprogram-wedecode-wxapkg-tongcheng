var t = require("../../../../@babel/runtime/helpers/interopRequireDefault").default;
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = void 0;
var e = require("../../../../@babel/runtime/helpers/defineProperty"),
  a = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  r = require("../../../../@babel/runtime/helpers/objectSpread2"),
  i = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = require("../store/index"),
  o = t(require("../../../../util/userInfo")),
  s = t(require("../../../../util/util.js")),
  c = require("../../index/util/index"),
  d = require("../../../../util/location.js"),
  u = "微信同程入口-首页-小程序",
  p = "/page/home/index/index",
  l = getApp(),
  m = null,
  f = {
    0: "接送机tab",
    1: "接送火车tab",
    2: "打车tab",
    3: "顺风车tab"
  },
  h = {
    19: "打车",
    12: "接机",
    13: "送机",
    14: "接站",
    15: "送站"
  },
  y = {
    data: {
      sfCouponAB: "",
      sfCouponInfo: "",
      sfNearcarAB: "",
      carODRecWords: [],
      carODcurIndex: -1,
      userChooseOrder: {}
    },
    methods: {
      _getLocation: function(t) {
        var e = this;
        return i(a().mark((function o() {
          var s, l, f, h, y, g, b;
          return a().wrap((function(o) {
            for (;;) switch (o.prev = o.next) {
              case 0:
                s = t && null != t.cache ? t.cache : 120, l = wx.tcUtil.get(t, "fromType"), f = wx.tcUtil.get(t, "isHighAccuracy"), h = 1 == l ? {
                  clickType: 1
                } : {}, e.locInfoAll = null, e.setData({
                  isLoaction: !0
                }), m = function() {
                  var o = i(a().mark((function i(o) {
                    var s, d, m, f, h, y, g, b, I, C, T, v, x, w, N, D, S;
                    return a().wrap((function(a) {
                      for (;;) switch (a.prev = a.next) {
                        case 0:
                          if (!e.stopLoc) {
                            a.next = 2;
                            break
                          }
                          return a.abrupt("return", void(e.stopLoc = !1));
                        case 2:
                          if (o = o || {}, e.catchlocInfo = o, !e.isWaitIng || !t.isWaitCard) {
                            a.next = 4;
                            break
                          }
                          return a.abrupt("return", (e.setData({
                            isLoaction: !1
                          }), void(e.isWaitIng = !1)));
                        case 4:
                          return a.next = 6, e._getLocationTab0(l);
                        case 6:
                          if (s = a.sent, e.setData({
                              isLoaction: !1
                            }), !o.locationFail) {
                            a.next = 17;
                            break
                          }
                          if (e.setData({
                              mrkPding: 0
                            }), n.usecarVm.locEvent.trigger({
                              locFail: !0
                            }), e.opTipsFirst(1) && e.opTipsFirst(), 2 !== l && 3 !== l) {
                            a.next = 10;
                            break
                          }
                          return a.abrupt("return", void e.setLocFail());
                        case 10:
                          if (1 !== l) {
                            a.next = 16;
                            break
                          }
                          return a.next = 13, (0, c.getUserLocationAuth)();
                        case 13:
                          return 0 !== (d = a.sent) && 1 !== d || 0 == e.data.i && s.transferIntl && s.poiName || "page/home/shadow/index" != (m = wx.tcUtil.getPageRoute()) && "page/home/index/index" != m || wx.showModal({
                            content: "定位失败，您可以手动选择您的出发地",
                            cancelText: "关闭",
                            confirmText: "选出发地",
                            success: function(a) {
                              a.confirm && e[2 == t.i || 3 == t.i ? "_selectImmediate" : "_selectPOI"](t)
                            }
                          }), a.abrupt("return", void e.setLocFail());
                        case 16:
                          return a.abrupt("return", e[2 == t.i || 3 == t.i ? "_selectImmediate" : "_selectPOI"](t));
                        case 17:
                          if (!(o && o.longitude && o.latitude && o.Id && o.Name)) {
                            a.next = 21;
                            break
                          }
                          if (e.locInfoAll = o, 2 != e.data.i && 3 != e.data.i || o.pickupSpot || !o.poiName || !(o.poiName.indexOf("定位失败") > -1)) {
                            a.next = 20;
                            break
                          }
                          return a.abrupt("return", void e.setLocFail());
                        case 20:
                          e.setData({
                            mrkPding: 3
                          }, (function() {
                            setTimeout((function() {
                              e.setData({
                                mrkPding: 0
                              })
                            }), 300)
                          }));
                        case 21:
                          f = e.data.tabs, y = (h = o).poiName, g = h.spotTips, b = h.pickupSpot, I = h._lat, C = h._lng, T = {
                            startAddress: y,
                            startAddressDetail: y,
                            startLatitude: o.latitude,
                            startLongitude: o.longitude,
                            startCityId: o.Id,
                            startCityName: o.Name,
                            catchLocId: e.catchLocId,
                            startPoiName: ""
                          }, v = wx.tcUtil.get(f, "[0].types[0].data.order"), 2 === l && v && v.startCityId != T.startCityId || 0 == e.data.i && s.transferIntl && s.poiName || (f[0].types[0].data.poi = r({}, T), e.beacon(p, "2000", "接送机tab", "^上下车点赋值^送我去机场^POI城市名称:".concat(o.Name, "^POI城市ID:").concat(o.Id, "^POI名称:").concat(y, "^赋值方式:自动赋值^赋值上/下车点:上车点^是否境外:否^"), u, "用车")), x = wx.tcUtil.get(f, "[1].types[0].data.order"), 2 === l && x && x.startCityId != T.startCityId || (f[1].types[0].data.poi = r({}, T)), w = wx.tcUtil.get(o, "resData.tipsColor", ""), N = wx.tcUtil.get(o, "resData.poiId", ""), D = Object.assign({}, T, {
                            pointShowText: g || "",
                            hint: g || "",
                            tipsColor: w,
                            startPoiId: N || ""
                          }), b && I && C && (S = {
                            startAddress: b,
                            startAddressDetail: b,
                            startLatitude: I,
                            startLongitude: C,
                            startPoiName: y
                          }, Object.assign(D, S), T.pickupSpot = b), f[2].data.poi = Object.assign({}, f[2].data.poi, D), f[3].data.poi = Object.assign({}, f[3].data.poi, D), e.setData({
                            locInfo: e.locInfoAll,
                            carRentalLoc: o,
                            tabs: f
                          }, (function() {
                            e.opTipsFirst(1) ? e.opTipsFirst() : (e._getSiteTips(!0, !0), e._getNearbyCar(4)), e.updateMapCenter(D), e.triggerEvent("getUsecarLocInfo", {
                              usecarLocInfo: o,
                              origin: e.data.origin || "dache"
                            }), e.toUseJSTime()
                          })), n.usecarVm.locEvent.trigger(T), e.prevLocTime = Date.now(), 2 != t.i && 3 != t.i || e.checkUcJump(), e.getCurCardInfo(), e.ODChange({
                            type: "loc"
                          });
                        case 30:
                        case "end":
                          return a.stop()
                      }
                    }), i)
                  })));
                  return function(t) {
                    return o.apply(this, arguments)
                  }
                }(), y = 1 == t.fromType, 2 == t.fromType && (g = c._wx.getStorageSync("usecar-privacy"), b = wx.tcDate().format(), g && g == b || (y = !0, c._wx.setStorageSync("usecar-privacy", b))), d.location(r(r({
                  showPrivacy: y
                }, h), {}, {
                  isUseCar: !0,
                  cache: s,
                  isNoInit: !t.needLoc,
                  type: t.LOCATION_TYPE || "wgs84",
                  isHighAccuracy: f || "",
                  highAccuracyExpireTime: t.highAccuracyExpireTime || "",
                  url: "https://wx.17u.cn/carbff/lbs/poi/newRecommend",
                  callback: function(t) {
                    e.locStatus = !1, t && t.noPrivacy && y && wx.showToast({
                      title: "无法获取您当前的位置",
                      icon: "none"
                    }), e.catchLocId = "homeUsecarLoc_".concat((new Date).getTime()), console.log("---------pickup-loc-----------", t), m(t);
                    try {
                      var a = t.lat,
                        r = t.lng,
                        i = t.locType,
                        n = t._lat,
                        o = t._lng,
                        s = t.poiName,
                        c = t.pickupSpot;
                      e.beacon(p, "2000", "定位-".concat(e.catchLocId), "^".concat(a, ",").concat(r, "^").concat(i, "^").concat(n, ",").concat(o, "^").concat(c || s, "^"), u, "用车");
                      var d = {
                        in_latitude: a,
                        in_longitude: r,
                        in_aoi_id: "",
                        channel: wx.tcUtil.get(t, "resData.channel", ""),
                        recommend_points: wx.tcUtil.get(t, "resData.recommend_points", null)
                      };
                      e.beacon(p, "2000", "打车tab", d, u, "用车")
                    } catch (t) {}
                  }
                }));
              case 6:
              case "end":
                return o.stop()
            }
          }), o)
        })))()
      },
      setLocFail: function() {
        this.clearGetOn(), this.setData({
          locInfo: {
            latitude: "39.908406",
            longitude: "116.397528"
          },
          mrkPding: 0,
          carRentalLoc: {
            locationFail: !0
          }
        }), this.triggerEvent("getUsecarLocInfo", {
          usecarLocInfo: null,
          origin: this.data.origin || "dache"
        }), this.ODChange({
          type: "locFail"
        }), this.beacon(p, "2000", "去定位", "^曝光^分流:A^refid:".concat(this.homeRefid || ""), u, "用车")
      },
      calPoiMoreParams: function(t, e) {
        var a = {};
        return e.forEach((function(e) {
          a[e] = t[e] || ""
        })), a
      },
      caltime: function(t) {
        var e = s.default.nearDay(t),
          a = wx.tcDate(t).toObject(),
          r = a.months + 1,
          i = a.date,
          n = a.hours,
          o = a.minutes;
        return {
          dateStr: r + "月" + i + "日 " + (e || "") + " " + this.pad(n) + ":" + this.pad(o) + " 用车",
          date: "",
          recent: e
        }
      },
      pad: function(t) {
        return +t < 10 && +t >= 0 ? "0".concat(t) : t
      },
      handleStartPOI: function(t) {
        var e = this.data,
          a = e.i,
          r = e.j,
          i = e.tabs[a].types[r].productId,
          n = this._getCityInfo({
            i: a,
            j: r,
            productId: i
          }),
          o = n.cityId,
          s = n.cityName,
          c = {};
        if (2 == a) {
          var d = 1 == r ? wx.tcUtil.get(this.data, "tabs[2].types[1].data.time.useTime") : "";
          c.useTime = wx.tcDate().format("YYYY-MM-DD HH:mm:ss"), 1 == r && (d ? c.useTime = d : delete c.useTime), this.data.curCardIndex > -1 && (i = 11)
        }
        var u = this.getPOIStartData(),
          p = "&startAddressData=".concat(encodeURIComponent(JSON.stringify(u))),
          m = "/page/newusecar/skySelectAddress/index?cityName=".concat(s, "&cityId=").concat(o, "&productId=").concat(i, "&type=start&refId=").concat(t.wxrefid || this.data.tabs[a].refId).concat(p);
        l.globalData.useCar.skyPoiParams = c, wx.navigateTo({
          url: m
        })
      },
      handleOtherPOI: function(t) {
        var e, a = t.i,
          i = t.j,
          n = t.productId,
          o = t.wxrefid,
          s = t.type,
          c = this._getCityInfo({
            i: a,
            j: i,
            productId: n
          }),
          d = c.cityId,
          u = c.cityName,
          p = (c.international, ""),
          m = {},
          f = (2 == a || 3 == a ? this.data.tabs[a].data : this.data.tabs[a].types[i].data).poi || {},
          h = this.getPOIStartData();
        if (e = "&startAddressData=".concat(encodeURIComponent(JSON.stringify(h))), (2 == a || 3 == a) && f && !this.data.isLoaction && (m = r({}, f), 2 == a)) {
          var y = 1 == (i = i || this.data.j) ? wx.tcUtil.get(this.data, "tabs[2].types[1].data.time.useTime") : "";
          m.useTime = wx.tcDate().format("YYYY-MM-DD HH:mm:ss"), 1 == i && (y ? m.useTime = y : delete m.useTime), delete m.nearbyCar, this.data.curCardIndex > -1 && delete m.useTime
        }
        0 == a && (p = "&fromTransfer=1"), l.globalData.useCar.skyPoiParams = m;
        var g = "/page/newusecar/skySelectAddress/index?cityName=".concat(u, "&cityId=").concat(d, "&productId=").concat(n, "&type=").concat(s, "&refId=").concat(o || this.data.tabs[a].refId, "&cpid=").concat(this.catchLocId).concat(e).concat(p);
        wx.navigateTo({
          url: g
        })
      },
      getPOIStartData: function() {
        var t = this.data,
          e = t.i,
          a = t.j,
          i = t.tabs;
        if (t.isLoaction) return {};
        var n = 2 == e || 3 == e ? i[e].data : i[e].types[a].data,
          o = n.poi,
          s = n.order,
          c = {},
          d = {};
        return 2 != e && 3 != e || !o ? 0 != e && 1 != e || (0 == a ? (o && o.startAddress && (c = this.extractStartInfo(o)), s && (d = s.marker ? this.extractEndInfo(s, "start") : this.extractEndInfo(s))) : (o && o.endAddress && (d = this.extractEndInfo(o)), s && (c = s.marker ? this.extractStartInfo(s, "end") : this.extractStartInfo(s)))) : (o.startAddress && o.startCityId && (c = this.extractStartInfo(o)), o.endAddress && o.endCityId && (d = this.extractEndInfo(o))), r(r({}, c), d)
      },
      extractStartInfo: function(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "start";
        return {
          startAddress: t["".concat(e, "Address")] || "",
          startLatitude: t["".concat(e, "Latitude")] || "",
          startLongitude: t["".concat(e, "Longitude")] || "",
          startCityId: t["".concat(e, "CityId")] || "",
          startCityName: t["".concat(e, "CityName")] || "",
          startAddressDetail: t["".concat(e, "AddressDetail")] || t["".concat(e, "Address")] || ""
        }
      },
      extractEndInfo: function(t) {
        var e = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "end";
        return {
          endAddress: t["".concat(e, "Address")] || "",
          endLatitude: t["".concat(e, "Latitude")] || "",
          endLongitude: t["".concat(e, "Longitude")] || "",
          endCityId: t["".concat(e, "CityId")] || "",
          endCityName: t["".concat(e, "CityName")] || "",
          endAddressDetail: t["".concat(e, "AddressDetail")] || t["".concat(e, "Address")] || ""
        }
      },
      toimmediateCarPage: function(t) {
        var e = t.poi,
          a = t.wxrefid,
          i = t.productId,
          n = e || {};
        this.data.curCardIndex > -1 && (i = 11);
        var o = this.extractStartInfo(n),
          s = r(r({
            refId: a,
            fromSelectCar: "selectCar",
            productId: i,
            bizType: i,
            startPoiId: n.startPoiId || "",
            isNewPoiPage: 1
          }, o), {}, {
            startDataForPoi: encodeURIComponent(JSON.stringify(o))
          }),
          c = "/page/newusecar/immediateCar/immediateCar?" + wx.tcUtil.JsonToQuery(s);
        wx.navigateTo({
          url: c
        })
      },
      onPoiMarkerTap: function(t) {
        var e = this.data,
          a = e.i,
          r = e.j,
          i = e.tabs,
          n = i[a].types[r].productId;
        this._selectImmediate({
          i: a,
          productId: n
        }), this.beacon(p, "2000", "地图", 3 == a ? "^点击^点击模块:大头针^二级tab名称:".concat(i[a].name, "^ab:").concat(this.data.sfNearcarAB) : "^点击^点击模块:大头针^二级tab名称:".concat(i[a].name, "^三级tab名称:").concat(i[a].types[r].name, "^"), u, "用车")
      },
      onMapdetail: function() {
        this.onMapTap();
        var t = this.data,
          e = t.i,
          a = t.j,
          r = t.tabs;
        this.beacon(p, "2000", "地图", "^点击^点击模块:地图详情按钮^二级tab名称:".concat(r[e].name, "^三级tab名称:").concat(r[e].types[a].name, "^"), u, "用车")
      },
      onMapTap: function(t) {
        this.toFillInPage();
        var e = this.data,
          a = e.i,
          r = e.j,
          i = e.tabs;
        this.beacon(p, "2000", "地图", 3 == a ? "^点击^点击模块:地图^二级tab名称:".concat(i[a].name, "^") : "^点击^点击模块:地图^二级tab名称:".concat(i[a].name, "^三级tab名称:").concat(i[a].types[r].name, "^"), u, "用车")
      },
      onRegionChange: function(t) {
        if ("end" == t.type && "drag" == t.causedBy) {
          this.toFillInPage(), this.resetMapCenter("no");
          var e = this.data,
            a = e.i,
            r = e.j,
            i = e.tabs;
          this.beacon(p, "2000", "地图", "^点击^点击模块:地图^二级tab名称:".concat(i[a].name, "^三级tab名称:").concat(i[a].types[r].name, "^"), u, "用车")
        }
      },
      resetMapCenter: function(t) {
        var e = this;
        setTimeout((function() {
          e.onReLocation(t)
        }), 1500)
      },
      onReLocation: function(t) {
        var e = this;
        this.setData({
          mrkPding: 1
        });
        var a = this.data,
          r = a.i,
          i = a.j,
          n = a.tabs,
          o = n[r].types[i].productId;
        ((!this.catchlocInfo || !this.catchlocInfo.locationFail) && "no" == t || t && "tap" == t.type) && (this.onMyPosLocate({
          currentTarget: {
            dataset: {
              i: r,
              j: i,
              productId: o
            }
          }
        }), setTimeout((function() {
          e.setData({
            mrkPding: 2
          })
        }), 100)), this.clearGetOn(), t && this.beacon(p, "2000", "地图", 3 == r ? "^点击^点击模块:定位^二级tab名称:".concat(n[r].name, "^") : "^点击^点击模块:定位^二级tab名称:".concat(n[r].name, "^三级tab名称:").concat(n[r].types[i].name, "^"), u, "用车")
      },
      toUpdataMap: function(t, e) {
        t && (e || (e = {}), e.pickupSpot = t.startAddress, e.poiName = t.startAddress, e.longitude = t.startLongitude, e.latitude = t.startLatitude, e._lat = "", e._lng = "", this.setData({
          locInfo: e
        }))
      },
      mapJumpToPage: function(t) {
        var e = this.data,
          a = e.i,
          i = e.j,
          n = e.tabs;
        if (0 != a && 1 != a) {
          var o = n[a].types[i].productId,
            s = r(r({}, n[a].data.poi), {}, {
              refId: n[a].refId
            });
          s.nearbyCar = "", s.tcServiceTypeId = s.tabServiceTypeId = o, s.useTime = 1 == i ? wx.tcUtil.get(n, "[2].types[1].data.time.useTime", "") : "";
          var c = "";
          if (2 == a && this.data.curCardIndex > -1) {
            var d = this.data.curCardData,
              u = d.serialId,
              p = d.useCarType;
            c = "&cardId=".concat(u, "&useCarType=").concat(p)
          }
          var l = 3 == a ? "/page/newusecar/sfcIndex/sfcIndex?refId=".concat(t || "1563853693", "&sfcNewHomeAB=A&params=").concat(encodeURIComponent(JSON.stringify(s))) : "/page/newusecar/index/index?btype=car&stype=".concat(0 == i ? "CAR_NOW" : "CAR_LATER", "&refid=").concat(t || n[a].refId, "&parm=").concat(encodeURIComponent(JSON.stringify(s))).concat(c);
          wx.navigateTo({
            url: l
          })
        }
      },
      toUseSelectTime: function(t) {
        var e = t.productId,
          a = t.initDate,
          r = t.i,
          i = t.j,
          n = t.wxrefid,
          o = this._getCityInfo({
            i: r,
            j: i,
            productId: e
          }),
          s = o.countryCode,
          c = o.nationalCityId,
          d = "",
          u = this.data,
          p = u.curCardIndex,
          l = u.waitTransData,
          m = u.tabs;
        if (2 == r && p > -1) d = "&type=CAR_NOW&param=".concat(encodeURIComponent(JSON.stringify(l))), a = this.getTimeInitDate(l);
        else if (0 === Number(r) || 1 === Number(r)) {
          var f = this.timeParamsObj[e];
          d = "&param=".concat(encodeURIComponent(JSON.stringify(f)))
        } else a = a || "begin";
        var h = "/page/newusecar/selectTime/selectTime?productId=".concat(e, "&initDate=").concat(a, "&refId=").concat(n || m[r].refId, "&countryCode=").concat(s, "&cityId=").concat(c).concat(d);
        wx.navigateTo({
          url: h
        })
      },
      getCurCardInfo: function() {
        var t = this;
        return i(a().mark((function e() {
          var r, i, n, o, s, c, d;
          return a().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (r = t.data, i = r.curCardIndex, r.curCardData, n = r.i, o = r.tabs, i > -1 && 2 == n) {
                  e.next = 3;
                  break
                }
                return e.abrupt("return");
              case 3:
                if ((s = o[n].data.poi).startAddress && s.endAddress) {
                  e.next = 6;
                  break
                }
                return e.abrupt("return");
              case 6:
                return e.next = 8, t.getTimeParams(s, t.data.curCardData, 11);
              case 8:
                c = e.sent, t.setData({
                  waitTransData: c
                }), d = t.beaWait(), t.beacon(p, "2000", "打车tab", "^曝光^现在^选择用车时间框^".concat(d), u, "用车");
              case 12:
              case "end":
                return e.stop()
            }
          }), e)
        })))()
      },
      jumpPickSearch: function(t) {
        var e, a = t.wxrefid,
          i = this.data,
          n = i.i,
          o = i.j,
          s = i.tabs,
          c = i.locInfo;
        e = 2 == n || 3 == n ? s[n].data : s[n].types[o].data;
        var d = r(r(r(r({}, e.order), e.poi), e.time), {}, {
          refId: a || s[n].refId,
          source: 1
        });
        if (0 == n && 1 == o) {
          if (!e.order) return wx.showToast({
            title: "请选择航班后再进行查询",
            icon: "none"
          });
          if (!e.poi) return wx.showToast({
            title: "请选择送达地后再进行查询",
            icon: "none"
          });
          if (e.order.marker) {
            var l = this.extractStartInfo(e.order, "end");
            Object.assign(d, l), d.airportCode = e.order.endThreeCode, d.planDepTime = e.order.planDepTime, d.startTerminalNo = e.order.endTerminalNo, e.order.international && (d.startCountryCode = e.order.endCountryCode || "", d.startCityCode = e.order.endCityCode || "");
            var m = this.calPoiMoreParams(e.poi, ["endTerminalNo"]);
            Object.assign(d, m)
          }
        } else if (0 == n && 0 == o) {
          if (!e.poi || e.poi && e.poi.startAddress && e.poi.startAddress.indexOf("定位失败") > -1) return wx.showToast({
            title: "请选择出发地后再进行查询",
            icon: "none"
          });
          if (!e.order) return wx.showToast({
            title: "请选择航站楼后再进行查询",
            icon: "none"
          });
          if (!e.time) return wx.showToast({
            title: "请选择用车时间后再进行查询",
            icon: "none"
          });
          if (e.order.marker) {
            var f = this.extractEndInfo(e.order, "start");
            Object.assign(d, f), d.airportCode = e.order.startThreeCode, d.endTerminalNo = e.order.startTerminalNo, e.order.international && (d.endCountryCode = e.order.startCountryCode || "", d.endCityCode = e.order.startCityCode || "");
            var h = this.calPoiMoreParams(e.poi, ["startTerminalNo"]);
            Object.assign(d, h)
          }
          d.tcServiceTypeId || (d.tcServiceTypeId = 13), d.tabServiceTypeId || (d.tabServiceTypeId = 13)
        } else if (1 == n && 1 == o) {
          if (!e.order) return wx.showToast({
            title: "请选择火车站后再进行查询",
            icon: "none"
          });
          if (!e.poi) return wx.showToast({
            title: "请选择送达地后再进行查询",
            icon: "none"
          });
          if (!e.time) return wx.showToast({
            title: "请选择用车时间后再进行查询",
            icon: "none"
          });
          if (e.order.marker) {
            var y = this.extractStartInfo(e.order, "end");
            Object.assign(d, y), d.trainCode = e.order.endThreeCode
          }
        } else if (1 == n && 0 == o) {
          if (!e.poi || e.poi && e.poi.startAddress && e.poi.startAddress.indexOf("定位失败") > -1) return wx.showToast({
            title: "请选择出发地后再进行查询",
            icon: "none"
          });
          if (!e.order) return wx.showToast({
            title: "请选择火车站后再进行查询",
            icon: "none"
          });
          if (!e.time) return wx.showToast({
            title: "请选择用车时间后再进行查询",
            icon: "none"
          });
          if (e.order.marker) {
            var g = this.extractEndInfo(e.order, "start");
            Object.assign(d, g), d.trainCode = e.order.startThreeCode
          }
          d.tcServiceTypeId || (d.tcServiceTypeId = 15), d.tabServiceTypeId || (d.tabServiceTypeId = 15)
        } else if (2 == n || 3 == n) {
          if (!e.poi || !e.poi.startAddress) return wx.showToast({
            title: "请选择出发地后查询",
            icon: "none"
          });
          if (!e.poi || !e.poi.endAddress) return wx.showToast({
            title: "请选择送达地后查询",
            icon: "none"
          });
          d.globalFlag = 0, delete d.source
        }
        var b = s[n].types[o].productId;
        if (d.tcServiceTypeId = b, d.tabServiceTypeId = b, 0 == n && (e.order.international || this.judgeInternational(d))) {
          if (!e.selectPerson) return wx.showToast({
            title: "请填写乘车人数后再进行查询",
            icon: "none"
          });
          d.adultsNum = e.selectPerson.adultsNum || "", d.childrenNum = e.selectPerson.childrenNum || "", d.flightNo = e.order.flt || "", d.serialNo = e.order.orderId || "", d.psource = "0", d.tcServiceTypeId = 0 == o ? 33 : 32, d.tabServiceTypeId = 0 == o ? 33 : 32
        }
        if (2 == n) {
          var I = 1 == o ? wx.tcUtil.get(s, "[2].types[1].data.time.useTime") : "";
          if (d.useTime = I || wx.tcDate().format("YYYY-MM-DD HH:mm:ss"), delete d.nearbyCar, this.data.curCardIndex > -1) {
            var C = this.data.curCardData,
              T = 2 == C.useCarWay ? 1 == C.useCarType ? "SONGZHAN" : "JIEZHAN" : 1 == C.useCarType ? "SONGJI" : "JIEJI";
            d.scene = T;
            var v = wx.tcUtil.get(s, "[2].types[0].data.time") || {};
            d.useTime = v.useTime || wx.tcDate().format("YYYY-MM-DD HH:mm:ss"), d.tcServiceTypeId = v && "现在用车" == v.dateStr ? 19 : 11, d.thirdOrderSerialNo = this.isNeedToredis()
          }
          var x = "/page/newusecar/selectCar/selectCar?params=".concat(encodeURIComponent(JSON.stringify(d)), "&refId=").concat(a || this.data.tabs[2].refId, "&localLatitude=").concat(c.latitude, "&localLongitude=").concat(c.longitude, "&cpid=").concat(this.catchLocId);
          wx.navigateTo({
            url: x
          });
          var w = this.beaWait();
          this.beacon(p, "2000", "打车tab", "^点击^用车查询^出发地:".concat(d.startAddress, "^送达地:").concat(d.endAddress, "^出发地城市:").concat(d.startCityName, "^出发城市id:").concat(d.startCityId, "^到达城市:").concat(d.endCityName, "^到达城市id:").concat(d.endCityId, "^三级tab:").concat(s[n].types[o].name, "^").concat(w), u, "用车")
        } else if (3 == n) {
          var N = this.keyToVal(d, ["startCityId", "startCityName", "startAddress", "startLongitude", "startLatitude", "startPoiId", "endCityId", "endCityName", "endAddress", "endLongitude", "endLatitude", "endPoiId"]);
          N.startAddress = N.startAddress || d.startAddressDetail || "", N.endAddress = N.endAddress || d.endAddressDetail || "";
          var D = r({
            refId: a || "1563853693",
            from: "sfchome",
            poi: c.pickupSpot || "",
            pName: c.pickupSpot || "",
            pAddress: c.poiName || "",
            pFullAddress: c.poiName || "",
            pCityId: c.Id || "",
            pCityName: c.Name || "",
            pLon: c.longitude || "",
            pLat: c.latitude || ""
          }, N);
          wx.navigateTo({
            url: "/page/newusecar/sfcBook/sfcBook?" + wx.tcUtil.JsonToQuery(D)
          })
        } else d.useTime = e.time.useTime, this._getQuickcarAjax(d, b, a)
      },
      _getQuickcarAjax: function(t, e, a) {
        var i = this.data,
          n = i.i,
          o = (i.j, i.locInfo),
          s = Date.now();
        if (new Date((t.useTime || "").replace(/-/g, "/")).getTime() - s <= 21e5 && !t.international && !this.judgeInternational(t)) {
          var c = r(r({}, t), {}, {
              tcServiceTypeId: 19,
              tabServiceTypeId: 19
            }),
            d = "/page/newusecar/selectCar/selectCar?params=".concat(encodeURIComponent(JSON.stringify(c)), "&refId=").concat(a || this.data.tabs[n].refId, "&localLatitude=").concat(o.latitude, "&localLongitude=").concat(o.longitude, "&cpid=").concat(this.catchLocId, "&fromOtherId=").concat(e);
          wx.navigateTo({
            url: d
          });
          var l = 0 == n ? "接送机tab" : "接送火车tab";
          this.beacon(p, "2000", l, "^".concat(h[e], "^查询按钮^出发城市名称:").concat(t.startCityName, "^到达城市名称:").concat(t.endCityName, "^上车点:").concat(t.startAddress, "^下车点:").concat(t.endAddress, "^用车时间:").concat(t.useTime), u, "用车")
        } else this.revealCallBack(t, a)
      },
      revealCallBack: function(t, e) {
        var n = this;
        return i(a().mark((function i() {
          var o, s, c, d, l, m, f, y, g, b, I, C, T, v, x, w, N;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                o = n.data, s = o.i, c = o.j, o.locInfo, d = o.tabs, l = "", {}, f = "", y = !(!t.international && !n.judgeInternational(t)), g = d[s].types[c].productId, b = t.flightDepDate || "", I = t.flightArrDate || "", C = 1 == c && t.planDepTime ? {
                  planDepTime: t.planDepTime
                } : {}, T = 1 == c ? encodeURIComponent(t.startAddress || "") : encodeURIComponent(t.endAddress || ""), v = t.useTime || "", x = 1 == c ? t.startTerminalNo || "" : t.endTerminalNo || "";
                try {
                  b = 16 == b.length ? b + ":00" : b, I = 16 == I.length ? I + ":00" : I, (f = n.isNeedToredis()) && (C.hasCrossOrder = 1, n.toCacheOrder(f))
                } catch (t) {}
                m = {
                  priceReq: {
                    departure: {
                      address: encodeURIComponent(t.startAddress || ""),
                      cityId: t.startCityId || "",
                      cityName: t.startCityName || "",
                      lat: t.startLatitude || "",
                      lon: t.startLongitude || "",
                      poi: t.startPoiId || ""
                    },
                    arrival: {
                      address: encodeURIComponent(t.endAddress || ""),
                      cityId: t.endCityId || "",
                      cityName: t.endCityName || "",
                      lat: t.endLatitude || "",
                      lon: t.endLongitude || "",
                      poi: t.endPoiId || ""
                    },
                    useTime: v,
                    subject: r({
                      name: T,
                      terminal: 0 == s ? T : "",
                      code: (0 == s ? t.airportCode : t.trainCode) || "",
                      flightNo: t.flt || "",
                      departureDate: b || "",
                      arrivalDate: I || "",
                      trainType: t.trainType || "",
                      terminalNo: x
                    }, C)
                  },
                  channel: 852,
                  searchType: 1,
                  bizType: g,
                  refId: e || d[s].refId
                }, y ? y && ((w = JSON.parse(JSON.stringify(m || {}))).priceReq.departure = Object.assign({}, w.priceReq.departure, {
                  cityId: t.startCityId || t.endCityId || "",
                  cityName: t.startCityName || t.endCityName || "",
                  countryCode: t.startCountryCode || (0 == c ? "CN" : "")
                }), w.priceReq.arrival = Object.assign({}, w.priceReq.arrival, {
                  countryCode: t.endCountryCode || ""
                }), w.priceReq.subject = Object.assign({}, w.priceReq.subject, {
                  num: t.adultsNum || "",
                  childNum: t.childrenNum || ""
                }), w.channel = 433, w.bizType = 0 == c ? 33 : 32, l = "https://wx.17u.cn/carfe/wechat/intltransferbook?params=".concat(JSON.stringify(w), "&refId=").concat(e || d[s].refId)) : l = "https://wx.17u.cn/carfe/wechat/newtransferbook?params=".concat(JSON.stringify(m), "&refId=").concat(e || d[s].refId), setTimeout((function() {
                  wx.navigateTo({
                    url: "/page/home/webview/webview?src=".concat(encodeURIComponent(l))
                  })
                }), f ? 500 : 0), N = 0 == s ? "接送机tab" : "接送火车tab", n.beacon(p, "2000", N, "^".concat(h[g], "^查询按钮^出发城市名称:").concat(t.startCityName, "^到达城市名称:").concat(t.endCityName, "^上车点:").concat(t.startAddress, "^下车点:").concat(t.endAddress, "^用车时间:").concat(t.useTime, "^是否国际用车:").concat(t.international || n.judgeInternational(t) ? "是" : "否", "^乘车人数:").concat(t.adultsNum || 0, "成人").concat(t.childrenNum || 0, "儿童"), u, "用车");
              case 7:
              case "end":
                return a.stop()
            }
          }), i)
        })))()
      },
      judgeInternational: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          e = this.data,
          a = e.i,
          r = e.j;
        return 0 == a && (0 == r && t.startinternational || 1 == r && t.endinternational)
      },
      keyToVal: function(t, e) {
        var a = {};
        return Object.keys(t).forEach((function(r) {
          e.indexOf(r) > -1 && (a[r] = t[r] || "")
        })), a
      },
      ajaxCar: function(t) {
        o.default.getUnionid((function(e, a, r, i) {
          var n = t.params || {},
            o = {
              unionId: e,
              openId: a,
              memberId: r,
              sectoken: i
            };
          n = t.needuser ? Object.assign(n, o) : n, s.default.requestData({
            method: t.method || "POST",
            url: t.url,
            data: n,
            header: {
              sectoken: i || "",
              tcchannel: 852,
              tcunionid: e,
              tcopenid: a,
              tcuserid: e
            },
            timeout: 2e3,
            success: function(e) {
              var a = e.data;
              t.success && t.success(a)
            },
            fail: function() {
              t.fail && t.fail()
            },
            complete: function() {
              t.complete && t.complete()
            }
          })
        }))
      },
      _geoCodeQueryAjax: function(t) {
        var e = this;
        return new Promise((function(a, r) {
          var i = t || {},
            n = i.lat,
            o = i.lng,
            s = i.locType;
          if (n && o && s) {
            var c = s && s.toUpperCase(),
              d = {
                url: "https://wx.17u.cn/carbff/lbs/poi/geocodeQuery",
                params: {
                  longitude: o,
                  latitude: n,
                  point_type: c || "GCJ02",
                  type: ""
                },
                success: function(t) {
                  e.isForeignLoading = !0;
                  var r = wx.tcUtil.get(t, "data", {}),
                    i = wx.tcUtil.get(t, "wgs84_location.coordinates", []),
                    c = r.name,
                    d = r.cityname,
                    u = r.ly_city_id,
                    p = r.countryCode,
                    l = r.transferIntl,
                    m = r.poi_id,
                    f = {
                      latitude: i[1] || n,
                      longitude: i[2] || o,
                      Id: u,
                      Name: d,
                      poiName: c,
                      poi_id: m,
                      countryCode: p,
                      transferIntl: l,
                      lat: n,
                      lng: o,
                      locType: s,
                      pickupSpot: "",
                      spotTips: ""
                    };
                  a(f)
                },
                fail: function() {
                  e.isForeignLoading = !0, a({})
                }
              };
            e.ajaxCar(d)
          } else a({})
        }))
      },
      _getLocationTab0: function(t) {
        var e = this;
        return i(a().mark((function r() {
          return a().wrap((function(r) {
            for (;;) switch (r.prev = r.next) {
              case 0:
                return r.abrupt("return", new Promise(function() {
                  var r = i(a().mark((function r(i, n) {
                    var o, s, c, d, l, m, f, h, y, g;
                    return a().wrap((function(a) {
                      for (;;) switch (a.prev = a.next) {
                        case 0:
                          if (0 != e.data.i) {
                            a.next = 8;
                            break
                          }
                          return a.next = 3, e._geoCodeQueryAjax(e.catchlocInfo);
                        case 3:
                          (o = a.sent).transferIntl && o.poiName && (s = o.poiName, c = o.latitude, d = o.longitude, l = o.poi_id, m = o.countryCode, f = o.transferIntl, h = {
                            startAddress: s,
                            startAddressDetail: s,
                            startLatitude: c,
                            startLongitude: d,
                            startCityId: o.Id,
                            startCityName: o.Name,
                            catchLocId: e.catchLocId,
                            startPoiId: l,
                            startCountryCode: m,
                            startinternational: f
                          }, y = e.data.tabs, g = wx.tcUtil.get(y, "[0].types[0].data.order"), 2 === t && g && g.startCityId != h.startCityId || (y[0].types[0].data.poi = h, e.beacon(p, "2000", "接送机tab", "^上下车点赋值^送我去机场^POI城市名称:".concat(o.Name, "^POI城市ID:").concat(o.Id, "^POI名称:").concat(s, "^赋值方式:自动赋值^赋值上/下车点:上车点^是否境外:是^"), u, "用车")), e.setData({
                            tabs: y
                          })), i(o || {}), a.next = 9;
                          break;
                        case 8:
                          i({});
                        case 9:
                        case "end":
                          return a.stop()
                      }
                    }), r)
                  })));
                  return function(t, e) {
                    return r.apply(this, arguments)
                  }
                }()));
              case 1:
              case "end":
                return r.stop()
            }
          }), r)
        })))()
      },
      _getPromotion: function() {
        var t = this,
          e = this.data,
          a = e.i,
          r = e.promotionArr,
          i = void 0 === r ? [] : r,
          n = e.promotionStatus,
          o = void 0 === n ? [] : n;
        if ((0 == a || 1 == a) && !o[a]) {
          var s = {
            url: "https://wx.17u.cn/carbff/marketing/home/promotion",
            needuser: !0,
            params: {
              sceneCodes: 1 == a ? ["WYC_SONGZHAN", "WYC_JIEZHAN"] : ["WYC_JIEJI", "WYC_SONGJI"]
            },
            success: function(e) {
              var r = wx.tcUtil.get(e, "data.hasRightsMaxDiscount", 0);
              i[a] = r, t.setData({
                promotionArr: i
              })
            },
            complete: function() {
              o[a] = !0, t.setData({
                promotionStatus: o
              })
            }
          };
          this.ajaxCar(s)
        }
      },
      _getNewNearbyCarAjax: function(t) {
        var e = this,
          a = (t.info, t.unionId, t.tabs),
          r = (t.i, t.j, t.type, wx.tcUtil.get(this.data, "tabs[2].data.poi"));
        if (r) {
          var i = r.startLongitude,
            n = r.startLatitude,
            o = {
              url: "https://wx.17u.cn/carbff/lbs/drivers",
              needuser: !0,
              params: {
                city_id: r.startCityId,
                city_name: r.startCityName,
                longitude: i,
                latitude: n
              },
              success: function(t) {
                var r = wx.tcUtil.get(t, "data.carTipsInfo.tips"),
                  i = a[2].data.poi;
                i.nearbyCar = r, e.setData({
                  "tabs[2].data.poi": i
                })
              }
            };
          this.ajaxCar(o)
        }
      },
      _getSiteTipsAjax: function(t) {
        var a = this,
          r = t.info,
          i = (t.unionId, t.tabs),
          n = t.i,
          o = t.j,
          s = t.usePoi,
          c = i[n].types[o].productId,
          d = "",
          l = "",
          m = "",
          f = "";
        if (3 == n) {
          if (3 == n) {
            var h = i[n].data.poi || {};
            s && h ? (d = h.startAddress || "", l = h.startLongitude || "", m = h.startLatitude || "") : r && !r.locFail && (d = r.pickupSpot || r.startAddress || "", l = r.startLongitude || "", m = r.startLatitude || ""), f = h && h.endAddress || ""
          }
          if (d || f) {
            var y = {
              url: "https://wx.17u.cn/carbff/order/history/poi",
              needuser: !0,
              params: {
                orderTypes: [c],
                latitude: 2 == n || 3 == n ? m : "",
                longitude: 2 == n || 3 == n ? l : ""
              },
              success: function(t) {
                var r = wx.tcUtil.get(t, "data", {}),
                  s = r.cityId,
                  c = r.cityName,
                  d = r.address,
                  l = r.lat,
                  m = r.lon,
                  f = "tabs[".concat(n, "].data.siteTips");
                if (s && c && d) {
                  var h = wx.tcUtil.get(i, 2 == n || 3 == n ? "[".concat(n, "].data.poi") : "[".concat(n, "].types[").concat(o, "].data.poi")),
                    y = {};
                  if (3 == n) {
                    if (y = {
                        endAddress: d,
                        endAddressDetail: d,
                        endLatitude: l,
                        endLongitude: m,
                        endCityId: s,
                        endCityName: c,
                        endShortCityName: "",
                        endPoiName: "",
                        endPoiId: ""
                      }, h && h.endCityId == y.endCityId && h.endAddress == y.endAddress) return
                  } else if (h && h.startCityId == y.startCityId && h.startAddress == y.startAddress) return;
                  a.setData(e({}, f, y));
                  var g = {
                    0: "接送机tab",
                    1: "接送站tab",
                    2: "打车tab",
                    3: "跨城特惠tab"
                  } [n];
                  g && a.beacon(p, "2000", g, "^曝光^三级tab:".concat(i[n].types[o].name, "^提示推荐上下车点^推荐站点名:").concat(d, "^"), u, "用车")
                } else a.setData(e({}, f, null))
              }
            };
            this.ajaxCar(y)
          }
        }
      },
      getNewRecommend: function(t) {
        var e = this;
        return new Promise((function(a, i) {
          var n = {
            url: "https://wx.17u.cn/carbff/lbs/poi/newRecommend",
            needuser: !0,
            params: r({
              channel: ["tongcheng"]
            }, t),
            success: function(t) {
              var e = wx.tcUtil.get(t, "data", {});
              a(e)
            },
            fail: function() {
              a(null)
            }
          };
          e.ajaxCar(n)
        }))
      },
      _getNewFenceYardAjax: function(t) {
        var e = this;
        return i(a().mark((function r() {
          var i, n, o, s, c, d, u, p, l, m, f;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                if (1 != t && 4 != t && 5 != t) {
                  a.next = 3;
                  break
                }
                return i = wx.tcUtil.get(e.data, "locInfo.resData", {}), a.abrupt("return", void e.recommendCallBack(i));
              case 3:
                if (n = e.data.i, o = "tabs[".concat(n, "].data.poi"), s = wx.tcUtil.get(e.data, o, null), e.setData({
                    is_recommend: !1
                  }), s && (!s || s.startAddress)) {
                  a.next = 7;
                  break
                }
                return a.abrupt("return");
              case 7:
                return c = s.startLongitude, d = s.startLatitude, u = s.startCityId, p = s.startCityName, l = s.startAddress, m = {
                  city_id: u,
                  city_name: p,
                  longitude: c,
                  latitude: d,
                  point_type: "GCJ02",
                  selType: "start",
                  pointName: l,
                  need_best: !0
                }, a.next = 15, e.getNewRecommend(m);
              case 15:
                (f = a.sent) ? e.recommendCallBack(f): e.recommendCallBack();
              case 17:
              case "end":
                return a.stop()
            }
          }), r)
        })))()
      },
      recommendCallBack: function() {
        var t = this,
          e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          a = wx.tcUtil.get(e, "bestPoint", ""),
          r = null;
        if (a) {
          var i = a.name,
            n = a.latitude,
            o = a.longitude,
            s = a.poi_id,
            c = a.pop_txt,
            d = a.confirm_txt;
          r = {
            startAddress: i,
            startAddressDetail: i,
            startLatitude: n,
            startLongitude: o,
            startPoiId: s,
            pop_txt: c,
            confirm_txt: d
          }
        }
        var l = this.data.tabs[2].data.poi,
          m = this.data.tabs[3].data.poi,
          f = e.isStation || e.isNoEntryArea;
        this.setData({
          is_recommend: f,
          "tabs[2].data.bestPoint": r,
          "tabs[3].data.bestPoint": r,
          "tabs[2].data.poi": Object.assign({}, l, {
            pointShowText: f && e.sub_tip || ""
          }),
          "tabs[3].data.poi": Object.assign({}, m, {
            pointShowText: f && e.sub_tip || ""
          })
        }, (function() {
          t._getNewNearbyCarAjax({
            tabs: t.data.tabs
          });
          var e = {
            sceneCode: t.origonParams && t.origonParams[t.data.origin].sceneCode || "car_home_page",
            bizSource: t.origonParams && t.origonParams[t.data.origin].bizSource || 4
          };
          t.getSfNear(t.data.tabs, e).then((function(e) {
            var a = wx.tcUtil.get(e, "data.Data.car_sfcownercounts", "");
            a && a.carOwnerNumText && t.beacon(p, "2000", "地图车主数", "^曝光^分流:".concat(t.data.sfNearcarAB, "^文案:").concat(a.carOwnerNumText, "^参数值:").concat(a.carOwnerNum), u, "用车")
          })), t.setTabStorage()
        }));
        var h = this.data.i;
        if (2 == h || 3 == h) {
          var y = this.data.tabs[h],
            g = "^曝光^推荐上车点^".concat(y.data.poi.startCityName, "^");
          this.beacon(p, "2000", "".concat(y.name, "tab"), g, u, "用车")
        }
      },
      onBestPointStart: function() {
        var t = this,
          e = this.data,
          a = e.i,
          r = e.tabs,
          i = wx.tcUtil.get(this.data, "tabs[".concat(a, "].data.bestPoint"), ""),
          n = i.confirm_txt || "已为您切换至附近最佳上车点",
          o = Object.assign({}, r[2].data.poi, i, {
            pointShowText: n || "",
            hint: n || ""
          }),
          s = Object.assign({}, r[3].data.poi, i, {
            pointShowText: n || "",
            hint: n || ""
          });
        this.setData({
          "tabs[2].data.bestPoint": null,
          "tabs[3].data.bestPoint": null,
          "tabs[2].data.poi": o,
          "tabs[3].data.poi": s
        }, (function() {
          t.setTabStorage()
        })), this.updateMapCenter(i);
        try {
          wx.tcUtil.get(this.data, "locInfo.resData.bestPoint", {});
          var c = i || {};
          c.startLatitude, c.startLongitude
        } catch (a) {}
        this.ODChange({
          type: "rec"
        });
        var d = this.data.tabs[a],
          l = "^点击^推荐上车点^".concat(d.data.poi.startCityName, "^");
        this.beacon(p, "2000", "".concat(d.name, "tab"), l, u, "用车")
      },
      _getEndFenceYardAjax: function() {
        var t = this;
        return new Promise(function() {
          var e = i(a().mark((function e(r, i) {
            var n, o, s, c, d, u, p, l, m, f;
            return a().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  if (n = t.data.i, o = "tabs[".concat(n, "].data.siteTips"), (s = wx.tcUtil.get(t.data, o, null)) && (!s || s.endAddress)) {
                    e.next = 4;
                    break
                  }
                  return e.abrupt("return", void r(!1));
                case 4:
                  return c = s.endLongitude, d = s.endLatitude, u = s.endCityId, p = s.endCityName, l = s.endAddress, m = {
                    city_id: u,
                    city_name: p,
                    longitude: c,
                    latitude: d,
                    point_type: "GCJ02",
                    selType: "end",
                    pointName: l
                  }, e.next = 12, t.getNewRecommend(m);
                case 12:
                  f = e.sent, r(f && (f.isStation || f.isNoEntryArea) || !1);
                case 14:
                case "end":
                  return e.stop()
              }
            }), e)
          })));
          return function(t, a) {
            return e.apply(this, arguments)
          }
        }())
      },
      getWaitOrderCard: function() {
        var t = this;
        o.default.getUnionid((function(e) {
          n.commonVm.ajax4({
            data: {
              method: "car_mymultiorderlist",
              data: {}
            },
            success: function(e) {
              var a = wx.tcUtil.get(e, "data.Data.car_mymultiorderlist", ""),
                r = [];
              a && a.list && a.list.length && (r = a.list), t.setData({
                waitCardList: r
              }), r && r.length && r.forEach((function(e) {
                var a = e.title,
                  r = e.serialId,
                  i = e.useCarWay,
                  n = e.useCarType,
                  o = e.fromCityName,
                  s = e.toCityName,
                  c = "标题:".concat(a, "^订单号:").concat(r, "^订单类型:").concat(1 == i ? "机票" : "火车", "^useCarType:").concat(1 == n ? "送" : "接", "^出发城市:").concat(o, "^到达城市:").concat(s);
                t.beacon(p, "2000", "打车tab", "^曝光^待出行卡片^".concat(c), u, "用车")
              }))
            }
          })
        }))
      },
      chooseWaitCard: function(t) {
        this.isWaitIng = !1, this.istoLoc = !1;
        var e = t.currentTarget.dataset.index;
        e = Number(e);
        var a = this.data,
          r = a.curCardIndex,
          i = a.curCardData,
          n = (r = e === r ? -1 : e) > -1 && i.useCarType && this.data.waitCardList[e].useCarType != i.useCarType;
        (-1 == r || n) && (this.clearGetOff(!0), this._getLocation({
          i: 2,
          j: 0,
          productId: 19,
          fromType: 2,
          isWaitCard: !0
        }), this.istoLoc = !0, this.setData({
          waitTransData: {}
        }));
        try {
          var o = "",
            s = {};
          r > -1 ? (s = this.data.waitCardList[r], o = "^点击^选中^待出行卡片^") : i && i.useCarType && (s = i, o = "^点击^取消^待出行卡片^");
          var c = s,
            d = c.title,
            l = c.serialId,
            m = c.useCarWay,
            f = c.useCarType,
            h = c.fromCityName,
            y = c.toCityName;
          (o += "标题:".concat(d, "^订单号:").concat(l, "^订单类型:").concat(1 == m ? "机票" : "火车", "^useCarType:").concat(1 == f ? "送" : "接", "^出发城市:").concat(h, "^到达城市:").concat(y)) && this.beacon(p, "2000", "打车tab", "".concat(o), u, "用车")
        } catch (t) {}
        i = r > -1 ? this.data.waitCardList[e] : {}, this.setData({
          curCardIndex: r,
          curCardData: i
        }), i && 1 == i.useCarType ? this.waitFrom() : i && 2 == i.useCarType && this.waitTo()
      },
      waitFrom: function() {
        var t = this.data,
          e = t.curCardIndex,
          a = t.curCardData;
        if (e > -1 && 1 == a.useCarType) {
          var r = a.fromLbsInfo,
            i = {
              endAddress: r.name,
              endAddressDetail: r.address || r.name,
              endCityId: r.city_id,
              endCityName: r.city_name,
              endLatitude: r.latitude,
              endLongitude: r.longitude,
              endPoiId: r.poi_id,
              endShortCityName: r.short_city,
              endPoiName: ""
            },
            n = this.data.tabs[2].data.poi;
          this.setData({
            "tabs[2].data.poi": Object.assign({}, n, i)
          }), this.istoLoc || (this.getCurCardInfo(), this.istoLoc = !1, this.ODChange({
            type: "wait"
          })), this.prevLocTime = 0
        }
      },
      waitTo: function() {
        var t = this;
        return i(a().mark((function e() {
          var r, i, n, o, s, c, d, u, p, l, m, f, h, y, g, b, I, C, T, v, x, w, N, D, S;
          return a().wrap((function(e) {
            for (;;) switch (e.prev = e.next) {
              case 0:
                if (r = t.data, i = r.curCardIndex, n = r.curCardData, !(i > -1 && 2 == n.useCarType)) {
                  e.next = 17;
                  break
                }
                return t.isWaitIng = !0, o = n.toLbsInfo, s = {
                  coord_type: 1,
                  longitude: o.longitude,
                  latitude: o.latitude,
                  selType: "start",
                  need_best: !0,
                  loc_type: 1,
                  pointName: o.name
                }, e.next = 7, t.getNewRecommend(s);
              case 7:
                c = e.sent, d = wx.tcUtil.get(c, "recommend_station", ""), u = "";
                try {
                  p = d.bestPoiPosition || [], u = wx.tcUtil.get(d, "station_list[".concat(p[0], "].poi_list[").concat(p[1], "]"), "")
                } catch (t) {}
                l = wx.tcUtil.get(c, "no_entry_area", ""), m = "";
                try {
                  f = l.bestPoiPosition || [], m = wx.tcUtil.get(l, "station_list[".concat(f[0], "].poi_list[").concat(f[1], "]"), "")
                } catch (t) {}
                h = u || m || {}, y = {
                  latitude: c.lat || o.longitude,
                  longitude: c.lon || o.latitude,
                  Id: c.cityId,
                  poiName: c.name,
                  Name: c.cityName,
                  spotTips: c.sub_tip || "",
                  pickupSpot: h.name || "",
                  _lat: h.latitude || "",
                  _lng: h.longitude || "",
                  poiId: c.poiId || "",
                  resData: c
                }, g = y.poiName, b = y.longitude, I = y.latitude, C = y.Id, T = y.Name, v = y.poiId, x = y.spotTips, w = t.data.tabs[2].data.poi, N = t.data.tabs[3].data.poi, D = {
                  startAddress: g,
                  startAddressDetail: g,
                  startLatitude: I,
                  startLongitude: b,
                  startCityId: C,
                  startCityName: T,
                  catchLocId: t.catchLocId,
                  startPoiId: v,
                  pointShowText: x,
                  startPoiName: ""
                }, y.pickupSpot && y._lat && y._lng && (S = {
                  startAddress: y.pickupSpot,
                  startAddressDetail: y.pickupSpot,
                  startLatitude: y._lat,
                  startLongitude: y._lng,
                  startPoiName: g
                }, Object.assign(D, S), y.resData.pickupSpot = y.pickupSpot), t.setData({
                  "tabs[2].data.bestPoint": null,
                  "tabs[3].data.bestPoint": null,
                  locInfo: {
                    latitude: "39.908406",
                    longitude: "116.397528"
                  }
                }), n.orderJLat = D.startLatitude, n.orderJLog = D.startLongitude, t.setData({
                  "tabs[2].data.poi": Object.assign({}, w, D),
                  "tabs[3].data.poi": Object.assign({}, N, D),
                  locInfo: JSON.parse(JSON.stringify(y))
                }, (function() {
                  t.setTabStorage()
                })), t.prevLocTime = 0, t.getCurCardInfo(), t._getSiteTips(!0, !0), t._getNearbyCar(5), t.updateMapCenter(D), t.ODChange({
                  type: "wait"
                });
              case 17:
              case "end":
                return e.stop()
            }
          }), e)
        })))()
      },
      beaWait: function() {
        var t = "";
        if (!(this.data.waitCardList && this.data.waitCardList.length > 0)) return t;
        try {
          var e = this.data,
            a = e.curCardIndex,
            r = e.curCardData;
          if (t = a > -1 ? "待出行卡片状态:选中^" : "是否选中待出行卡片:未选中", a > -1) {
            var i = r.title,
              n = r.serialId,
              o = r.useCarWay,
              s = r.useCarType,
              c = r.fromCityName,
              d = r.toCityName;
            t += "标题:".concat(i, "^订单号:").concat(n, "^订单类型:").concat(1 == o ? "机票" : "火车", "^useCarType:").concat(1 == s ? "送" : "接", "^出发城市:").concat(c, "^到达城市:").concat(d)
          }
          return t
        } catch (t) {}
      },
      goCoupon: function() {
        if (this.data.coupon.url) {
          wx.navigateTo({
            url: "/page/home/webview/webview?src=" + encodeURIComponent(this.data.coupon.url)
          });
          var t = this.data.tabs,
            e = "机场接送";
          t && (e = (t.find((function(t, e) {
            return t.active
          })) || {}).name || e), this.beacon(p, "2000", "优惠券入口", "^二级tab:".concat(e, "^点击^"), u, "用车")
        }
      },
      goCredit: function() {
        wx.homeUtil.navigateTo({
          url: "https://wx.17u.cn/carrental/guide/service-bg"
        }), this.beacon(p, "2000", "增信提示条", "^二级tab:租车^点击^", u, "用车")
      },
      onMyPosLocate: function(t) {
        var e = t.currentTarget.dataset,
          a = e.i,
          r = e.j,
          i = e.productId,
          n = e.toset;
        if (!this.locStatus) {
          this.locStatus = !0, this._getLocation({
            i: a,
            j: r,
            productId: i,
            cache: !1,
            fromType: 1,
            needLoc: !0
          });
          try {
            1 == n ? this.beacon(p, "2000", "去定位", "^点击^分流:A^refid:".concat(wxrefid || ""), u, "用车") : this.beacon(p, "2000", f[a], "^点击^当前位置^三级tab:".concat(this.data.tabs[a].types[r].name, "^"), u, "用车")
          } catch (t) {}
        }
      },
      checkUcJump: function(t) {
        var e = this,
          a = this.data,
          r = a.i,
          i = a.j,
          n = a.tabs;
        if (0 != r && 1 != r) {
          var o = 2 == r ? wx.tcUtil.get(n, "[2].data.poi", null) : wx.tcUtil.get(n, "[3].data.poi", null);
          if (o && o.startAddress && o.endAddress) {
            if ((1 == i || 2 == r && this.data.curCardIndex > -1) && !(1 == i ? wx.tcUtil.get(n, "[2].types[1].data.time.useTime") : wx.tcUtil.get(n, "[2].types[0].data.time.useTime"))) return;
            this.checkTimer && clearTimeout(this.checkTimer), 2 == r && this.toCacheOrder(), setTimeout((function() {
              e.clearGetOff(), 2 == r && e.data.curCardIndex > -1 && e.setData({
                "tabs[2].types[0].data.time": "",
                waitTransData: {},
                curCardIndex: -1,
                curCardData: {}
              }, (function() {
                e.setTabStorage(), e._getLocation({
                  i: 2,
                  j: 0,
                  productId: 19,
                  fromType: 2
                })
              })), 2 == r && (e.setData({
                carODcurIndex: -1
              }), e.ODChange({
                type: e.odEndType
              }))
            }), 1500), t ? this.onPickupSearch() : this.checkTimer = setTimeout((function() {
              e.onPickupSearch()
            }), 1e3)
          }
        }
      },
      setSiteTips: function() {
        var t = this;
        return i(a().mark((function r() {
          var i, n, o, s, c, d, l, m, f, h;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                i = t.data, n = i.i, o = i.j, s = i.tabs, c = 2 == n || 3 == n ? "tabs[".concat(n, "].data") : "tabs[".concat(n, "].types[").concat(o, "].data"), d = wx.tcUtil.get(t.data, c), l = d.poi, m = d.siteTips, f = m.startAddress || m.endAddress || "", l = Object.assign({}, l, m, {
                  endPoiId: ""
                }), t.setData(e({}, "".concat(c, ".poi"), l)), 3 == n && t.checkUcJump(!0), m = null, t.setData(e({}, "".concat(c, ".siteTips"), m)), (h = {
                  0: "接送机tab",
                  1: "接送站tab",
                  2: "打车tab",
                  3: "跨城特惠tab"
                } [n]) && t.beacon(p, "2000", h, "^点击^三级tab:".concat(s[n].types[o].name, "^提示推荐上下车点^推荐站点名:").concat(f, "^"), u, "用车");
              case 4:
              case "end":
                return a.stop()
            }
          }), r)
        })))()
      },
      closeSiteTips: function() {
        var t = this.data,
          a = t.i,
          r = t.j,
          i = 2 == a || 3 == a ? "tabs[".concat(a, "].data.siteTips") : "tabs[".concat(a, "].types[").concat(r, "].data.siteTips"),
          n = wx.tcUtil.get(this.data, i);
        if (n) {
          var o = n.startAddress || n.endAddress || "";
          this.setData(e({}, i, null));
          var s = {
            0: "接送机tab",
            1: "接送站tab",
            2: "打车tab",
            3: "跨城特惠tab"
          } [a];
          s && this.beacon(p, "2000", s, "^关闭^三级tab:".concat(tabs[a].types[r].name, "^提示推荐上下车点^推荐站点名:").concat(o, "^"), u, "用车")
        }
      },
      delItem: function(t, a) {
        var r = wx.tcUtil.get(this.data, a, null);
        r && (t.forEach((function(t) {
          delete r[t]
        })), this.setData(e({}, a, r)))
      },
      clearGetTip: function(t, a, r) {
        var i = this,
          n = this.data.i;
        if ("off" == t) {
          var o = "tabs[".concat(n, "].data.poi");
          if (this.delItem(a, o), r) return;
          this._getSiteTips(!0, !0)
        } else "on" == t && (["tabs[2].data.poi", "tabs[3].data.poi"].forEach((function(t) {
          i.delItem(a, t)
        })), ["tabs[2].data.bestPoint", "tabs[3].data.bestPoint"].forEach((function(t) {
          i.setData(e({}, t, null))
        })))
      },
      clickTimeSelect: function(t) {
        var e = t.currentTarget.dataset,
          a = e.productId,
          r = e.initDate,
          i = void 0 === r ? "" : r,
          n = e.i,
          o = e.j;
        this._onTimeSelect({
          productId: a,
          initDate: i,
          i: n,
          j: o
        }), this.beacon(p, "2000", f[n], "^".concat(h[a], "^选择用车时间^"), u, "用车")
      },
      clickMyOrder: function(t) {
        var e, a = t.currentTarget.dataset,
          r = a.i,
          i = a.j,
          n = a.productId,
          o = a.orderId,
          s = void 0 === o ? "" : o,
          c = a.callback,
          d = (a.stationName, a.stationCode),
          l = void 0 === d ? "" : d,
          m = a.flightCode;
        e = 14 == n || 15 == n ? l : void 0 === m ? "" : m, this._onMyPickupOrderTap({
          i: r,
          j: i,
          productId: n,
          orderId: s,
          callback: c,
          number: e
        });
        var y = 1 === Number(r) ? "^选择火车站^操作:我的车次^车次:" : "^选择机场^操作:我的航班^机场名称:";
        this.beacon(p, "2000", f[r], "^".concat(h[n]).concat(y).concat(e), u, "用车")
      },
      _onMyPickupOrderTap: function(t) {
        var e = t.i,
          a = t.j,
          r = t.productId,
          i = t.orderId;
        t.callback, t.number;
        this.myOrderSelect = !0, this.myIdxs = {
          i: e,
          j: a
        };
        var n = "https://wx.17u.cn/carfe/wechat/myOrder?productId=".concat(r, "&orderId=").concat(i, "&type=").concat(this.getClickType(r), "&refId=").concat(this.homeRefid || this.data.tabs[e].refId);
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(encodeURIComponent(n), "&needwrap=1")
        })
      },
      handleflightAndStation: function(t) {
        var a = this;
        if (this.myOrderSelect) {
          try {
            var i = t || {},
              n = i.from,
              o = i.data,
              s = this.myIdxs || {},
              c = s.i,
              d = s.j;
            if (("home_usecar_flight_pickup" == n || "home_usecar_my_flight" == n || "home_usecar_my_trains" == n) && o) {
              var l, m, f = this.data.tabs[c].types,
                h = 0 == c && 1 == d,
                y = this.data.userChooseOrder;
              if (1 == d && f[d].data.order && this._needClear(c, f[d].data.order, o) && (f[d].data.order = {}, f[d].data.poi && (f[d].data.poi = null)), o.marker)
                if (1 == d) f[0].data.order || (f[0].data.order = JSON.parse(JSON.stringify(o)), y[0 === Number(c) ? 13 : 15] = o);
                else if (0 == d && (f[1].data.order || (f[1].data.order = JSON.parse(JSON.stringify(o)), y[0 === Number(c) ? 12 : 14] = o), !f[1].data.time)) {
                var g = {};
                o.endUseTime && (g = this.caltime(o.endUseTime)), f[1].data.time = r({
                  useTime: o.endUseTime
                }, g)
              }
              if (f[d].data.order = JSON.parse(JSON.stringify(o)), o.marker) try {
                var b = f[1].data.order,
                  I = f[0].data.order;
                f[1].data.order.international = 0 == (b && b.isEndCHA), b && 0 == b.isEndCHA && this.beacon(p, "2000", "接送机tab", "^曝光^接机^选择乘车人数^", u, "用车"), f[0].data.order.international = I && 0 == I.isStartCHA, I && 0 == I.isStartCHA && this.beacon(p, "2000", "接送机tab", "^曝光^送机^选择乘车人数^", u, "用车")
              } catch (t) {}
              if ((0 == c && 1 == d || 1 == c && 1 == d) && (o.startUseTime && o.endUseTime ? m = o[1 == d ? "endUseTime" : "startUseTime"] : h && o.useTime && (m = o.useTime), m)) {
                var C = {};
                m && (C = this.caltime(m)), f[d].data.time = r({
                  useTime: m
                }, C)
              }
              f[d].data.selectPerson && (f[d].data.selectPerson = null), f[d].data.siteTips = null;
              var T = "tabs[".concat(c, "].types");
              y[this.data.tabs[c].types[d].productId] = o, this.setData((e(l = {}, T, f), e(l, "userChooseOrder", y), l)), this.toUseJSTime(), this.setTabStorage(), this._getSiteTips(!0)
            }
            if ("home_usecar_train_station" == n && o) {
              var v = "tabs[".concat(c, "].types"),
                x = this.data.tabs[c].types;
              1 == d && x[d].data.order && this._needClear(c, x[d].data.order, o) && x[d].data.poi && (x[d].data.poi = null), x[d].data.order = o, this.setData(e({}, v, x), (function() {
                a.toUseJSTime(), a.setTabStorage()
              })), this._getSiteTips(!0)
            }
            if ("home_usecar_airport_terminal" == n && o) {
              var w = this.data.tabs[0].types[0].data;
              w.selectPerson && (w.selectPerson = null), w.order = o, this.setData({
                "tabs[0].types[0].data": w
              }, (function() {
                a.toUseJSTime(), a.setTabStorage()
              })), this._getSiteTips(!0)
            }
          } catch (t) {}
          this.myOrderSelect = !1
        }
      },
      _needClear: function(t, e, a) {
        var r = 0 == t ? e.flt : e.trainNum,
          i = 0 == t ? a.flt : a.trainNum;
        return r || i ? !!(!r && i || r && !i) || r !== i : e.startAddress !== a.startAddress
      },
      onFDropoffSelect: function(t) {
        var e = t.currentTarget.dataset.showName,
          a = void 0 === e ? "" : e,
          r = this.data,
          i = r.i,
          n = r.j,
          o = this.data.tabs[i].types[n],
          s = "https://wx.17u.cn/carfe/wechat/selectCity?pageType=flight&productId=13&isWx=1&hideTab=0&showName=".concat(a || "", "&refId=").concat(this.homeRefid || this.data.tabs[i].refId);
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(encodeURIComponent(s), "&needwrap=1")
        }), this.beacon(p, "2000", "接送机tab", "^".concat(o.name, "^选择机场^操作:直接选择^机场名称:").concat(a), u, "用车")
      },
      handleSelectTerminal: function(t) {
        var e = this;
        if (!this.myOrderSelect) try {
          var a = t || {},
            r = a.from,
            i = a.data;
          if ("home_usecar_airport_terminal" == r && i) {
            var n = this.data.tabs[0].types[0].data;
            n.selectPerson && (n.selectPerson = null), i.international && this.beacon(p, "2000", "接送机tab", "^曝光^送机^选择乘车人数^", u, "用车"), n.order = i, this.setData({
              "tabs[0].types[0].data": n
            }, (function() {
              e.toUseJSTime(), e.setTabStorage()
            })), this._getSiteTips(!0);
            try {
              this.beacon(p, "2000", "接送机tab", "^上下车点赋值^送我去机场^POI城市名称:".concat(i.endCityName || "", "^POI城市ID:").concat(i.endCityId || "", "^POI名称:").concat(i.endAddress || "", "^赋值方式:手动填写^赋值上/下车点:下车点^是否境外:").concat(i.international ? "是" : "否", "^"), u, "用车")
            } catch (t) {}
          }
        } catch (t) {}
      },
      onFPickupSelect: function(t) {
        var e = t.currentTarget.dataset.airportName,
          a = this.data,
          r = a.i,
          i = a.j,
          n = this.data.tabs[r].types[i],
          o = "https://wx.17u.cn/carfe/wechat/inputFlightNumber?productId=12&type=start&refId=".concat(this.homeRefid || this.data.tabs[r].refId);
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(encodeURIComponent(o), "&needwrap=1")
        }), this.beacon(p, "2000", "接送机tab", "^".concat(n.name, "^选择机场^操作:直接选择^机场名称:").concat(e), u, "用车")
      },
      handlePickupFlight: function(t) {
        var e = this;
        if (!this.myOrderSelect) try {
          var a = t || {},
            r = a.from,
            i = a.data;
          if ("home_usecar_flight_pickup" == r && i) {
            var n = this.data.tabs[0].types[1].data;
            n.order && n.order.flt !== i.flt && (n.order = {}, n.poi && (n.poi = null), n.selectPerson && (n.selectPerson = null)), i.international && this.beacon(p, "2000", "接送机tab", "^曝光^接机^选择乘车人数^", u, "用车"), n.order = i, n.time ? n.time.useTime = i.useTime : n.time = {
              useTime: i.useTime
            }, this.setData({
              "tabs[0].types[1].data": n
            }, (function() {
              e.toUseJSTime(), e.setTabStorage()
            })), this._getSiteTips(!0);
            try {
              this.beacon(p, "2000", "接送机tab", "^上下车点赋值^到机场接我^POI城市名称:".concat(i.startCityName || "", "^POI城市ID:").concat(i.startCityId || "", "^POI名称:").concat(i.startAddress || "", "^赋值方式:手动填写^赋值上/下车点:上车点^是否境外:").concat(i.international ? "是" : "否", "^"), u, "用车")
            } catch (t) {}
          }
        } catch (t) {}
      },
      clickTrainStation: function(t) {
        var e = t.currentTarget.dataset,
          a = e.productId,
          r = e.i,
          i = e.j,
          n = e.stationName,
          o = e.stationCode,
          s = void 0 === o ? "" : o;
        this._onStationSelect({
          productId: a,
          i: r,
          j: i,
          stationName: n
        }), this.beacon(p, "2000", "接送火车tab", "^".concat(h[a], "^选择火车站^操作:直接选择^车次:").concat(s), u, "用车")
      },
      _onStationSelect: function(t) {
        var e = t.productId,
          a = t.i,
          r = t.j,
          i = t.stationName;
        this.trainIdxs = {
          i: a,
          j: r
        };
        var n = "https://wx.17u.cn/carfe/wechat/selectCity?pageType=station&productId=".concat(e, "&isWx=1&hideTab=0&showName=").concat(i || "", "&refId=").concat(this.homeRefid || this.data.tabs[a].refId);
        wx.navigateTo({
          url: "/page/home/webview/webview?src=".concat(encodeURIComponent(n), "&needwrap=1")
        })
      },
      handleSelectStation: function(t) {
        var a = this;
        if (!this.myOrderSelect) try {
          var r = t || {},
            i = r.from,
            n = r.data;
          if ("home_usecar_train_station" == i && n) {
            var o = this.trainIdxs || {},
              s = o.i,
              c = o.j,
              d = this.data.tabs[s].types[c].data;
            1 == c && d.order && d.order.startAddress !== n.startAddress && (d.order = {}, d.poi && (d.poi = null)), d.order = n;
            var u = "tabs[".concat(s, "].types[").concat(c, "].data");
            this.setData(e({}, u, d), (function() {
              a.trainIdxs = null, a.toUseJSTime(), a.setTabStorage()
            })), this._getSiteTips(!0)
          }
        } catch (t) {}
      },
      ODChange: function(t) {
        this.data.i;
        this.odEndType = t && t.type || this.odEndType
      },
      handleUseCarAB: function() {
        var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        return t ? new Promise((function(e) {
          o.default.getAbTesting([t], (function(a) {
            var r = a[t] || "";
            e(r)
          }), (function() {
            e("Z")
          }))
        })) : Promise.resolve("Z")
      },
      getsfCouponInfo: function(t, e) {
        var r = this;
        return i(a().mark((function i() {
          var n, o, s, c, d;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                return n = r, o = {
                  projectId: "220",
                  positionCode: t
                }, a.next = 4, r.getDiscountInfo(o, e, 3);
              case 4:
                return s = a.sent, c = wx.tcUtil.get(s, "data.Data.searchbuttontag", ""), (e && "shunfengche" == e || "A" == r.data.sfCouponAB) && (d = "", c && c.value && (d = c.value.split("^").join("")), n.setData({
                  sfCouponInfo: d
                })), a.abrupt("return", s);
              case 8:
              case "end":
                return a.stop()
            }
          }), i)
        })))()
      },
      getDiscountInfo: function(t, e, r) {
        var o = this;
        return new Promise((function(s, c) {
          var d;
          n.commonVm.ajax4({
            url: "https://wx.17u.cn/homemarketapi/aggregator/index",
            data: {
              method: "searchbuttontag",
              data: t
            },
            success: (d = i(a().mark((function t(i) {
              var n, c;
              return a().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    if (!(n = wx.tcUtil.get(i, "data.Data.searchbuttontag", "")) || !n.value) {
                      t.next = 13;
                      break
                    }
                    if (e || 3 != r) {
                      t.next = 10;
                      break
                    }
                    if (t.t0 = o.data.sfCouponAB, t.t0) {
                      t.next = 8;
                      break
                    }
                    return t.next = 7, o.handleUseCarAB("20251128_shunquan");
                  case 7:
                    t.t0 = t.sent;
                  case 8:
                    c = t.t0, o.setData({
                      sfCouponAB: c
                    });
                  case 10:
                    s(i), t.next = 14;
                    break;
                  case 13:
                    s("");
                  case 14:
                  case "end":
                    return t.stop()
                }
              }), t)
            }))), function(t) {
              return d.apply(this, arguments)
            }),
            fail: function() {
              s("")
            }
          })
        }))
      },
      getSfNear: function(t, e) {
        var o = this,
          s = t[3].data.poi;
        if (!s || !s.startCityId) return Promise.resolve("");
        var c = r({
          startCityId: s.startCityId,
          endCityId: s.startCityId,
          startLat: s.startLatitude,
          startLon: s.startLongitude
        }, e);
        return new Promise((function(t, e) {
          var r;
          n.commonVm.ajax4({
            url: "https://wx.17u.cn/homemarketapi/aggregator/index",
            data: {
              method: "car_sfcownercounts",
              data: c
            },
            success: (r = i(a().mark((function e(r) {
              var i, n, c;
              return a().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    if (i = wx.tcUtil.get(r, "data.Data.car_sfcownercounts", ""), n = "", !i || !i.carOwnerNumText) {
                      e.next = 9;
                      break
                    }
                    if (e.t0 = o.data.sfNearcarAB, e.t0) {
                      e.next = 7;
                      break
                    }
                    return e.next = 6, o.handleUseCarAB("20251128_chezhushu");
                  case 6:
                    e.t0 = e.sent;
                  case 7:
                    c = e.t0, o.setData({
                      sfNearcarAB: c
                    }), n = "A" == c ? i.carOwnerNumText : "";
                  case 9:
                    s.nearbyCar = n, o.setData({
                      "tabs[3].data.poi": s
                    }), t(r);
                  case 10:
                  case "end":
                    return e.stop()
                }
              }), e)
            }))), function(t) {
              return r.apply(this, arguments)
            }),
            fail: function() {
              t("")
            }
          })
        }))
      },
      mapEndDataShort: function(t) {
        return {
          endAddress: t.name || t.address,
          endAddressDetail: t.fullAddress || t.address,
          endCityId: t.cityId,
          endCityName: t.cityName,
          endLatitude: t.lat,
          endLongitude: t.lon,
          endPoiId: t.poi,
          endShortCityName: t.cityShortName || t.cityName,
          endPoiName: t.name
        }
      },
      getTimeOrderInfo: function() {
        var t = this.data,
          e = t.i,
          a = t.j,
          r = t.tabs,
          i = t.order,
          n = t.userChooseOrder;
        if (0 === Number(e) || 1 === Number(e)) {
          var o = 0 === Number(e) ? "AIR_TICKET" : "TRAIN_TICKET",
            s = r[e].types[a].productId,
            c = {};
          if ((r[e].types[a].data.order || {}).marker)
            if (n[s] && n[s].startAddress) c = n[s];
            else
              for (var d = 0; d < i.length; d++)
                if (i[d].type === o) {
                  c = i[d];
                  break
                } return {
            serialId: c.orderId || "",
            useCarType: 1 === Number(a) ? 2 : 1,
            useCarWay: 0 === Number(e) ? 1 : 2,
            fromTime: c.startDate || (0 === Number(e) ? c.flightDepDate : c.trainDepDate),
            fromCityName: c.startCityName || "",
            fromStationFullName: c.startAddressDetail || "",
            toTime: c.endDate || (0 === Number(e) ? c.flightArrDate : c.trainArrDate),
            toCityName: c.endCityName || "",
            toStationFullName: c.endAddressDetail || ""
          }
        }
      },
      getTimeParams: function(t, e, o) {
        return new Promise((function(s, c) {
          var d, u = {
              startlocation: {
                longitude: t.startLongitude,
                latitude: t.startLatitude
              },
              endlocation: {
                longitude: t.endLongitude,
                latitude: t.endLatitude
              }
            },
            p = {
              orderInfo: r({}, e),
              locationInfo: r({}, u),
              productId: o
            };
          n.commonVm.ajax4({
            url: "https://wx.17u.cn/homemarketapi/aggregator/index",
            data: {
              method: "car_multiordernavigatev2",
              data: p
            },
            success: (d = i(a().mark((function t(e) {
              var r, i;
              return a().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                    r = wx.tcUtil.get(e, "data.Data.car_multiordernavigatev2", ""), i = null, r && (r.userCarTimePop || r.navInfo) && (i = {
                      userCarTimePop: r.userCarTimePop || "",
                      navInfo: r.navInfo || ""
                    }), s(i);
                  case 2:
                  case "end":
                    return t.stop()
                }
              }), t)
            }))), function(t) {
              return d.apply(this, arguments)
            }),
            fail: function() {
              s(null)
            }
          })
        }))
      },
      getTimeInitDate: function(t) {
        var e = "";
        return t && t.userCarTimePop && t.userCarTimePop.initDate && (e = t.userCarTimePop.initDate), e
      },
      toUseJSTime: function() {
        var t = this,
          n = this.data,
          o = n.i,
          c = n.j,
          d = n.tabs;
        (0 == o && 1 != c || 1 == o) && setTimeout(i(a().mark((function i() {
          var n, u, p, l, m, f, h;
          return a().wrap((function(a) {
            for (;;) switch (a.prev = a.next) {
              case 0:
                if (n = d[o].types[c].productId, u = t.getPOIStartData(), p = t.getTimeOrderInfo(), u.startAddress && u.endAddress) {
                  a.next = 3;
                  break
                }
                return a.abrupt("return");
              case 3:
                return a.next = 5, t.getTimeParams(u, p, n);
              case 5:
                if (l = a.sent) {
                  a.next = 8;
                  break
                }
                return a.abrupt("return");
              case 8:
                if (t.timeParamsObj[n] = l, m = "tabs[".concat(o, "].types[").concat(c, "].data.time"), 1 != c) {
                  a.next = 12;
                  break
                }
                return a.abrupt("return");
              case 12:
                f = t.getTimeInitDate(l), s.default.isValidDate(f) ? (h = r({
                  useTime: f
                }, t.caltime(f)), t.setData(e({}, m, h))) : t.setData(e({}, m, null));
              case 14:
              case "end":
                return a.stop()
            }
          }), i)
        }))), 100)
      },
      getJSTime: function() {
        var t = this.data,
          e = t.i,
          a = t.j;
        t.tabs[e].types[a].data.time || this.toUseJSTime()
      },
      isNeedToredis: function(t) {
        var e = this.data,
          a = e.i,
          r = e.j,
          i = e.tabs,
          n = e.curCardData,
          o = "",
          s = {},
          c = i[a].types[r].productId;
        if (2 == a) {
          var d = this.getPOIStartData();
          if (n && 2 == n.useCarType) d.startLatitude == n.orderJLat && d.startLongitude == n.orderJLog && (o = n.serialId || "");
          else if (n && 1 == n.useCarType) {
            var u = n.fromLbsInfo;
            d.endLatitude == u.latitude && d.endLongitude == u.longitude && (o = n.serialId || "")
          }
          if (t && o) {
            var p = n.fromLbsInfo,
              l = n.toLbsInfo;
            s = {
              bizType: 11,
              useCarType: n.useCarType,
              useCarWay: n.useCarWay,
              thirdOrderSerialNo: n.serialId,
              stationNo: n.stationNo,
              planDepTime: n.fromTime || "",
              startCityId: p.city_id || n.fromCityId,
              startCityName: p.short_city || n.fromCityName,
              endCityId: l.city_id || n.toCityId,
              endCityName: l.short_city || n.toCityName,
              fromStationCode: n.fromStationCode || "",
              fromStationName: p.address || "",
              fromTerminalCode: n.fromTerminalCode || "",
              toStationCode: n.toStationCode || "",
              toStationName: l.address || "",
              toTerminalCode: n.toTerminalCode || "",
              toTime: n.toTime || "",
              originPlanDepartureDate: n.originPlanDepartureDate || "",
              originPlanArrivalDate: n.originPlanArrivalDate || ""
            }
          }
        } else if (0 == a || 1 == a) {
          var m = i[a].types[r].data.order;
          if (o = m.orderId || "", t && o) {
            var f = (this.data.order || []).find((function(t) {
              return t.orderId === o
            }));
            if (!f || !f.orderId) {
              var h = this.data.userChooseOrder;
              f = h && h[c]
            }
            s = {
              bizType: c,
              type: 14 == c || 15 == c ? "station" : "airport",
              thirdOrderSerialNo: f.orderId,
              stationNo: f.number || f.flt || f.trainNum,
              planDepTime: f.startDate || (0 === Number(a) ? f.flightDepDate : f.trainDepDate),
              startCityId: f.startCityId,
              startCityName: f.startCityName,
              endCityId: f.endCityId,
              endCityName: f.endCityName,
              fromStationCode: f.startThreeCode || "",
              fromStationName: f.startAddress || "",
              toStationCode: f.endThreeCode || "",
              toStationName: f.endAddress || "",
              toTime: f.endDate || (0 === Number(a) ? f.flightArrDate : f.trainArrDate),
              fromTerminalCode: f.startTerminalNo || "",
              toTerminalCode: f.startTerminalNo || ""
            }
          }
        }
        return t ? s : o
      },
      toCacheOrder: function(t) {
        if (t || this.isNeedToredis()) {
          var e = this.isNeedToredis(!0);
          n.commonVm.ajax4({
            url: "https://wx.17u.cn/homemarketapi/aggregator/index",
            data: {
              method: "car_setredisflighttrainorder",
              data: {
                bizType: e.bizType,
                value: e
              }
            },
            success: (r = i(a().mark((function t(e) {
              return a().wrap((function(t) {
                for (;;) switch (t.prev = t.next) {
                  case 0:
                  case "end":
                    return t.stop()
                }
              }), t)
            }))), function(t) {
              return r.apply(this, arguments)
            }),
            fail: function() {}
          })
        }
        var r
      }
    }
  };
exports.default = y;