require("../../../../../@babel/runtime/helpers/Arrayincludes");
var t = require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../../@babel/runtime/helpers/typeof");
var r = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(t) {
    return e(t)
  } : function(t) {
    return t && "function" == typeof Symbol && t.constructor === Symbol && t !== Symbol.prototype ? "symbol" : e(t)
  },
  i = require("../../common/js/api/common"),
  n = require("../../../../mergeTraincommon/script/tUtil"),
  o = ["0y12306fkyd", "5y12306yjyd", "10yyjydhbxd", "ywjpzhb", "10yptydzxxzy", "1", "10dzkpbmdlydfkydtc", "10dzkpbmdlyd", "10dzkpbmdlydyjydtc", "10dzkpbmdlydtscjtc", "12306dlymdIptyd", "bianjiegoupiao", "15dzkpbjsydzxxzy"],
  a = {
    "5y12306yjyd": "12306youxiang",
    "10yptydzxxzy": "normal",
    "15dzkpbjsydzxxzy": "fast"
  },
  c = require("../../../../../util/util"),
  h = {
    1: "小型飞机",
    2: "中型飞机",
    3: "大型飞机"
  };
module.exports = Behavior({
  methods: {
    validateChooseWoShelfs: function(t, e) {
      var r = !0;
      return (t || []).forEach((function(t) {
        if (t && t.length && !t.every((function(t) {
            return !t.salePrice
          }))) {
          var i = (t || []).reduce((function(t, e) {
            return e ? t + e.num : t
          }), 0);
          i > 0 && i !== e.length && (r = !1)
        }
      })), r
    },
    trackByIflightLoaded: function() {
      try {
        var t = this.data.TIData || {};
        if ("iflight_mix" !== t.iFlightScene) return;
        var e = this.data.planInfo || {},
          r = e.trafficInfos || [],
          i = r[0],
          o = r[1];
        if (!i || !o) return;
        var a = e.fromCity,
          u = e.toCity,
          d = i.fromDateTime,
          f = o.toDateTime,
          s = Number(i.runTimeSpan) + Number(o.runTimeSpan),
          l = r.find((function(t) {
            return "I" === t.routeType
          })) || {},
          p = r.find((function(t) {
            return "T" === t.routeType
          })) || {},
          y = l.seating || {},
          S = h[l.equipmentType],
          m = [y.adtPrice && y.adtPrice.price ? "成人￥" + y.adtPrice.price : "", y.chdPrice && y.chdPrice.price ? "儿童￥" + y.chdPrice.price : "", y.infPrice && y.infPrice.price ? "婴儿￥" + y.infPrice.price : ""].filter((function(t) {
            return !!t
          })).join(","),
          v = t.iFlightRefId,
          x = l.stops || [],
          b = ["refid:[" + v + "]", "起抵城市:" + a + "-" + u, "城市三字码:[" + i.depCityCode + "-" + o.arrCityCode + "]", "起抵车站：[" + p.fromStation + "-" + p.toStation + "]", "车站三字码:[" + p.fromStationCode + "-" + p.toStationCode + "]", "起抵机场:" + l.fromStation + l.fromAirportTerminal + "-" + l.toStation + l.toAirportTerminal, "起抵机场三字码:" + l.fromStationCode + "-" + l.toStationCode, "起抵时间:" + c.format(d, "YYYY/MM/DD,www,HH:mm") + "-" + c.format(f, "YYYY/MM/DD,www,HH:mm"), "当前日期:" + c.format(new Date, "YYYY-MM-DD,HH:mm,www"), "耗时:" + s + "分钟", "中转次数: " + (x.length + 1), "中转机场:", "航班号:" + l.trafficNo, "机型:" + S, "产品标识:", "航线类型:[空铁]", "票价:" + m];
        n.pushEvent("hxwx-b2-hxhbk-load", b.join("^")), this.iflightMixTrackData = b
      } catch (t) {}
    },
    trackByIflightMixOrder: function() {
      try {
        var t = this.data.TIData || {};
        if ("iflight_mix" !== t.iFlightScene) return;
        var e = (this.data.planInfo || {}).trafficInfos || [],
          r = e[0],
          i = e[1];
        if (!r || !i) return;
        var o = e.find((function(t) {
            return "I" === t.routeType
          })) || {},
          a = (e.find((function(t) {
            return "T" === t.routeType
          })) || {}).seating || {},
          c = (o.seating || {}).product.code + "/" + a.seatClassCode,
          h = [].concat(function(t) {
            if (Array.isArray(t)) {
              for (var e = 0, r = Array(t.length); e < t.length; e++) r[e] = t[e];
              return r
            }
            return Array.from(t)
          }(this.iflightMixTrackData || []), ["productCode:[" + c + "]", "乘机人数量:成人" + t.adtNum + ",儿童" + t.chdNum + ",婴儿" + t.infNum]).join("^");
        n.pushEvent("hxwx-b2-hxhbk-order", h)
      } catch (t) {}
    },
    trackByIflightMixOrdered: function(t) {
      try {
        if ("iflight_mix" !== (this.data.TIData || {}).iFlightScene) return;
        if (!t) return;
        var e = "订单号：[" + t + "]";
        n.pushEvent("hxwx-b2-hxhbk-orderok", e)
      } catch (t) {}
    },
    getSeatServiceSwitch: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, r) {
            return function i(n, o) {
              try {
                var a = e[n](o),
                  c = a.value
              } catch (t) {
                return void r(t)
              }
              return a.done ? void t(c) : Promise.resolve(c).then((function(t) {
                i("next", t)
              }), (function(t) {
                i("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function r() {
        var o, a, c, h, u, d;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              return o = {
                key: "hxBook2SeatServiceConf"
              }, t.next = 3, (0, i.getCommonConfig)(o);
            case 3:
              if (t.t0 = t.sent, t.t0) {
                t.next = 6;
                break
              }
              t.t0 = {};
            case 6:
              a = t.t0, c = n.shortObj(a, "data.hxBook2SeatServiceConf.trainWithSameTrain.openSeatService", !1), h = n.shortObj(a, "data.hxBook2SeatServiceConf.trainWithSameTrain.support12306Split", !1), u = n.shortObj(a, "data.hxBook2SeatServiceConf.treeRoutes.openSeatService", !1), d = n.shortObj(a, "data.hxBook2SeatServiceConf.treeRoutes.support12306Split", !1), e.setData({
                twsSeatServiceSwitch: c,
                twsSeatServiceSupport12306Split: h,
                tttSeatServiceSwitch: u,
                tttSeatServiceSwitchSupport12306Split: d
              });
            case 12:
            case "end":
              return t.stop()
          }
        }), r, e)
      })))()
    },
    initTRShelf: function() {
      var t = (this.data.allAddValue || []).filter((function(t) {
          var e = n.shortObj(t, "extendInfo.huiXingMutexCode", "");
          return o.includes(e)
        })),
        e = t && t.length ? t[0] : null,
        r = this.data.bookType,
        i = n.shortObj(e, "extendInfo.huiXingMutexCode", "");
      this.setData({
        curChannelShelf: e,
        curChannelBookType: r,
        curChannelShelfId: i
      })
    },
    showTRShelfDesc: function(t) {
      var e = t && t.detail || {},
        r = this.data.insMask;
      r.visible = !0, r.title = e.productName, r.content = n.shortObj(e, "extendInfo.configTextList.productServiceDes", "").replace(/&nbsp;/g, ""), this.setData({
        insMask: r
      }), this.trackNewShelfSeat("detail-click", [e], e.shelfCode)
    },
    selectTRShelf: function(t) {
      var e = t && t.detail || {},
        r = e.item,
        i = e.curChecked,
        o = !!e.skipRefresh;
      if (e.isInit, r) {
        var c = this.data.curChannelShelf,
          h = n.shortObj(c, "extendInfo.huiXingMutexCode", ""),
          u = this.data.allAddValue || [],
          d = n.shortObj(r, "extendInfo.huiXingMutexCode", ""),
          f = a[d];
        if (i) {
          var s = u.filter((function(t) {
            var e = n.shortObj(t, "extendInfo.huiXingMutexCode", "");
            return h !== e && d !== e
          }));
          r && f && s.push(r);
          var l = "12306split" === f;
          this.setData({
            allAddValue: s,
            bookType: f,
            is12306Split: l,
            splitToMergeFalg: !1
          })
        }
        if (!i) {
          var p = this.deepCopy(u);
          h && (p = u.filter((function(t) {
            var e = n.shortObj(t, "extendInfo.huiXingMutexCode", "");
            return e !== d && e !== h
          }))), c && p.push(c);
          var y = this.data.curChannelBookType,
            S = "12306split" === y;
          this.setData({
            allAddValue: p,
            bookType: y,
            is12306Split: S
          }), S && this.data.splitToMerge && this.new12306SplitToMerge(!0)
        }
        o || (this.initTitle(), this.setData({
          choosedSeatShelf: []
        }), this.getSeatList(), this.setPriceDetail())
      }
    },
    deepCopy: function(t) {
      if ("object" !== (void 0 === t ? "undefined" : r(t)) || null === t) return t;
      var e = Array.isArray(t) ? [] : {};
      for (var i in t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = "object" === r(t[i]) ? this.deepCopy(t[i]) : t[i]);
      return e
    },
    handleTrackByTRShelf: function(t) {
      var e = t.detail || {},
        r = !!e.checked,
        i = e.item;
      i && this.trackNewShelfSeat(r ? "click" : "cancel", [i], i.shelfCode)
    },
    showTRShelf: function(t) {
      try {
        var e = (t && t.detail || {}).showProduct;
        if (!e) return;
        this.trackNewShelfSeat("show", [e], e.shelfCode)
      } catch (t) {}
    },
    handleConvenientTrack: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = t.detail || {},
        r = e.shelf || {},
        i = e.action;
      r.products && r.products.length && this.trackNewShelfSeat(i, r.products, r.shelfCode)
    }
  }
});