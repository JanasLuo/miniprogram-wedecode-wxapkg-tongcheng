require("../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function r(a, i) {
        try {
          var s = t[a](i),
            o = s.value
        } catch (e) {
          return void n(e)
        }
        return s.done ? void e(o) : Promise.resolve(o).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}

function n(e, t, n) {
  return t in e ? Object.defineProperty(e, t, {
    value: n,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = n, e
}
var r, a = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var r in n) Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
    }
    return e
  },
  i = require("../../utils/index"),
  s = require("../../../../mergeTraincommon/new/script/api.js"),
  o = require("../../../../mergeTraincommon/new/script/reqService.js"),
  c = (r = o) && r.__esModule ? r : {
    default: r
  },
  u = require("../../utils/orderUtils.js"),
  p = require("../../utils/submitFailHandler.js"),
  l = require("../../../../mergeTraincommon/new/script/base"),
  d = require("../../../../mergeTraincommon/new/script/enum.js"),
  h = require("../../common/shelf"),
  f = require("./computePriceDetail"),
  m = require("../../utils/polling"),
  g = require("../../utils/enums"),
  y = require("../../../../mergeTraincommon/new/model/passenger/index"),
  b = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js")),
  v = require("../../../../mergeTraincommon/script/user.js"),
  P = require("../../../../mergeTraincommon/new/store/store").trainStore,
  k = getApp();
