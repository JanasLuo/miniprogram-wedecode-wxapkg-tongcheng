var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, n) {
      return function o(r, i) {
        try {
          var a = t[r](i),
            s = a.value
        } catch (e) {
          return void n(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          o("next", e)
        }), (function(e) {
          o("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getInsuranceListInPackage = exports.skipInsConfirmPage = exports.productIden = exports.formatETicketChooseSeat = void 0;
var o, r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
    }
    return e
  },
  i = exports.skipInsConfirmPage = (o = n(e().mark((function t(n, o, i) {
    var a, m, h, g, y, T, x, I, v, C, S, D, b, P, k, w, O, L, N, M, X, j, E, F, H, K, A, q, B, R, U, Y, _, W, V, G, J, Z, z, Q, $, ee, te, ne, oe, re, ie, ae, se, ce;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return a = n.passengers, m = n.policyholder, h = n.is12306Split, g = n.routeIndex, y = n.shelfInfo, T = n.shelfInfoList, x = void 0 === T ? [] : T, I = n.isFF, v = void 0 !== I && I, n.isNoAdult, C = n.popIsIns, S = void 0 === C || C, D = n.transferType, b = void 0 === D ? "" : D, P = n.ticketPrice, k = n.provisionalorder, w = n.serviceList, O = void 0 === w ? [] : w, L = n.isNewInsstyle, N = n.shelfMain, M = n.ThreeTShelfNewEvent, X = n.channelCode, j = n.segmentType, E = n.priceData, F = n.discountList, H = n.routePriceData, K = n.payTotalPrice, A = n.priceStyleAB, q = n.pageMode, B = void 0 === q ? "" : q, R = n.postOrderContext, U = void 0 === R ? null : R, Y = n.toPolicyholder, W = (_ = y || {}).skuCode, V = _.configTextList, G = void 0 === V ? {} : V, J = _.extendInfo, Z = 0, z = n.routes, Q = void 0 === z ? [] : z, _.products && _.products.length > 1 && "9049" != _.categoryType ? _.products.forEach((function(e) {
            e.segmentKeys && e.segmentKeys.forEach((function(t) {
              var n = t.orderForm;
              h && t.segmentIndex != g || (Z += e.salePrice * (A && n >= 2 ? a.length : t.num || 1))
            }))
          })) : ($ = _.orderForm || 0, ee = A && $ >= 2 ? a.length : _.num || 1, te = _.segmentKeys || [], ne = 1, A && te.length && (ne = te.length), Z = _.salePrice * ee * ne), wx.showLoading(), oe = G.confirmRButton || "确认选择", re = "", v || (re = 1 == o ? (G.recommendPoint || "").replace(/<br>/g, ",") : G.confirmPopTitle), ie = "Z", e.next = 14, (0, s.getUnionConfig)({
            raw: !0,
            keys: ["20250414_HX_Confirmation"]
          }).then((function(e) {
            ie = l.shortObj(e, "data.iTrainSwitch.20250414_HX_Confirmation", "Z")
          }));
        case 14:
          return (ae = f.trainStore.getStore("commonTrack") || {}).loginDetail = (0, c.getLoginDetailTrack)(), "FF" == b && (se = p.default.get("ff-track-cache-for-pay") || {}) && (ae = r({}, ae, {
            ffTrack: se
          })), ce = r({
            popIsIns: S,
            detailCode: W,
            ThreeTShelfNewEvent: M,
            isNewInsstyle: L,
            topText: re || "请确认投保信息",
            iconIns: G.packHeadImgUrl,
            detail: {
              type: o || 2,
              skuCode: _.skuCode,
              categoryType: _.categoryType,
              spuCode: _.spuCode,
              mainTitle: _.productName,
              description: G.productServiceDescription || G.productServiceDes || (J || {}).insuranceIntroduce || _.productDescription,
              shelfCode: _.shelfCode,
              slogan: G.salePointSummary,
              tag: G.recommendTag,
              price: Z,
              detainPoint: G.detainPoint,
              leftBtn: G.confirmLButton,
              rightBtn: oe.replace("{salePrice}", Z),
              salesVolume: G.selectedQuantity,
              copyList: (J || {}).copyList || _.copyList || [],
              buttonColor: {
                left: "",
                right: "",
                up: "",
                down: ""
              },
              salePrice: _.salePrice,
              selectedGuidance: l.shortObj(_, "extendInfo.configTextList.selectedGuidance", []),
              segmentKeys: _.segmentKeys,
              orderForm: l.shortObj(_, "extendInfo.orderForm", []),
              vsSellingPoints: l.shortObj(_, "extendInfo.configTextList.vsSellingPoints", []),
              tripRisk: l.shortObj(_, "extendInfo.configTextList.tripRisk", []),
              productDetail: l.shortObj(_, "extendInfo.configTextList.productDetail", ""),
              packageBenefits: l.shortObj(_, "extendInfo.configTextList.packageBenefits", []),
              headSalePoint: l.shortObj(_, "extendInfo.configTextList.headSalePoint", ""),
              productPicture: l.shortObj(_, "extendInfo.configTextList.productPicture", ""),
              compensateNotice: l.shortObj(_, "extendInfo.compensateNotice", ""),
              compensateNoticeUrl: l.shortObj(_, "extendInfo.compensateNoticeUrl", ""),
              insuranceIntroduce: l.shortObj(_, "extendInfo.insuranceIntroduce", ""),
              isNewSelf: "A" == ie
            },
            passengers: a.map((function(e) {
              var t = e.name,
                n = e.cardNo,
                o = e.cardType,
                r = (e.linkerType, e.buyType),
                i = e.pType,
                a = e.certType,
                s = e.birthday,
                d = ["", "身份证", "中国护照", "港澳居民来往内地通行证", "台湾居民来往大陆通行证", "中国护照", "外国人永久居留身份证", "外国护照", "港澳居民居住证", "台湾居民居住证"][o] || "身份证",
                f = e.age;
              return v && (d = {
                1: "身份证",
                2: "护照",
                4: "军人证",
                5: "回乡证",
                6: "港澳通行证",
                7: "台胞证",
                8: "其他",
                9: "台湾通行证",
                11: "出生证明",
                12: "户口簿",
                13: "外国人永久居留身份证",
                17: "港澳居民居住证",
                18: "台湾居民居住证"
              } [a] || "其他", f = Math.floor((0, c.getAgeNumberNew)(s, (0, u.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss"))) || e.age), {
                name: t,
                cardNo: n,
                cardType: d,
                type: (v ? {
                  1: "成人",
                  2: "儿童",
                  3: "婴儿"
                } : {
                  1: "成人",
                  2: "儿童",
                  3: "学生",
                  4: "残军"
                })[1 == r ? 1 * r : 1 * i] || "成人",
                age: f
              }
            })),
            user: {
              unionId: d.default.unionId,
              memberId: d.default.memberId,
              openId: d.default.openId
            },
            hasPolicyholder: !!m,
            isFF: v,
            transferType: b,
            shelfInfoList: x,
            ticketPrice: P,
            provisionalorder: k,
            channelCode: X,
            segmentType: j
          }, ae, {
            priceData: E,
            discounts: F,
            routePriceData: H,
            payTotalPrice: K,
            priceStyleAB: A,
            pageMode: B,
            postOrderContext: U,
            routes: Q
          }), L && (ce.waitConfirmInsList = O.filter((function(e) {
            return "9049" == e.categoryType && e.selected ? ((e.extendInfo || {}).subSkuInfos || []).find((function(e) {
              return "9011" == e.cateCode
            })) || !1 : !("9011" != e.categoryType || !e.selected) || e.selected && e.products.some((function(e) {
              return "9011" == e.categoryType
            }))
          })), (N.selected && "9011" == N.categoryType || N.selected && "9049" == N.categoryType && ((N.extendInfo || {}).subSkuInfos || []).find((function(e) {
            return "9011" == e.cateCode
          }))) && ce.waitConfirmInsList.push(N)), v && (ce.topText = "请确认投保信息", Q && Q.length && (Q = Q.map((function(e) {
            return {
              trafficNo: e.trafficNo || "",
              fromDateTime: e.fromDateTime || "",
              fromTime: e.fromTime || "",
              fromStation: e.fromStationShortName || e.fromCity || e.fromStation || "",
              fromTerminal: e.fromAirportTerminal || "",
              toDateTime: e.toDateTime || "",
              toTime: e.toTime || "",
              toStation: e.toStationShortName || e.toCity || e.toStation || "",
              toTerminal: e.toAirportTerminal || ""
            }
          })))), e.abrupt("return", new Promise((function(e) {
            (0, s.handleTempData)({
              handleData: ce,
              handleType: 2
            }).then((function(t) {
              if (wx.hideLoading(), (0, c.checkIsSuccess)(t) && t.data.soleKey) {
                var n = t.data.soleKey,
                  o = "v2" === i ? S ? "hxMixDetail/v2" : "hxMixDetail/v2/confirm" : "hxmixDetail",
                  r = f.trainStore.getStore("tTraceId") || d.default.traceId,
                  a = "https://www.tongchengbx.com/cshc/wxmp/#/" + o + "?soleKey=" + encodeURIComponent(n) + "&unionId=" + d.default.unionId + "&isFF=" + (v ? "1" : "") + "&traceId=" + r + "&pageFrom=hx&toPolicyholder=" + (Y ? "1" : "0"),
                  s = d.default.hxMinPath + "/webview/webview?";
                s += 'navBg={"frontColor":"#ffffff", "backgroundColor":"#06c584"}&', s += "src=" + encodeURIComponent(a), wx.navigateTo({
                  url: s,
                  fail: function() {
                    e(!1), (0, c.toast)("页面跳转失败")
                  },
                  success: function() {
                    e(!0)
                  }
                })
              } else e(!1)
            }))
          })));
        case 21:
        case "end":
          return e.stop()
      }
    }), t, this)
  }))), function(e, t, n) {
    return o.apply(this, arguments)
  });
exports.getInsuranceListInPackage = function() {
  var t = n(e().mark((function t(n, o) {
    var r, i, a, d, f, p;
    return e().wrap((function(e) {
      for (;;) switch (e.prev = e.next) {
        case 0:
          return r = n.filter((function(e) {
            return "9049" == e.categoryType
          })).map((function(e) {
            return e.data
          })), i = {
            header: {
              serviceMethod: "BindingDetailSearch",
              traceId: (0, c.uuid)(),
              requestTime: (0, u.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
            },
            body: {
              datas: r,
              insRichText: o
            }
          }, a = [], e.next = 5, (0, s.getShelfDetailInfo)(i);
        case 5:
          return d = e.sent, (0, c.checkIsSuccess)(d) && ((f = d.data.body.productList) && f.length && (p = f.filter((function(e) {
            return "9011" == e.categoryType
          })), a = p.map((function(e) {
            var t = JSON.parse(e.productDetail);
            return t.extendInfo = t.extendInfo || {
              insuranceIntroduce: t.productDescription,
              copyList: t.copyList
            }, t.unit = t.unit || "份", t
          })))), e.abrupt("return", a);
        case 8:
        case "end":
          return e.stop()
      }
    }), t, this)
  })));
  return function(e, n) {
    return t.apply(this, arguments)
  }
}();
exports.handleInsuranceIntroduce = function(e) {
  var t = e.insuranceIntroduce,
    n = e.shelfCode,
    o = e.products,
    r = e.is12306Split,
    i = e.routeIndex;
  try {
    var s = JSON.parse(t),
      c = s.refundRuleDes,
      u = s.compensationDes,
      d = s.copyList,
      f = s.liabilityExemptDes,
      p = s.liabilityExemptTitle,
      l = "";
    if (c) {
      var h = u.compensationDesTitle,
        g = u.compensationDesExample,
        y = u.compensationRule,
        T = u.compensationTime,
        x = u.refundFee,
        I = !1;
      if (o && "HX-WECHAT-CX-HX-DDTX2-W6" === n && (I = m.isChangeCarefree(o[0])), ["HX-WECHAT-CX-HX-DDTX2-P4", "HX-WECHAT-CX-HX-DDTX2-P11"].indexOf(n) > -1 || I) {
        var v = 0;
        o.forEach((function(e) {
          e.segmentKeys && e.segmentKeys.forEach((function(t) {
            r && t.segmentIndex != i || (v = (0, a.add)(v, e.extendInfo.coverage))
          }))
        })), l += "<h1>" + c.replace("@coverage", "¥" + v) + "</h1>"
      } else l += "<h1>" + c + "</h1>";
      (t || "").indexOf("延误") > -1 && (p && (l += "<h1>" + p + "</h1>"), f && (l += "<div>" + f + "</div>")), l += "<table>", (h || g) && (l += "<caption>" + (h || "") + (g ? "（" + g + "）" : "") + "</caption>"), T.forEach((function(e, t) {
        l += "<tr><td>" + e + "</td><td>" + x[t] + "</td><td>" + y[t] + "</td></tr>"
      })), l += "</table>"
    }
    return -1 == (t || "").indexOf("延误") && (p && (l += "<h1>" + p + "</h1>"), f && (l += "<div>" + f + "</div>")), d && d.length && d.forEach((function(e) {
      l += "<div>" + e.content + '<a href="' + e.urlInfo.url + '">' + e.urlInfo.text + "</a></div>"
    })), l
  } catch (e) {
    return t
  }
}, exports.skipInsConfirmPageV2 = function(e, t) {
  var n = (e.passengers, e.policyholder, e.is12306Split, e.routeIndex, e.shelfInfoList),
    o = void 0 === n ? [] : n,
    r = (e.isFF, e.isNoAdult, e.popServiceData),
    a = (e.channelCode, e.segmentType, "9011" === r.categoryType),
    s = a ? r : o[0];
  return e.shelfInfo = s, e.popIsIns = a, i(e, t, "v2")
}, exports.skipPostOrderInsConfirmPage = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
  return i(r({}, e, {
    popIsIns: !1,
    pageMode: "postOrderConfirm",
    postOrderContext: e.postOrderContext || null
  }), 2)
}, exports.handleNewShelfTripEventData = function(e, t) {
  return t = t || {}, {
    arrStationCode: (e = e || {}).toStationCode,
    arrStationName: e.toStation,
    trainNo: e.trafficNo,
    depStationCode: e.fromStationCode,
    depStationName: e.fromStation,
    depTime: e.fromDateTime,
    arrTime: e.toDateTime,
    trainType: e.trainClass,
    segmentIndex: e.stageNo,
    seatinfo: t.seatName + "-" + t.price + "-" + t.seats
  }
}, exports.getChannelType = function() {
  var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
  if (!e || !e.length) return "2";
  var t = e.find((function(e) {
    return "0y12306fkyd" === l.shortObj(e, "extendInfo.huiXingMutexCode", "")
  }));
  if (t) return "2";
  var n = e.filter((function(e) {
      return !!e.salePrice
    })),
    o = n.length && n.some((function(e) {
      return !!l.shortObj(e, "extendInfo.attach12306")
    }));
  return o ? "3" : n.length && !o ? "1" : "-1"
};
var a = require("./math"),
  s = require("./api/common"),
  c = require("./util"),
  u = require("./date"),
  d = t(require("./config")),
  f = require("../../../../mergeTraincommon/new/store/store"),
  p = t(require("../js/storage")),
  l = require("../../../../mergeTraincommon/script/tUtil"),
  m = (exports.formatETicketChooseSeat = function(e, t) {
    var n = e[0].products[0],
      o = n.extendInfo,
      i = void 0 === o ? {} : o,
      a = (n && n.segmentKeys && n.segmentKeys[0]).segmentIndex,
      s = n.skuCode,
      c = i.configTextList,
      u = c.packHeadImgUrl,
      d = c.subTitle,
      f = c.salePointSummary,
      p = c.productServiceDes,
      l = c.recommendPoint;
    return r({}, e, {
      isShow: !0,
      packHeadImgUrl: u,
      subTitle: d,
      salePointSummary: f,
      productServiceDes: p,
      recommendPoint: l,
      routIndex: a,
      skuCode: s
    })
  }, exports.productIden = {
    getCategoryType: function(e) {
      return (e || {}).categoryType || ""
    },
    isCategoryType: function(e, t) {
      return t == this.getCategoryType(e)
    },
    is9049HuiXingMutexCode: function(e, t) {
      return !!(this.isCategoryType(e, "9049") && t.indexOf((e.extendInfo || {}).huiXingMutexCode) > -1)
    },
    isVoucher: function(e) {
      return this.isCategoryType(e, "9030")
    },
    isChangeCarefree: function(e) {
      return this.isCategoryType(e, "9011")
    },
    isFastTicket: function(e) {
      return !!this.is9049HuiXingMutexCode(e, ["book2.5tckuaishuchupiao"])
    },
    isTravelInsurance: function(e) {
      return !!this.is9049HuiXingMutexCode(e, ["book2.5tcchuxingbaozhang"])
    }
  });