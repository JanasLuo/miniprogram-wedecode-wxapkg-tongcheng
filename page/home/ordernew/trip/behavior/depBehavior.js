var e = require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../@babel/runtime/helpers/objectSpread2");
require("../../../../../@babel/runtime/helpers/Arrayincludes");
var r = require("../../../../../@babel/runtime/helpers/toConsumableArray"),
  a = require("../../../../../@babel/runtime/helpers/defineProperty"),
  i = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  n = require("../../../../../@babel/runtime/helpers/asyncToGenerator"),
  o = (e(require("../../../../../util/regenerator-runtime")), require("../instance/instance")),
  s = e(require("./cardBehavior")),
  c = require("../bury/index.js"),
  l = require("../util/helper"),
  d = require("../util/share");
module.exports = Behavior({
  behaviors: [s.default],
  properties: {
    orderindex: {
      type: Number,
      value: -99
    },
    groupindex: {
      type: Number,
      value: -99
    }
  },
  data: {
    order: {},
    advs: {},
    packProgress: null,
    osInfo: "",
    buttonList: "",
    centerBtns: "",
    crossList: "",
    exd: {}
  },
  attached: function() {
    var e = this.properties.orderindex,
      t = this.properties.groupindex; - 99 !== e && (this.insIndex = (0, o.appendDep)(this, e, t), this._update())
  },
  detached: function() {
    null != this.insIndex && (0, o.clearInstance)(this.insIndex)
  },
  methods: {
    _getCurrentIns: function() {
      var e = this.properties.orderindex,
        t = this.properties.groupindex;
      return (0, o.getRootIns)("data.orderList[".concat(t, "].cardList[").concat(e, "]"))
    },
    _update: function() {
      var e = this;
      return n(i().mark((function t() {
        var r, a, n, s, d, u, h, p, f, g;
        return i().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (r = e._getCurrentIns()) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              if (a = "huixing" === r.projectTag, n = "jiaotonghuoche" === r.projectTag, s = "jiaotongguoneijipiao" === r.projectTag, d = "jiaotongguojijipiao" === r.projectTag, u = a || n || s || d, h = Object.assign(u ? {} : e.data.order, r)) {
                t.next = 6;
                break
              }
              return t.abrupt("return");
            case 6:
              return delete h.carSeries, delete h.hotelSeries, (0, o.mapKey2Index)(h.journeyCardUniqueKey, e.insIndex), p = "", t.prev = 8, t.next = 11, (0, l.getDeviceOsInfo)();
            case 11:
              p = t.sent, t.next = 17;
              break;
            case 14:
              t.prev = 14, t.t0 = t.catch(8), p = "ios";
            case 17:
              "huoche" == h.actureProjectTag && h.extendData && (h.extendData.ticketEntrance = e.delRepeat(h.extendData.ticketEntrance || ""), h.extendData.ticketEntrance && "--" !== h.extendData.ticketEntrance || (h.extendData.ticketEntrance = "以车站为准")), e.setData({
                order: h,
                osInfo: p,
                exd: h.extendData
              }), h.extendData && h.extendData.hotelNavigation && ("minsu" === h.projectTag ? (0, c.mainPartShow)(e.data.order, "民宿导航", "民宿导航") : (0, c.mainPartShow)(e.data.order, "酒店导航", "酒店导航")), /huoche/.test(h.actureProjectTag) && (f = h.panel && h.panel.text || "", (0, c.mainPartShow)(h, f, f)), /jipiao/.test(h.actureProjectTag) && (g = h.extendData && h.extendData.flightStatus || "", (0, c.mainPartShow)(h, g, g ? "航班动态" : "")), e.updateHook && e.updateHook(), h.reminderInfo && h.reminderInfo.intelligentReminder && (0, c.noticeShow)(h), h.orderText && (0, c.mainPartShow)(h, h.orderText, "查看订单"), "huoche" == h.projectTag && 6 == h.orderType && (0, c.evtTrack)("12306标识曝光", "^来源标识曝光^内容:12306系统同步^");
            case 20:
            case "end":
              return t.stop()
          }
        }), t, null, [
          [8, 14]
        ])
      })))()
    },
    _updateVerify: function(e) {
      var t = this._getCurrentIns();
      if (!t) return !1;
      var r = t.journeyCardUniqueKey;
      return e !== r && console.warn("更新卡片按钮「unique key」不一致"), e === r
    },
    _updateCross: function(e) {
      var t = this,
        o = e.cross,
        s = e.defaultPickup;
      if (o && this._updateVerify(o.cardUniqueKey)) {
        var l = null !== s && this._crossStateDefValue(s);
        o.crossList.map(function() {
          var e = n(i().mark((function e(n, o) {
            var s, c, l, d, u, h, p, f;
            return i().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  s = n.effectUrl, c = n.extData, l = (void 0 === c ? {} : c).replaceInfo, n.osType = t.data.osInfo, s && wx.getImageInfo({
                    src: s,
                    success: function(e) {
                      var r = "crossList[" + o + "].effectUrlWidth";
                      t.setData(a({}, r, e.width))
                    }
                  }), l && (d = l.title, u = l.labelText, h = l.jumpUrl, p = l.type, f = l.content, n.abRes = "A", u && u.length && (n.tags = r(u.slice(0, 2))), n.title = d, n.jumpUrl = h, n.t_type = p, n.t_content = f);
                case 2:
                case "end":
                  return e.stop()
              }
            }), e)
          })));
          return function(t, r) {
            return e.apply(this, arguments)
          }
        }()), this.setData({
          crossList: o.crossList,
          packProgress: l
        }), (0, c.clientPartShow)(this.data.order, o.crossList), (0, c.clientPartExtendShow)(!this.data.packProgress, this.data.order)
      }
    },
    _updateNewCross: function(e) {
      var t = this,
        r = e.ls;
      if (r && r.length) {
        var a = !1;
        r.forEach((function(e) {
          if (e) {
            var r = e.mainTitleOne || "",
              i = e.mainTitleTwo || "",
              n = e.recommendList && e.recommendList[0] || null,
              o = e.searchHotel || null;
            n && n.labelList && (n.labelList.length = n.labelList.length > 2 ? 2 : n.labelList.length);
            var s = !!o;
            if ((n || s) && "jiudian" === e.prjTag) {
              a = !0, t.setData({
                jdtit1: r,
                jdtit2: i,
                jd: n || null,
                sch: o
              });
              try {
                n && (0, c.crShow)(t.data.order, "业务2", "酒店单品", n.subTitle, 1, r + i, ""), s && (0, c.crShow)(t.data.order, "业务2", "酒店搜索", o.name, 1, r + i, o.couponText)
              } catch (e) {}
            }
          }
        })), a || this.setData({
          jd: null,
          sch: null
        })
      }
    },
    _updateButtons: function(e) {
      if (e && this._updateVerify(e.cardUniqueKey)) {
        var t = this.data.order,
          r = t.extendData,
          a = r.passengerInfo,
          i = r.slaveCardData,
          n = e.extData,
          o = (void 0 === n ? {} : n).passengerInfo,
          s = void 0 === o ? [] : o;
        a && a.length > 0 && (a.forEach((function(e) {
          s.forEach((function(t) {
            var r = t.seatNo,
              a = t.name;
            r && e.name === a && (e.seatNo = "--" === r ? "" : r)
          }))
        })), t.extendData.passengerInfo = a), "guoneijipiao" === e.actureProjectTag && i && i.length > 0 && (i.forEach((function(e) {
          e && "passengerSeat" == e.type && e.content && e.content.length > 0 && e.content.forEach((function(e) {
            s.forEach((function(t) {
              var r = t.seatNo,
                a = t.name;
              r && e.name === a && (e.seatNo = "--" === r ? "" : r)
            }))
          }))
        })), t.extendData.slaveCardData = i), this.setData({
          order: t,
          exd: t.extendData,
          slaveList: i || []
        });
        var l = [];
        e.buttonList && (l = e.buttonList.map((function(e) {
          return Object.assign(e, e.extData ? e.extData : {})
        }))), this.setData({
          buttonList: l
        }), (0, c.functionPartShow)(l, this.data.order)
      }
    },
    _updateCarSeries: function(e) {
      if (e && this._updateVerify(e.cardUniqueKey)) {
        var t = this.data.order;
        t.carSeries = e, this.setData({
          order: t
        });
        var r = this.getUseCarTrackData(e.jointType);
        (0, c.evtTrack)("串联区曝光", "^项目名称:".concat(r.scene, "^业务0^").concat(r.refId, "^").concat(e.startAddress, "^").concat(e.endAddress, "^"))
      }
    },
    delRepeat: function(e) {
      if (e) {
        var t = e.split(/,|、/);
        if (t && t.length) return r(new Set(t)).join(",")
      }
      return ""
    },
    getUseCarTrackData: function(e) {
      var t = {};
      switch (e) {
        case "1":
          t = {
            scene: "125",
            refId: "1315291012"
          };
          break;
        case "2":
          t = {
            scene: "126",
            refId: "1315283754"
          };
          break;
        case "3":
          t = {
            scene: "127",
            refId: "1315287480"
          };
          break;
        case "4":
          t = {
            scene: "128",
            refId: "1731060934"
          };
          break;
        case "5":
          t = {
            scene: "129",
            refId: "1732468145"
          };
          break;
        case "6":
          t = {
            scene: "130",
            refId: "1316249683"
          };
          break;
        case "7":
          t = {
            scene: "131",
            refId: "1315293272"
          }
      }
      return t
    },
    closeCarSeries: function(e) {
      var t = this.data.order;
      if (t && t.carSeries) {
        var r = this.getUseCarTrackData(t.carSeries.jointType),
          a = t.carSeries.startAddress,
          i = t.carSeries.endAddress,
          n = {
            closeJointTripCardUniqueKey: t.carSeries.cardUniqueKey
          };
        (0, l._fetchData)(n, "/mytourcross/cross/closetrip"), delete t.carSeries, this.setData({
          order: t
        }), (0, c.evtTrack)("串联区点击", "^项目名称:".concat(r.scene, "^点击关闭^业务0^").concat(r.refId, "^").concat(a, "^").concat(i, "^"))
      }
    },
    goCarSeries: function(e) {
      var t = this.data.order;
      if (t && t.carSeries) {
        if ("1" === t.carSeries.redisInterfaceSwitch) {
          var r = t.carSeries.bizType;
          if (r) {
            var a = o.getRootIns && (0, o.getRootIns)() || null;
            if (a) {
              var i = wx.tcUtil.get(a, "data.orderList", null),
                n = this.getUseCarCacheData(i, t.carSeries) || null;
              if (n) {
                var s = {
                    bizType: r,
                    value: n,
                    source: t.carSeries.source
                  },
                  d = wx.tcUtil.getUser() || {};
                (0, l._fetchData)(s, "/carbff/transfer/setRedisFlightTrainOrder", "POST", {
                  tcchannel: "852",
                  tcunionid: d.unionId || ""
                })
              }
            }
          }
        }
        t.carSeries.jumpUrl && this._singleOpenUrl(t.carSeries.jumpUrl);
        var u = this.getUseCarTrackData(t.carSeries.jointType);
        (0, c.evtTrack)("串联区点击", "^项目名称:".concat(u.scene, "^点击预订^业务0^").concat(u.refId, "^").concat(t.carSeries.startAddress, "^").concat(t.carSeries.endAddress, "^"))
      }
    },
    getUseCarCacheData: function(e, t) {
      if (!e || !t) return null;
      var r = t || {},
        a = r.jointType,
        i = r.cardUniqueKey,
        n = r.nextCardUniqueKey;
      if (!["4", "5", "6", "7"].includes(a)) return null;
      var o = this.findCardByKey(e, i);
      if (o && ["4", "6"].includes(a) && i && (i.startsWith("huoche") || i.startsWith("guoneijipiao"))) return this.getJiHuoOrderData(o, t);
      var s = this.findCardByKey(e, n);
      if (!o || !s) return null;
      var c = o.projectTag,
        l = !c || "huoche" != c && "guoneijipiao" != c ? s : o;
      return c && l ? this.getJiHuoOrderData(l, t) : null
    },
    getJiHuoOrderData: function(e, t) {
      if (!e || !t) return null;
      var r = e.projectTag;
      if ("huoche" != r && "guoneijipiao" != r) return null;
      var a = {
        bizType: t.bizType,
        useCarType: t.useCarType,
        useCarWay: t.useCarWay,
        thirdOrderSerialNo: e.orderSerialId,
        planDepTime: e.localStartDateTime,
        startCityId: wx.tcUtil.get(e, "startCity.cityId", ""),
        startCityName: wx.tcUtil.get(e, "startCity.cityName", ""),
        endCityId: wx.tcUtil.get(e, "destinationCity.cityId", ""),
        endCityName: wx.tcUtil.get(e, "destinationCity.cityName", ""),
        fromStationCode: wx.tcUtil.get(e, "startCity.stationCode", ""),
        fromStationName: wx.tcUtil.get(e, "startCity.stationName", ""),
        toStationCode: wx.tcUtil.get(e, "destinationCity.stationCode", ""),
        toStationName: wx.tcUtil.get(e, "destinationCity.stationName", ""),
        toTime: e.localEndDateTime
      };
      return "huoche" == r && (a.stationNo = wx.tcUtil.get(e, "extendData.trainNo", ""), a.fromTerminalCode = "", a.toTerminalCode = ""), "guoneijipiao" == r && (a.stationNo = wx.tcUtil.get(e, "extendData.flightNo", ""), a.fromTerminalCode = wx.tcUtil.get(e, "startCity.stationPort", ""), a.toTerminalCode = wx.tcUtil.get(e, "destinationCity.stationPort", ""), a.originPlanDepartureDate = e.localStartDateTime, a.originPlanArrivalDate = e.localEndDateTime), a
    },
    findCardByKey: function(e, t) {
      if (!e || !t || !Array.isArray(e) || 0 === e.length) return null;
      for (var r = 0; r < e.length; r++) {
        var a = (e[r] || {}).cardList;
        if (a && Array.isArray(a) && 0 !== a.length)
          for (var i = 0; i < a.length; i++) {
            var n = a[i];
            if (n && n.journeyCardUniqueKey === t) return n
          }
      }
      return null
    },
    _updateHotelSeries: function(e) {
      if (e && this._updateVerify(e.cardUniqueKey)) {
        if (e.cityName && e.cityName.length > 7 && (e.cityName = e.cityName.substring(0, 6) + "…"), e.title && e.replaceText && e.title.indexOf(e.replaceText) > -1) {
          var t = e.title.split(e.replaceText);
          e.title1 = t[0], e.title2 = t[1]
        } else e.title1 = e.title || "", e.replaceText = "";
        if (e.labels && e.labels.length) {
          var r = e.labels.length;
          e.labels.length = r > 3 ? 3 : r
        } else e.labels = null;
        var a = this.data.order;
        a.hotelSeries = e, this.setData({
          order: a
        }), (0, c.evtTrack)("串联区曝光", "^项目名称:".concat(this.getHotelSeriesTrack(e.jointType), "^业务2^"))
      }
    },
    goHotelSeries: function(e) {
      var t = this.data.order;
      t && t.hotelSeries && (t.hotelSeries.jumpUrl && this._singleOpenUrl(t.hotelSeries.jumpUrl), (0, c.evtTrack)("串联区点击", "^项目名称:".concat(this.getHotelSeriesTrack(t.hotelSeries.jointType), "^点击预订^业务2^")))
    },
    closeHotelSeries: function(e) {
      var t = this.data.order;
      if (t && t.hotelSeries) {
        var r = this.getHotelSeriesTrack(t.hotelSeries.jointType),
          a = {
            closeJointTripProjectType: "hotel",
            closeJointTripCardUniqueKey: t.hotelSeries.cardUniqueKey
          };
        (0, l._fetchData)(a, "/mytourcross/cross/closetrip"), delete t.hotelSeries, this.setData({
          order: t
        }), (0, c.evtTrack)("串联区点击", "^项目名称:".concat(r, "^点击关闭^业务2^"))
      }
    },
    getHotelSeriesTrack: function(e) {
      var t = "";
      switch (e) {
        case "1":
          t = "火火串联行程酒店";
          break;
        case "2":
          t = "飞火串联行程酒店";
          break;
        case "3":
          t = "火飞串联行程酒店";
          break;
        case "4":
          t = "机机串联行程酒店"
      }
      return t
    },
    unfollowFlight: function() {
      var e = this.data.order,
        t = {
          depPortCode: wx.tcUtil.get(e, "firstOrder.vehicle.depAirPortCode", ""),
          arrPortCode: wx.tcUtil.get(e, "firstOrder.vehicle.arrAirPortCode", ""),
          flightDate: wx.tcUtil.get(e, "firstOrder.vehicle.depDateTime", ""),
          flightNo: wx.tcUtil.get(e, "firstOrder.vehicle.vehicleNo", "")
        };
      (0, l._fetchData)(t, "/mytourapi/flight/unfollow").then((function(e) {
        setTimeout((function() {
          (0, o.getRootIns)().notRefreshToast = !0, (0, o.getRootIns)().onPullDownRefresh(1)
        }), 1e3), wx.showToast({
          title: "已取消关注！",
          icon: "none"
        })
      })).catch((function(e) {
        wx.showToast({
          title: "取消失败，请稍后再试！",
          icon: "none"
        })
      }))
    },
    _upShowCalen: function(e) {
      this.setData({
        isShowAddCalenBtn: e
      })
    },
    btnClickForFuncArea: function(e) {
      var t = this;
      return n(i().mark((function r() {
        var n, s, u, h, p, f, g, v, T, m, x, y, b, S, k, C, w, j, D, U, I, P;
        return i().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (n = e.target, (s = e.currentTarget).dataset.detail || n.dataset.detail) {
                r.next = 3;
                break
              }
              return r.abrupt("return");
            case 3:
              if (u = s.dataset.detail || n.dataset.detail, h = "[object Object]" === Object.prototype.toString.call(u) ? u : JSON.parse(u), f = (p = h || {}).butText, g = p.optMode, v = p.expResult_Advisory, T = p.newJumpUrl_Advisory, !("A" === v && T && (0, l.compareVersion)("2.19.0") >= 0)) {
                r.next = 9;
                break
              }
              wx.openCustomerServiceChat({
                extInfo: {
                  url: T
                },
                corpId: "ww05e58247d24a116f",
                fail: function(e) {
                  (0, c.evtTrack)("功能区点击", "^在线咨询^微信客服跳转失败^".concat(e && e.errMsg || "", "^"))
                }
              }), r.next = 36;
              break;
            case 9:
              if ("分享行程" != f) {
                r.next = 35;
                break
              }
              if (wx.showLoading({
                  title: "加载中...",
                  mask: !0
                }), m = t.data.order, x = (void 0 === m ? {} : m).journeyCardUniqueKey, y = (0, o.getRootIns)().getShareDta(x) || {}, b = y.shareid, S = y.imgurl, console.log("---缓存的分享 id + img---\x3e", b, S), r.t0 = b, r.t0) {
                r.next = 18;
                break
              }
              return r.next = 17, (0, d.saveTripData)(t.data.order);
            case 17:
              b = r.sent;
            case 18:
              if (b) {
                r.next = 20;
                break
              }
              return r.abrupt("return", (wx.hideLoading(), void wx.showToast({
                title: "行程分享失败，请稍后再试！",
                icon: "none"
              })));
            case 20:
              return k = (0, d.getShMoneyState)(), r.next = 23, (0, d.getPrivacyState)();
            case 23:
              if (C = r.sent, S) {
                r.next = 29;
                break
              }
              return w = (0, d.dealTripOrder)(t.data.order), r.next = 28, (0, d.drawShareImg)(t, "#tripCdCanvas", w);
            case 28:
              S = r.sent;
            case 29:
              (0, o.getRootIns)().saveShareDta(x, {
                shareid: b,
                imgurl: S
              }), j = t.data.order.projectTag, U = {
                buttonType: "windowSharePanelShow",
                modalData: {
                  shareid: b,
                  imgurl: S,
                  isShMny: k,
                  isShowPsg: C,
                  defImg: "https://pic5.40017.cn/i/ori/1tnGxqMu63u.jpg",
                  pj: j,
                  opt: D = "capture" == g ? "截屏分享" : "分享行程按钮"
                }
              }, (0, o.getRootIns)().showTripModal(U), setTimeout((function() {
                wx.hideLoading()
              }), 100), (0, c.evtTrack)("分享行程弹窗曝光", "^项目名称:".concat(j, "^方式:").concat(D, "^分享至微信好友^是否有活动:").concat(k ? "是" : "否", "^是否公开个人信息:").concat(C ? 1 : 0, "^").concat(b, "^ab实验分流版本:A^")), r.next = 36;
              break;
            case 35:
              t.btnClickMethod(h), "101" === h.buttonId && ((0, o.getRootIns)().ycJumpWithRed = !0, "1" === h.isHot) && (I = t.data.buttonList) && I.length && (P = I.findIndex((function(e) {
                return "101" === e.buttonId
              }))) > -1 && t.setData(a({}, "buttonList[".concat(P, "].isHot"), "0"));
            case 36:
              "capture" != g && (0, c.functionPartClick)(h.butText, h.title, t.data.order);
            case 37:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    btnClickForPanel: function(e) {
      var t = e.currentTarget.dataset,
        r = t.btn,
        a = t.panel,
        i = t.from,
        n = {
          URL: this._singleOpenUrl,
          DIALOG: this.showActionSheet
        };
      if (a) {
        var o = a.action && a.action.toUpperCase() || "";
        if ("singleFlight" != i || "DIALOG" != o) {
          var s = n[o];
          if (s) {
            s.call(this, "URL" === o ? a.url : a);
            var l = /huoche|transfer|japoitrain|huixing|jiaotonghuoche/.test(this.data.order.actureProjectTag) ? "经停信息" : "航班动态";
            r && (0, c.mainPartClick)(this.data.order, r, l)
          }
        }
      }
    },
    btnTapForFlight: function(e) {
      var t = this;
      return n(i().mark((function r() {
        var a, n, s, l, d, u, h, p, f, g, v, T, m, x, y, b, S, k;
        return i().wrap((function(r) {
          for (;;) switch (r.prev = r.next) {
            case 0:
              if (a = (e || {}).currentTarget.dataset, n = a.btn, s = a.panel) {
                r.next = 3;
                break
              }
              return r.abrupt("return");
            case 3:
              if (!(l = s.panelList || []).length) {
                r.next = 26;
                break
              }
              for (d = t.data.order, u = d.startCity.cityName || "", h = d.destinationCity.cityName || "", p = [], f = 0; f < l.length; f += 2) p.push(l.slice(f, f + 2));
              for (g = [], v = 0; v < p.length; v++) 2 === (T = p[v]).length && (m = {
                sAirport: T[0].stationName || "",
                eAirport: T[1].stationName || "",
                sTerminal: T[0].terminal || "",
                eTerminal: T[1].terminal || "",
                sDate: T[0].currDate || "",
                eDate: T[1].currDate || "",
                sTime: T[0].currTime || "--:--",
                eTime: T[1].currTime || "--:--",
                duration: T[1].duration || "",
                sSub: T[0].subTitle || "",
                sTransfer: T[0].transferStopOverDesc || "",
                eStop: T[1].transferStopOverDesc || ""
              }, g.push(m));
              if (g.length && (u || (u = g[0].sAirport), h || (h = g[g.length - 1].eAirport)), !(g.length && u && h && ((0, o.getRootIns)().setData({
                  canScroll: !1
                }), t.showInfoPopup({
                  sCity: u,
                  eCity: h,
                  ls: g,
                  only: 1 == g.length
                }, "windowStopTransfer"), g.length > 1))) {
                r.next = 26;
                break
              }
              x = (0, o.getRootIns)().tfpx(536), y = 0, b = 0;
            case 12:
              if (!(b < g.length)) {
                r.next = 25;
                break
              }
              if (0 == b) {
                r.next = 18;
                break
              }
              return r.next = 16, (0, o.getRootIns)().getPos(".mytrip >>> #stScrollItem_".concat(b, "_t"));
            case 16:
              (S = r.sent) && (y += S.height);
            case 18:
              return r.next = 20, (0, o.getRootIns)().getPos(".mytrip >>> #stScrollItem_".concat(b));
            case 20:
              (k = r.sent) && (y += k.height);
            case 22:
              b++, r.next = 12;
              break;
            case 25:
              console.log("------\x3e", y, x), y > x && (0, o.getRootIns)().setData({
                canScroll: !0
              });
            case 26:
              n && (0, c.mainPartClick)(t.data.order, n, "经停中转弹层");
            case 27:
            case "end":
              return r.stop()
          }
        }), r)
      })))()
    },
    cardContentClick: function(e) {
      this.checkOrderDetail(e, "content")
    },
    cardStateClick: function(e) {
      this.checkOrderDetail(e)
    },
    cardTransitClick: function(e) {
      (0, c.evtTrack)("功能区点击", "^点击^经停^");
      var t = e.stopInfo;
      t && t.length > 0 && (this.showInfoPopup({
        popType: "1",
        title: "经停信息",
        list: t
      }), (0, c.evtTrack)("经停弹框", "^点击^经停弹框^"))
    },
    viceCardItemClick: function(e) {
      var t = e.currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = (void 0 === r ? {} : r).vice;
      a && "checkInCounter" == a.type && ((0, c.evtTrack)("副卡点击", "^项目名称:".concat(wx.tcUtil.get(this, "data.order.actureProjectTag", ""), "^值机^")), a.popShow && (this.showInfoPopup({
        popType: "2",
        title: "值机柜台",
        list: a.content,
        tips: a.ticketExemption
      }), (0, c.evtTrack)("值机柜台弹框", "^点击^值机柜台弹框^")))
    },
    showInfoPopup: function(e) {
      var r = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "windowFlightInfoShow",
        a = {
          buttonType: r,
          modalData: t({}, e)
        };
      (0, o.getRootIns)().showTripModal(a)
    },
    checkOrderDetail: function(e, t) {
      var r = this.data.order,
        a = {
          title: "抱歉，该订单暂不支持查看订单详情",
          icon: "none",
          mask: !0,
          duration: 2e3
        };
      if ("huixing" == r.projectTag || "jiaotonghuoche" == r.projectTag || "jiaotongguoneijipiao" == r.projectTag || "jiaotongguojijipiao" == r.projectTag) {
        var i = (e || {}).currentTarget,
          n = (void 0 === i ? {} : i).dataset,
          o = (void 0 === n ? {} : n).point;
        r.trkPoint = o || "卡片区^"
      }
      if (e && e.currentTarget && "text" === e.currentTarget.dataset.type || e && e.target && "text" === e.target.dataset.type ? (0, c.mainPartClick)(r, r.orderText, "查看订单") : (0, c.mainPartClick)(r, "点击卡片", "点击卡片"), "1" != r.isCompany)
        if (r.orderUrl) {
          var s = ("content" == t ? r.jumpUrl : r.orderUrl) || "",
            l = "guoneijipiao" == r.projectTag && 0 == s.indexOf("https://wx.17u.cn/tripservice/flightTrip");
          this.openUrl({
            jumpUrl: s,
            isNewPageCanShare: l
          })
        } else wx.showToast(a);
      else wx.showToast(a)
    },
    checkTopTips: function() {
      var e = this.data.order.reminderInfo.intelligentReminderUrl,
        t = this.data.order.reminderInfo.reminderType;
      if ("0" === t || "1" === t) {
        var r = getApp();
        r.orderTravelGlobal = r.orderTravelGlobal || {}, r.orderTravelGlobal.isRefresh = !0
      }
      e && this._singleOpenUrl(e), (0, c.noticeClick)(this.data.order)
    },
    crossAreaFold: function() {
      var e = this.data.packProgress;
      this.setData({
        packProgress: !e
      }), (0, c.clientPartExtendClick)(!e, this.data.order)
    },
    _singleOpenUrl: function(e) {
      var t = {
        jumpUrl: e
      };
      this.openUrl(t)
    },
    guideClick: function(e) {
      var t = e.currentTarget.dataset.jumpurl;
      t ? this.openUrl({
        jumpUrl: t
      }) : this.cardContentClick()
    },
    crossTapHandle: function(e) {
      var t = (e || {}).currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = (void 0 === r ? {} : r).idx,
        i = this.data.crossList[a];
      if (i) {
        if ("去分享" == i.buttonText) {
          var n = {
              buttonId: "2",
              butText: "分享行程",
              optMode: "shelf"
            },
            o = {
              target: {
                dataset: {
                  detail: n
                }
              },
              currentTarget: {
                dataset: {
                  detail: n
                }
              }
            };
          this.btnClickForFuncArea(o)
        } else this.openUrl({
          appId: i.appId || "",
          jumpUrl: i.appId ? i.appPath : i.jumpUrl,
          switchTab: (i.extData || {}).switchTab
        });
        (0, c.clientPartClick)(this.data.order, this.data.crossList[a], a)
      }
    },
    _fetchSyncDataFail: function(e) {
      var t = this.data.order;
      "carSeries" == e ? delete t.carSeries : "hotelSeries" == e ? delete t.hotelSeries : "newcross" == e && this.setData({
        jd: null,
        sch: null
      }), this.setData({
        button: {
          buttonList: "",
          centerBtns: ""
        },
        cross: {
          crossList: ""
        }
      } [e] || {})
    },
    _crossStateDefValue: function(e) {
      return null != this.data.packProgress ? this.data.packProgress : e === this.data.order.cardNo
    },
    commBtnTap: function(e) {
      var t = e.currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = (void 0 === r ? {} : r).btn;
      a && a.btnUrl && this.openUrl({
        jumpUrl: a.btnUrl
      })
    },
    jumpRc: function(e) {
      var t = e.currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = (void 0 === r ? {} : r).rc || {},
        i = a.btnUrl,
        n = a.mainTitle,
        o = a.subTitle;
      i && this.openUrl({
        jumpUrl: i
      }), (0, c.crClick)(this.data.order, "业务2", "酒店单品", o, 1, n, "")
    },
    jumpSch: function(e) {
      var t = (e || {}).currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = void 0 === r ? {} : r,
        i = a.mtit,
        n = a.sch || {},
        o = n.btnUrl,
        s = n.name,
        l = n.couponText;
      o && this.openUrl({
        jumpUrl: o
      }), (0, c.crClick)(this.data.order, "业务2", "酒店搜索", s, 1, i, l)
    },
    jumpRideCode: function(e) {
      var t = (e || {}).currentTarget,
        r = (void 0 === t ? {} : t).dataset,
        a = void 0 === r ? {} : r,
        i = a.psg,
        n = a.pj;
      i && i.qrcodeUrl && this.openUrl({
        jumpUrl: i.qrcodeUrl
      }), (0, c.evtTrack)("副卡点击", "^项目名称:".concat(n, "^乘车码^"))
    }
  }
});