(0, i.createComponent)({
  data: {
    trainInfo: {},
    seatInfo: {},
    channelInfo: {},
    account: "",
    passengerData: {
      passengers: [],
      phone: ""
    },
    priceDetail: a({}, f.PRICE_DETAIL_INIT),
    onlineSeatEntity: null,
    freeSelectSeatEntity: null,
    payType: l.tEnum.PaymentType.Online,
    voucherDiscount: 0,
    voucherPopData: {
      voucherList: [],
      currentVoucherCode: -2
    },
    mileageDiscount: 0,
    vipMileage: null,
    setMenuReduce: {
      show: !1,
      name: "",
      price: 0
    },
    insuranceProduct: null
  },
  pageLifetimes: {
    show: function() {
      return this.signBackCheck && this.signBackCheck(), this._hidePop ? (this._hidePop = !1, void this.hide()) : void this._passengerChange()
    }
  },
  detached: function() {
    this._isUnload = !0, this.abortTask()
  },
  observers: {
    "passengerData.passengers, channelInfo, voucherDiscount, mileageDiscount, vipMileage": function() {
      this._computePriceDetail()
    }
  },
  methods: {
    _selectOrderBookDiscountChild: function(e) {
      var t = this.selectComponent("#orderBookDiscount");
      return t ? t.selectComponent(e) : null
    },
    lakeSubs: function() {
      var e;
      return n(e = {
        $detailChangeSeat: function() {
          this._hidePop = !0
        }
      }, g.ORDER_BOOK_POP_LAKE.DISCOUNT_SYNC, (function(e) {
        var t = e || {},
          n = {};
        void 0 !== t.voucherDiscount && (n.voucherDiscount = t.voucherDiscount), void 0 !== t.mileageDiscount && (n.mileageDiscount = t.mileageDiscount), void 0 !== t.vipMileage && (n.vipMileage = t.vipMileage), void 0 !== t.voucherPopData && (n.voucherPopData = t.voucherPopData), void 0 !== t.setMenuReduce && (n.setMenuReduce = t.setMenuReduce), Object.keys(n).length && this.setData(n)
      })), n(e, g.ORDER_BOOK_POP_LAKE.SHOW_VIP_MILE_RULE, (function() {
        var e = this,
          t = this.data.vipMileage;
        t && t.rule && wx.nextTick((function() {
          var t = e.selectComponent("#vipMileRulePop");
          t && t.showRuleModal()
        }))
      })), e
    },
    show: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var i, s, o, c, u, p, d, h, m, g, y, v, P, k, C, S;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r._opt = n, e.prev = 1, r.abortTask(), i = n.trainInfo, s = void 0 === i ? {} : i, o = n.seatInfo, c = void 0 === o ? {} : o, u = n.channelInfo, p = void 0 === u ? {} : u, d = n.account, h = n.isHkStation, m = n.isHKb, g = n.pageOptions || {}, y = g.vipMilePromoCode, v = g.vipMilePromoSource, c.price > 0) {
                e.next = 9;
                break
              }
              return e.abrupt("return", !1);
            case 9:
              if ("CHN" === s.depCountryCode && "CHN" === s.arrCountryCode) {
                e.next = 11;
                break
              }
              return e.abrupt("return", !1);
            case 11:
              if (r._bookPopMask = r.selectComponent("#bookPopMask"), r._passenger = r.selectComponent("#passenger"), r._payMethod = r.selectComponent("#payMethod"), r._bookPopMask && r._passenger) {
                e.next = 16;
                break
              }
              return e.abrupt("return", !1);
            case 16:
              if (!(0 >= b.getDateTime(s.depDate + " " + s.depTime).getTime() - b.getServerDate().getTime())) {
                e.next = 19;
                break
              }
              return e.abrupt("return", !1);
            case 19:
              return P = c.upPrice, k = c.midPrice, C = c.downPrice, c.hasSleepPrice = !1, (P || k || C) && (c.hasSleepPrice = !0), p.channelType = r._resolveChannelType(p), r.setData({
                trainInfo: s,
                seatInfo: c,
                account: d,
                channelInfo: p,
                passengerData: {
                  passengers: [],
                  phone: ""
                },
                priceDetail: a({}, f.PRICE_DETAIL_INIT),
                onlineSeatEntity: null,
                freeSelectSeatEntity: null,
                payType: l.tEnum.PaymentType.Online,
                voucherDiscount: 0,
                mileageDiscount: 0,
                vipMileage: null,
                buyTicketType: r._getAttach12306(p) ? "2" : "1",
                setMenuReduce: {
                  show: !1,
                  name: "",
                  price: 0
                }
              }), (S = r.selectComponent("#orderBookDiscount")) && "function" == typeof S.resetDiscountPanel && S.resetDiscountPanel(), r._voucher = r._selectOrderBookDiscountChild("#voucher"), r._voucher.reset(), r._vipMileSubsidy = r._selectOrderBookDiscountChild("#vipMileSubsidy"), r._vipMileSubsidy.init({
                trainInfo: s,
                seatInfo: c,
                channelInfo: p,
                vipMilePromoCode: null != y ? String(y) : "",
                vipMilePromoSource: null != v ? String(v) : ""
              }), r._mileageDeduct = r._selectOrderBookDiscountChild("#mileageDeduct"), r._setMenuReduce = r._selectOrderBookDiscountChild("#setMenuReduce"), r._agreementComp = r.selectComponent("#agreement"), r._agreementComp && r._agreementComp.loadConfiguration(s, h), r._payMethod && r._payMethod.init(Number(p.salePrice) || 0), r._passenger.init({
                trainInfo: s,
                seatInfo: c,
                stuType: g.stu || "0",
                h: g.h,
                depDate: s.depDate,
                account: d,
                isHkStation: h,
                isHKb: m,
                isKp: r._isKpChannel()
              }), r._bookPopMask.setConfig({
                showTouchBar: !1,
                closeTouch: !0,
                scrollToTop: !0,
                boxStyle: "max-height: 1130rpx; background: #EFF1F4 url('https://file.40017.cn/trainwechat/miniapp/detail/popBook/pop-bg.png') 0 0/100% 280rpx no-repeat;",
                safeAreaStyle: "background: #fff;"
              }).show(), r._reportOrderBookPopExpose("B15yudingtankuang-show"), e.abrupt("return", !0);
            case 41:
              return e.prev = 41, e.t0 = e.catch(1), console.error(e.t0), e.abrupt("return", !1);
            case 45:
            case "end":
              return e.stop()
          }
        }), t, r, [
          [1, 41]
        ])
      })))()
    },
    _reportOrderBookPopExpose: function(e) {
      try {
        var t = this.data.trainInfo || {},
          n = this.data.seatInfo || {},
          r = this.data.channelInfo || {},
          a = this._opt || {},
          i = a.pageOptions || {},
          s = t.feature || {},
          o = encodeURIComponent,
          c = {
            options: {
              trainType: t.type || "",
              trainLongNo: t.trainNo || "",
              trainNo: t.trainCode || "",
              trainId: t.id || "",
              fromCityName: i.fromCityName,
              fromCityCode: t.depStationCode || "",
              fromCity: o(t.depStationName),
              toCityName: i.toCityName,
              toCityCode: t.arrStationCode || "",
              toCity: o(t.arrStationName),
              dateTime: o(t._depDateTime),
              toTime: o(t._arrDateTime),
              payByPoint: s.payByPoint || "",
              seatClassCode: n.seatClassCode || "",
              seatType: n.seatClassName || "",
              ticketsNum: n.num,
              upPrice: n.price,
              downPrice: n.downPrice,
              stu: i.stu || "0",
              newPriceStu: n.priceStu || n.price_stu,
              refid: i.refid || "",
              outRefid: i.outRefid || ""
            },
            itemList: [{
              categoryType: r.categoryType,
              spuCode: r.spuCode,
              skuCode: r.skuCode,
              salePrice: r.salePrice,
              position: a.skuPostion,
              tdID: r.productName || "",
              isFanXianTag: "N"
            }],
            channelRequestId: P.getStore("channelShelfUuid") || "",
            channelCode: b.getGlobalTrainData("identificationCode") || "",
            isLogin: !!v.getTrainLogged(),
            kaitongmianmi: b.getGlobalTrainData("noPasswordPaySigned") ? "1" : "0",
            isMianmiGuide: this.isMianmiGuide && !b.getGlobalTrainData("noPasswordPaySigned") ? "1" : "0"
          };
        b.pushEvent(e, c)
      } catch (o) {
        console.error(o)
      }
    },
    hide: function(e) {
      this._bookPopMask && this._bookPopMask.hide(e)
    },
    isShowPop: function() {
      return this._bookPopMask && this._bookPopMask.isOpen
    },
    _passengerChange: function() {
      if (this._bookPopMask && this._bookPopMask.isOpen) {
        var e = (v.getTrainUser() || {}).username;
        return v.getTrainLogged() && e && e === this.data.account ? void(this._passenger && this._passenger.refreshPassengers()) : void this.hide()
      }
    },
    onPassengerChange: function(e) {
      var t = e.detail,
        n = t.passengers,
        r = t.phone,
        a = t.type,
        i = this.data,
        s = i.trainInfo,
        o = i.seatInfo,
        c = i.channelInfo;
      if (a !== g.DATACHANGE_TYPE.PHONE) {
        var u = this.handleSeatPriceStu(n, o);
        this.setData({
          passengerData: {
            passengers: n,
            phone: r
          },
          "seatInfo.upPriceStu": u.upPriceStu || u.upPrice,
          "seatInfo.downPriceStu": u.downPriceStu || u.midPrice,
          "seatInfo.midPriceStu": u.midPriceStu || u.midPrice
        }), this._fetchShelfInfo(), this._voucher.init({
          trainInfo: s,
          seatInfo: o,
          channelInfo: c,
          passengers: n
        });
        var p = this.selectComponent("#voucherSelectPop");
        p && this._voucher.initPopMask(p.getPopMask()), this._mileageDeduct.init({
          trainPrice: Number(o.price) || 0,
          depStationCode: s.depStationCode,
          arrStationCode: s.arrStationCode,
          startStationCode: s.startStationCode || s.depStationCode,
          endStationCode: s.endStationCode || s.arrStationCode,
          passengers: n,
          channelInfo: c
        }), this._setMenuReduce.init({
          channelInfo: c,
          passengers: n
        })
      } else this.setData({
        "passengerData.phone": r
      })
    },
    onVoucherCheckItem: function(e) {
      var t = (e && e.detail || {}).index;
      null != t && this._voucher.checkItemByIndex(t)
    },
    onVoucherSelectNone: function() {
      this._voucher.onSelectNone()
    },
    onPayMethodChange: function(e) {
      var t = e.detail.payType;
      this.setData({
        payType: t
      })
    },
    _computePriceDetail: function() {
      var e = this.data,
        t = e.seatInfo,
        n = e.passengerData,
        r = e.channelInfo,
        i = e.mileageDiscount,
        s = e.voucherDiscount,
        o = e.vipMileage,
        c = e.payType,
        u = o && o.checked && (Number(o.amount) || 0),
        p = u > 0 && o.name || "",
        d = (0, f.computePriceDetail)({
          seatInfo: t,
          passengerData: n,
          channelInfo: r,
          isKpChannel: this._isKpChannel(),
          isPasswordFree: c == l.tEnum.PaymentType.PasswordFree
        }),
        h = (0, f.mergeUserDiscountItems)(d, {
          mileageDiscount: i,
          voucherDiscount: s,
          vipMileageDiscount: u,
          vipLabel: p
        });
      this.setData({
        priceDetail: h || a({}, f.PRICE_DETAIL_INIT)
      })
    },
    _isFreeCategoryEntity: function(e, t) {
      return e.categoryType == t && !0 === (0, i.getVal)(e, "products.0.extendInfo.attach12306") && 0 == (0, i.getVal)(e, "products.0.salePrice")
    },
    _isInsuranceProduct: function(e) {
      return e.categoryType == l.tEnum.shelfEnum.insurance && ((0, i.getVal)(e, "products.0._sceneCodes") || []).includes(l.tEnum.shelfSceneCode.ZDBXJMJG)
    },
    _fetchShelfInfo: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, a, s, o, c, u, p, d, f, m, g, y, b, v, P;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = n.data, a = r.channelInfo, s = void 0 === a ? {} : a, o = r.passengerData, c = r.seatInfo, u = r.trainInfo, d = (p = o || {}).passengers, f = p.phone, d.length) {
                e.next = 5;
                break
              }
              return n.setData({
                onlineSeatEntity: null,
                freeSelectSeatEntity: null
              }), e.abrupt("return");
            case 5:
              return e.prev = 5, m = [{
                categoryType: s.categoryType,
                checkedSkuList: [{
                  skuCode: s.skuCode,
                  sellPrice: s.salePrice,
                  spuCode: s.spuCode,
                  attach12306: (s && s.extendInfo || {}).attach12306
                }]
              }], g = [l.tEnum.shelfSceneCode.NORMAL], k.globalData.train.caichanzengxian && g.push(l.tEnum.shelfSceneCode.ZDBXJMJG), e.next = 11, (0, h.getShelfInfo)({
                trainInfo: u,
                seatInfo: c,
                checkedProducts: m,
                passengers: d,
                phone: f || "",
                sceneCodes: g
              });
            case 11:
              y = e.sent, b = y.find((function(e) {
                return n._isFreeCategoryEntity(e, l.tEnum.shelfEnum.chooseSeat)
              })) || null, v = y.find((function(e) {
                return n._isFreeCategoryEntity(e, l.tEnum.shelfEnum.chooseShop)
              })) || null, P = (0, i.getVal)(y.find((function(e) {
                return n._isInsuranceProduct(e)
              })), "products.0") || null, n.setData({
                onlineSeatEntity: b,
                freeSelectSeatEntity: v,
                insuranceProduct: P
              }), e.next = 21;
              break;
            case 18:
              e.prev = 18, e.t0 = e.catch(5), console.error(e.t0);
            case 21:
            case "end":
              return e.stop()
          }
        }), t, n, [
          [5, 18]
        ])
      })))()
    },
    _getAttach12306: function(e) {
      var t = (e && e.extendInfo || {}).attach12306;
      return null == t || t
    },
    _resolveChannelType: function(e) {
      var t = this._getAttach12306(e);
      return "9504" == e.categoryType && "9504001" == e.spuCode && t ? "2" : t ? Number(e.salePrice) > 0 ? "3" : "-1" : "1"
    },
    _isKpChannel: function() {
      var e = this.data.channelInfo,
        t = void 0 === e ? {} : e;
      return !this._getAttach12306(t)
    },
    _buildChannelShelfAncillaries: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        n = this.data.channelInfo,
        r = void 0 === n ? {} : n,
        a = e || {},
        i = a.passengers,
        s = void 0 === i ? [] : i;
      if (!r.categoryType) return [];
      var o = r.extendInfo || {},
        c = o.attach12306,
        u = o.categoryName,
        p = o.ancillarySubsidy,
        d = null;
      t.removeAncillarySubsidy && p && (p.discountType == l.tEnum.AncillarySubsidyDiscountType.Subsidy && (d = JSON.stringify({
        removeAncillarySubsidy: l.tEnum.AncillarySubsidyRemoveType.Subsidy
      })), p.giftType == l.tEnum.AncillarySubsidyGiftType.Mileage && (d = JSON.stringify({
        removeAncillarySubsidy: l.tEnum.AncillarySubsidyRemoveType.Mileage
      })));
      var h = r.categoryType == l.tEnum.shelfEnum.carRentalVoucher && 0 == r.salePrice,
        f = h ? s.length : 1,
        m = [{
          categoryType: r.categoryType,
          attach12306: c,
          categoryName: u,
          compressData: r.data,
          recommendId: r.recommendId || "",
          quantity: f,
          salePrice: r.salePrice || 0,
          passengerQuantities: null,
          preCouponTempOrderNo: r.tempSerialNo,
          useExtJson: d
        }],
        g = this.data.insuranceProduct;
      if (g) {
        var y = g.extendInfo || {};
        m.push({
          categoryType: l.tEnum.shelfEnum.insurance,
          attach12306: y.attach12306,
          categoryName: y.categoryName,
          compressData: g.data,
          recommendId: g.recommendId || "",
          quantity: 1,
          salePrice: g.salePrice || 0,
          passengerQuantities: null,
          preCouponTempOrderNo: y.tempSerialNo,
          useExtJson: null
        })
      }
      return m
    },
    _buildSubmitPassengers: function(e, t) {
      return e.map((function(e, n) {
        return {
          publicId: e.Lid,
          uniqueId: e.Lid,
          passengerIndex: n + 1,
          passengerName: e.name,
          gender: "" + (e.sex || "1"),
          creditType: "" + e.cardType,
          creditNo: e.cardNo,
          gmtCreditValidate: e.certActiveTimeStr || "1900-01-01",
          nation: e.nationality || "中国",
          nationCode: e.nationalityCode || "CN",
          passengerType: "" + (e.buyType || e.pType),
          birthday: e.birthday,
          areaCode: e.areaCode || "86",
          linkPhone: e.contactPhone || t,
          source: e.is12306 ? "12306" : "TC",
          checkState: "" + e.checkStatus,
          selfAccount: e.is12306 && 1 == e.IsAccountOwner
        }
      }))
    },
    _buildOrderParams: function(e, t) {
      var n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        r = k.globalData || {},
        a = r.scene,
        i = r.wallet,
        s = this.data,
        o = s.seatInfo,
        c = void 0 === o ? {} : o,
        u = s.account,
        p = s.trainInfo,
        d = s.payType,
        h = s.channelInfo,
        f = void 0 === h ? {} : h,
        m = this._isKpChannel(),
        g = e[0],
        y = {
          booker: {
            account: u,
            name: g ? g.passengerName : "",
            phone: t,
            areaCode: "86",
            mail: "",
            password: "",
            activateNoPwd: b.getGlobalTrainData("noPasswordPaySigned") ? "1" : "0"
          },
          member: {
            name: u,
            account: u,
            phone: u
          },
          passengers: e,
          bonusPointsFlag: 0,
          shareToken: "",
          trainId: p.id,
          train: {
            seatCode: "",
            seatFlag: "W" != c.seatClassCode,
            silentFlag: !1,
            seatClass: c.seatClassCode,
            trainSign: p.sign
          },
          orderTags: [],
          giftMileageInfos: [],
          searchInfo: {
            elderlyApp: !1,
            refId: "",
            outRefId: (this._opt.pageOptions || {}).outRefid || "",
            source: 852,
            bookType: m ? 2 : 1,
            skipRepeat: 0,
            stu: !1
          },
          orderType: "NORMAL",
          equipment: {
            type: "PHONE"
          },
          ancillaries: [],
          paymentType: d,
          channelType: f.channelType,
          appletAppId: 2,
          wxAppScene: a,
          wallet: i
        };
      1 == (this._opt.pageOptions || {}).stu && (y.searchInfo.refId = "514435025", y.searchInfo.stu = !0), k.globalData.train.isTrainVip && y.orderTags.push(l.tEnum.OrderTag.trainVip);
      var v = b.getGlobalTrainData("identificationCode") || "";
      return v.includes(l.tEnum.IdentificationCode.RAW_PRICE_12306) && y.orderTags.push(l.tEnum.OrderTag.rawPriceChannel), this._voucher.setCreateOrder(y), this._mileageDeduct.setCreateOrder(y), this._vipMileSubsidy.setCreateOrder(y), this._shelfParams(y, n), y
    },
    _shelfParams: function(e) {
      var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      e.ancillaries = this._buildChannelShelfAncillaries(e, t);
      var n = this.selectComponent("#onlineSeat");
      n && this.data.onlineSeatEntity && n.setCreateOrder(e);
      var r = this.selectComponent("#selectSeat");
      r && this.data.freeSelectSeatEntity && r.setCreateOrder(e)
    },
    _submitOrder: function(n) {
      var r = this,
        a = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return t(e().mark((function t() {
        var i, o, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a.skipRepeat) {
                e.next = 12;
                break
              }
              return r.preBookTask = r.cancelablePost(s.apiList.preBook, n), e.next = 4, r.preBookTask;
            case 4:
              if (e.t0 = e.sent, e.t0) {
                e.next = 7;
                break
              }
              e.t0 = {};
            case 7:
              if ((i = e.t0).success) {
                e.next = 12;
                break
              }
              return b.hideLoading(), r.submitFail(i, n), e.abrupt("return");
            case 12:
              return n.searchInfo.skipRepeat = a.skipRepeat ? 1 : 0, r.bookTask = r.cancelablePost(s.apiList.orderBook, n), e.next = 16, r.bookTask;
            case 16:
              if (e.t1 = e.sent, e.t1) {
                e.next = 19;
                break
              }
              e.t1 = {};
            case 19:
              if ((o = e.t1).success && o.orderSerialNo) {
                e.next = 24;
                break
              }
              return b.hideLoading(), r.submitFail(o, n), e.abrupt("return");
            case 24:
              1 == n.searchInfo.skipRepeat && c.default.apiGet(s.apiList.manipulationSave, {
                serialNo: o.orderSerialNo
              }), u = {
                businessType: 1,
                serialNo: o.orderSerialNo,
                userScene: l.tEnum.COMMON_USER_SCENE[0]
              }, r.orderTracePolling && r.orderTracePolling.stop(), r.orderTracePolling = new m.Polling({
                task: function() {
                  return c.default.apiGet(s.apiList.orderTrace, u)
                },
                keep: function(e) {
                  return !(e && null != e.resultCode)
                },
                callBack: function(e) {
                  r.bookSuccess(e, o)
                }
              });
            case 28:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    bookSuccess: function(n, r) {
      var a = this;
      return t(e().mark((function i() {
        var s, o;
        return e().wrap((function(i) {
          for (;;) switch (i.prev = i.next) {
            case 0:
              if (s = (r || {}).orderSerialNo, a.data.payType != l.tEnum.PaymentType.PasswordFree) {
                i.next = 7;
                break
              }
              return b.hideLoading(), a.hide(), (0, u.goOrderDetail)(s), i.abrupt("return");
            case 7:
              return i.next = 9, a._handleWechatPayToken(s, n);
            case 9:
              if (o = i.sent, b.hideLoading(), o) {
                i.next = 15;
                break
              }
              return a.hide(), (0, u.goOrderDetail)(s), i.abrupt("return");
            case 15:
              a.hide(t(e().mark((function t() {
                var n, r;
                return e().wrap((function(e) {
                  for (;;) switch (e.prev = e.next) {
                    case 0:
                      return e.next = 2, a.weChatPay(o);
                    case 2:
                      n = e.sent, r = n.errMsg, (0, u.goOrderDetail)(s, {
                        errMsg: r || "",
                        wxPay: !0
                      });
                    case 5:
                    case "end":
                      return e.stop()
                  }
                }), t, a)
              }))));
            case 16:
            case "end":
              return i.stop()
          }
        }), i, a)
      })))()
    },
    _handleWechatPayToken: function(n, r) {
      var o = this;
      return t(e().mark((function t() {
        var u, p, l, d, h, f, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, c.default.apiGet(s.apiList.orderDetail, {
                orderNo: n
              });
            case 2:
              if (e.t0 = e.sent, e.t0) {
                e.next = 5;
                break
              }
              e.t0 = {};
            case 5:
              if (u = e.t0, p = u.order, u.success && p && p.orderNo && "DESK" == p.merchant && "0" == r.resultCode) {
                e.next = 10;
                break
              }
              return e.abrupt("return", null);
            case 10:
              return l = {
                amount: +p.amount,
                orderType: g.PAYMENT_FLOW_ORDER_TYPE.TRAIN
              }, e.next = 13, c.default.apiPost(s.apiList.payCheck, a({}, l, {
                orderSerialNo: p.orderNo
              }));
            case 13:
              if (e.t1 = e.sent, e.t1) {
                e.next = 16;
                break
              }
              e.t1 = {};
            case 16:
              if (e.t1.success) {
                e.next = 19;
                break
              }
              return e.abrupt("return", null);
            case 19:
              return e.next = 21, c.default.apiPost(s.apiList.fastPay, a({}, l, {
                serialId: p.orderNo
              }));
            case 21:
              if (d = e.sent, h = (0, i.getVal)(d, "data", {}), f = h.isSuccess, m = h.payToken, f) {
                e.next = 25;
                break
              }
              return e.abrupt("return", null);
            case 25:
              return e.abrupt("return", m);
            case 26:
            case "end":
              return e.stop()
          }
        }), t, o)
      })))()
    },
    weChatPay: function(e) {
      return new Promise((function(t) {
        wx.requestPayment({
          timeStamp: e.timeStamp,
          nonceStr: e.nonceStr,
          package: e.package,
          paySign: e.paySign,
          signType: e.signType || "MD5",
          success: function() {
            t({
              status: "success"
            })
          },
          fail: function(e) {
            t({
              status: "fail",
              errMsg: (e || {}).errMsg || ""
            })
          }
        })
      }))
    },
    cancelOrder: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, c.default.apiPost(s.apiList.orderCancel, {
                orderSerialNo: n,
                reason: "有未完成订单系统取消",
                cancelType: d.CancelTypeEnum.CUSTOMER
              });
            case 2:
              return a = e.sent, e.abrupt("return", a && a.success);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    submitFail: function(n, r) {
      var a = this;
      (0, p.handleSubmitFail)(n, {
        wxModal: this.selectComponent("#wxModal"),
        hide: function() {
          return a.hide()
        },
        submitOrder: function(e) {
          b.showLoading(), a._submitOrder(r, e)
        },
        cancelAndSubmit: function() {
          var n = t(e().mark((function t(n) {
            return e().wrap((function(e) {
              for (;;) switch (e.prev = e.next) {
                case 0:
                  return b.showLoading(), e.next = 3, a.cancelOrder(n);
                case 3:
                  if (e.sent) {
                    e.next = 8;
                    break
                  }
                  return b.hideLoading(), b.showToast("原单取消失败，请稍后重试"), e.abrupt("return");
                case 8:
                  a._submitOrder(r);
                case 9:
                case "end":
                  return e.stop()
              }
            }), t, a)
          })));
          return function(e) {
            return n.apply(this, arguments)
          }
        }()
      })
    },
    _runPassengerVerify: function(e, t) {
      var n = this.selectComponent("#passengerVerify");
      n && n.init ? n.init(e, "", (function(n) {
        var r = n && n.length ? n : e;
        t(r)
      }), "", {
        orderType: "NORMAL",
        showCallback: function() {
          b.pushEvent("B15ydtk-submit-eryaosujiaoyan-show")
        }
      }) : t(e)
    },
    passengerCertCheck: function(e, t, n) {
      var r = this;
      return new Promise((function(a) {
        if (e.some((function(e) {
            return e.creditNo && e.creditNo.indexOf("*") > -1
          }))) {
          var i = r.selectComponent("#setCnoMain");
          if (i && i.setCnoMainInit) {
            b.pushEvent("B15ydtk-submit-buqixinxi-show");
            var s = JSON.parse(JSON.stringify(t));
            i.setCnoMainInit(s, {
              insName: n ? "购买便捷购票" : "",
              selectArr: ["购票服务"],
              customContent: "以下乘客证件信息不全，请补全信息后继续购票",
              forceCnoMainInit: !n
            }, (function(t) {
              t && t.length && e.forEach((function(e) {
                var n = t.find((function(t) {
                  return t.PassengerName == e.passengerName && t.cno == e.creditNo
                }));
                n && (e.creditNo = n.CertNo)
              })), n ? r._runPassengerVerify(e, a) : a(e)
            }))
          } else a(e)
        } else n ? r._runPassengerVerify(e, a) : a(e)
      }))
    },
    onSubmit: b.holdFastTap(t(e().mark((function t() {
      var n, r, a, i, s, o, c;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (this.isMianmiGuide = this.checkIsNeedToOpenPasswordFreePay(), this._reportOrderBookPopExpose("B15ydtk-submit-click"), n = this._isKpChannel(), this._passenger.validate({
                isKp: n
              })) {
              e.next = 5;
              break
            }
            return e.abrupt("return");
          case 5:
            if (null !== (r = this._passenger.validatePhone())) {
              e.next = 8;
              break
            }
            return e.abrupt("return");
          case 8:
            return b.setStorage("train_tcPhone", r), e.next = 11, this._checkAgreement();
          case 11:
            if (e.sent) {
              e.next = 13;
              break
            }
            return e.abrupt("return");
          case 13:
            if (!(a = this.selectComponent("#onlineSeat")) || a.validate()) {
              e.next = 16;
              break
            }
            return e.abrupt("return");
          case 16:
            return i = this.data.passengerData.passengers, e.next = 19, this._checkLimit(i);
          case 19:
            if (e.sent) {
              e.next = 21;
              break
            }
            return e.abrupt("return");
          case 21:
            return e.next = 23, this._checkTicketDiscountBeforeSubmit();
          case 23:
            if (null != (s = e.sent)) {
              e.next = 26;
              break
            }
            return e.abrupt("return");
          case 26:
            if (!this.isMianmiGuide) {
              e.next = 30;
              break
            }
            return e.next = 29, this.goSignNoSecretPay();
          case 29:
            e.sent;
          case 30:
            return o = this._buildSubmitPassengers(i, r), e.next = 33, this.passengerCertCheck(o, i, n);
          case 33:
            o = e.sent, b.showLoading(), c = this._buildOrderParams(o, r, s), this._submitOrder(c);
          case 37:
          case "end":
            return e.stop()
        }
      }), t, this)
    })))),
    _checkAgreement: function() {
      var n = this;
      return t(e().mark((function t() {
        var r;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = n.selectComponent("#wxModal"), !n._agreementComp) {
                e.next = 7;
                break
              }
              return e.next = 4, n._agreementComp.checkAgree(r);
            case 4:
              e.t0 = e.sent, e.next = 8;
              break;
            case 7:
              e.t0 = !1;
            case 8:
              return e.abrupt("return", e.t0);
            case 9:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    _checkLimit: function(n) {
      var r = this;
      return t(e().mark((function t() {
        var a, i, s, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (a = r.selectComponent("#limitConsume")) {
                e.next = 3;
                break
              }
              return e.abrupt("return", !0);
            case 3:
              return i = r.data, s = i.trainInfo, o = i.seatInfo, c = i.account, e.next = 6, a.check({
                trainInfo: s,
                seatInfo: o,
                passengers: n,
                account: c
              });
            case 6:
              return e.abrupt("return", e.sent);
            case 7:
            case "end":
              return e.stop()
          }
        }), t, r)
      })))()
    },
    _checkTicketDiscountBeforeSubmit: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, a, i, s, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (r = n.selectComponent("#ticketDiscountSubmitGuard")) {
                e.next = 3;
                break
              }
              return e.abrupt("return", {
                removeAncillarySubsidy: !1
              });
            case 3:
              return a = n.data, i = a.seatInfo, s = a.passengerData, o = a.priceDetail, c = a.setMenuReduce, e.next = 6, r.check({
                seatInfo: i,
                passengerData: s,
                priceDetail: o,
                setMenuReduce: c
              });
            case 6:
              return e.abrupt("return", e.sent);
            case 7:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    onLimitChangeSeat: function() {
      this.hide()
    },
    cancelablePost: function(n, r) {
      var a, i = this;
      return c.default.cancelablePromise((a = t(e().mark((function t(a) {
        var s;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return e.next = 2, c.default.apiPost(n, r);
            case 2:
              s = e.sent, a(s);
            case 4:
            case "end":
              return e.stop()
          }
        }), t, i)
      }))), function(e) {
        return a.apply(this, arguments)
      }))
    },
    abortTask: function() {
      var e = this;
      ["preBookTask", "bookTask"].forEach((function(t) {
        e[t] && e[t]._abort && e[t]._abort()
      })), this.orderTracePolling && this.orderTracePolling.stop()
    },
    handleSeatPriceStu: function(e, t) {
      var n = t.seatPrices,
        r = t.seatClassCode,
        a = this._opt.pageOptions.stu || "0",
        i = 1 === e.length && e[0].pType == y.PassTypes.student && e[0].buyType == y.PassTypes.student,
        s = 0 === e.length && 1 == a;
      if (!(i || s)) {
        return ["upPriceStu", "midPriceStu", "downPriceStu"].forEach((function(e) {
          delete t[e]
        })), t
      }
      if (["3", "I", "J", "F", "A"].includes(r)) {
        var o = n || {},
          c = o[2],
          u = o[3],
          p = o[4];
        c && (t.upPriceStu = c.stuPrice), u && (t.midPriceStu = u.stuPrice), p && (t.downPriceStu = p.stuPrice)
      }
      return t
    },
    goSignNoSecretPay: function() {
      var n = this,
        r = this._opt.payAuthInfo,
        a = b.getGlobalTrainData("noPasswordPaySigned");
      return new Promise((function(i) {
        if (!a && r) {
          var s = r;
          s.callback = function(r) {
            r ? n.signBackCheck = t(e().mark((function t() {
              var r;
              return e().wrap((function(e) {
                for (;;) switch (e.prev = e.next) {
                  case 0:
                    return n.signBackCheck = null, e.next = 3, n.vaildAuthorize();
                  case 3:
                    if (r = e.sent, !n._isUnload) {
                      e.next = 6;
                      break
                    }
                    return e.abrupt("return");
                  case 6:
                    i(r ? 1 : 0);
                  case 7:
                  case "end":
                    return e.stop()
                }
              }), t, n)
            }))) : i(0)
          }, n.noSecretPay(s)
        } else i(2)
      }))
    },
    noSecretPay: function(e) {
      var t = {
        appid: e.appId,
        contract_code: e.contractCode,
        contract_display_account: e.contractDisplayAccount,
        mch_id: e.mchId,
        notify_url: e.notifyUrl,
        plan_id: e.planId,
        request_serial: e.requestSerial,
        sign: e.sign,
        timestamp: 1 * e.timeStamp
      };
      wx.navigateToMiniProgram({
        appId: "wxbd687630cd02ce1d",
        path: "pages/index/index",
        extraData: t,
        success: function(t) {
          e.callback && e.callback(!0)
        },
        fail: function(t) {
          e.callback && e.callback(!1)
        }
      })
    },
    vaildAuthorize: function() {
      var n = this;
      return t(e().mark((function t() {
        var r, a, i;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return b.showLoading("查询中..."), e.next = 3, c.default.apiPost(s.apiList.getPayAuthorize, {
                isNormal: !0
              });
            case 3:
              return r = e.sent, b.hideLoading(), a = (r || {}).data, i = (a = a || {}).contractStatus == l.tEnum.PayAuthorizeContractStatus.Signed, k.globalData.train.noPasswordPaySigned = i, e.abrupt("return", i);
            case 10:
            case "end":
              return e.stop()
          }
        }), t, n)
      })))()
    },
    checkIsNeedToOpenPasswordFreePay: function() {
      if (this.data.channelInfo.salePrice <= 0) return !1;
      if (!b.getGlobalTrainData("openNopasswordPayAb")) return !1;
      var e = v.getTrainUser(),
        t = e && e.username;
      return !(!v.getTrainLogged() || !t)
    }
  }
});