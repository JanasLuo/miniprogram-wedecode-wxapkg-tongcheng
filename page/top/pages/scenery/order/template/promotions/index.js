require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function o(e, t, o) {
  return t in e ? Object.defineProperty(e, t, {
    value: o,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : e[t] = o, e
}

function n(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, o) {
      return function n(i, r) {
        try {
          var a = t[i](r),
            s = a.value
        } catch (e) {
          return void o(e)
        }
        return a.done ? void e(s) : Promise.resolve(s).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var i = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var o = [],
        n = !0,
        i = !1,
        r = void 0;
      try {
        for (var a, s = e[Symbol.iterator](); !(n = (a = s.next()).done) && (o.push(a.value), !t || o.length !== t); n = !0);
      } catch (e) {
        i = !0, r = e
      } finally {
        try {
          !n && s.return && s.return()
        } finally {
          if (i) throw r
        }
      }
      return o
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (e[n] = o[n])
    }
    return e
  },
  a = t(require("../../../../../utils/api")),
  s = t(require("../../../../../utils/config")),
  c = (t(require("../../../../../utils/util")), require("../../../../../track/eventTrack")),
  p = (wx.tn.regeneratorRuntime, getApp()),
  l = "font-size: 26rpx; line-height: 1; color: #111;",
  u = "font-size: 28rpx; line-height: 1; color: #FF3300; font-weight: 500;",
  h = "font-size: 22rpx;color:#fff;border-radius:4rpx; padding:0 6rpx;margin-left:10rpx;height: 30rpx;display: flex;align-items: center;",
  m = "font-size: 28rpx; line-height: 1; color: #111;",
  f = {
    content: "https://file.40017.cn/img140017cnproduct/mpwl/order/youhui/book4-youhui-arrow@2x.png",
    type: "img",
    style: "width: 16rpx; height: 16rpx;"
  },
  d = {
    content: "https://file.40017.cn/img140017cnproduct/mpwl/order/youhui/icon_wenhao.png",
    type: "img",
    style: "width: 22rpx; height: 22rpx; margin-left: 6rpx; margin-bottom: -2rpx;"
  },
  g = {
    type: "img",
    style: "width: 36rpx; height: 36rpx; margin-left: 10rpx;"
  },
  I = function(e) {
    return r({
      content: 1 === e.selectChoice ? y : k
    }, g)
  },
  y = "https://file.40017.cn/img140017cnproduct/mpwl/order/youhui/icon_seled.png",
  k = "https://file.40017.cn/img140017cnproduct/mpwl/order/youhui/icon_unsel.png",
  C = ["", "酒店连订返¥", "返现游·最高返¥"],
  b = !1,
  D = wx.getStorageSync("tongcheng.unionid"),
  T = wx.getStorageSync("tongcheng.openid"),
  w = "youhuiquan",
  v = "licheng",
  L = "hjzsz",
  x = "cashback",
  P = "zsqy",
  A = "allrights",
  S = "allrights-licheng",
  E = "allrights-blackwhale";
module.exports = {
  fetchCrossMarketingCoupon: function(t, o) {
    var i = this;
    return n(e().mark((function n() {
      var r;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, a.default.couponCrossMarketing({
              params: {
                unionId: D,
                isOffLine: 1,
                fromPage: 0,
                plateId: s.default.platId,
                cityId: t,
                resourceId: o
              }
            });
          case 2:
            return r = e.sent, e.abrupt("return", r);
          case 4:
          case "end":
            return e.stop()
        }
      }), n, i)
    })))()
  },
  getFrontPromotion: function(t) {
    var o = this;
    return n(e().mark((function n() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, a.default.frontPromotionDiscountInfos({
              params: t,
              retryCount: 2
            });
          case 2:
            return i = e.sent, e.abrupt("return", i);
          case 4:
          case "end":
            return e.stop()
        }
      }), n, o)
    })))()
  },
  fetchFrontPromotion: function(t) {
    var o = this;
    return n(e().mark((function n() {
      var i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.getFrontPromotion(t);
          case 2:
            return i = e.sent, e.abrupt("return", i.Body || i.data);
          case 4:
          case "end":
            return e.stop()
        }
      }), n, o)
    })))()
  },
  dealSelectCouponTip: function(e, t, o, n) {
    var i = {
      iconUrl: "https://file.40017.cn/img140017cnproduct/mpwl/order/icon_money.png",
      copyWriting: "",
      contentType: 0
    };
    return e && e.copyWriting ? i = e : t && t.proCopyWritingVo && t.proCopyWritingVo.copyWriting ? i = t.proCopyWritingVo : o && o.amount ? 1 === o.cashBackType ? (i.copyWriting = "下单后订酒店可返" + o.amount + "元现金", i.contentType = 1008) : 2 === o.cashBackType && (i.copyWriting = "下单后写点评可返" + o.amount + "元现金", i.contentType = 1009) : n && (i.copyWriting = n, i.contentType = 1010), i.ticketType = this.handleTicketType(), i
  },
  handleUserChoice: function(t) {
    var o = this;
    return n(e().mark((function n() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.next = 2, o.getAllPromotion(t);
          case 2:
          case "end":
            return e.stop()
        }
      }), n, o)
    })))()
  },
  getPromotionReqObj: function(e) {
    var t = this,
      o = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
      n = this.data,
      i = n.selectDate,
      r = n.basicInfo,
      a = p.wlGlobalData.frontPromotionData,
      s = {
        refId: this.refId || "",
        unionId: D,
        openId: T,
        sourceFrom: 1,
        saleChannel: 220303,
        resourceId: this.sceneryId || r.resourceId,
        resourceInfos: [{
          amountAdvance: n.selectPriceInfo.amountAdvance,
          resourceId: this.sceneryId || r.resourceId,
          policyId: r.policyId,
          policyShowName: r.productName,
          copies: r.inputNum,
          mainPolicy: 1,
          beginDate: i,
          endDate: i,
          selectedByUser: n.isTermTicket ? 0 : 1
        }]
      };
    if (n.packageInfos && n.packageInfos.length && n.packageInfos.forEach((function(e) {
        e.inputNum && e.inputNum > 0 && s.resourceInfos.push({
          amountAdvance: e.priceInfo.amountAdvance,
          resourceId: t.sceneryId || r.resourceId,
          policyId: e.ticketId,
          policyShowName: e.productName,
          copies: e.inputNum,
          mainPolicy: 0,
          beginDate: i,
          endDate: i,
          selectedByUser: n.isTermTicket ? 0 : 1
        })
      })), a && a.userRightSelect) {
      if (e && e.rightsType) switch (e.rightsType) {
        case L:
          a.userRightSelect.blackWhaleChoice = 1 === e.actionType ? 1 : 2;
          break;
        case v:
          a.userRightSelect.mileageChoice = 1 === e.actionType ? 1 : 2
      }
      s.userRightSelect = a.userRightSelect
    }
    if (e && (e.rightsType || (s.userChoice = e)), a) {
      var c = [];
      !o && a.showInfos.mergerPromotionInfos.forEach((function(e) {
        var t = e.promotionTypeId,
          o = e.promotionId,
          n = e.selectChoice,
          i = e.policySingleInfos;
        if (1 === n || 3 === n) {
          var r = {
            batchNo: e.batchNo,
            couponCode: e.batchCouponCode,
            policyId: [],
            promotionId: o,
            promotionTypeId: t
          };
          r.policyId = i.map((function(e) {
            return e.policyId
          })), c.push(r)
        }
      })), s.userSelections = c
    }
    return s
  },
  handlePriceCalc: function() {
    this.promotionEnd = !0, this.calTotalPrice()
  },
  isFirstLoadPromotion: !0,
  showSingleSalePrice: function(e) {
    var t = {},
      o = new Map;
    e.forEach((function(e) {
      e.reducePrice > 0 && o.set(e.policyId, e.singleSalePrice)
    }));
    var n = this.data.basicInfo.policyId;
    if (n && (t["selectPriceInfo.singleSalePrice"] = o.get(n) || ""), this.data.packageInfos.length) {
      var i = this.data.packageInfos.map((function(e) {
        return r({}, e, {
          singleSalePrice: o.get(e.ticketId) || ""
        })
      }));
      t.packageInfos = i
    }
    Object.keys(t).length > 0 && this.setData(t)
  },
  getAllPromotion: function(t) {
    var o = this,
      y = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
    return n(e().mark((function n() {
      var k, T, N, B, R, F, U, V, W, M, G, O, j, q, z, Y, _, H, K, Q, J, X, Z, $, ee, te, oe, ne, ie, re, ae, se, ce, pe, le, ue;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (o.promotionEnd = !1, o.hasNoSelectDate = !1, o.hasNoSelectPriceInfo = !1, k = o.data, T = !1, b) {
              e.next = 44;
              break
            }
            if (b = !0, N = 0, (B = wx.getStorageSync("sceneryNewMemberInfo")) && "string" == typeof B) try {
              R = JSON.parse(B), N = R.isSceneryNew ? 1 : 2
            } catch (e) {}
            if (!k.selectDate || !k.selectPriceInfo) {
              e.next = 40;
              break
            }
            return o.isFirstLoadPromotion || k.pageDataLoading || o.setData({
              pageDataLoading: !0
            }), o.isFirstLoadPromotion && (o.isFirstLoadPromotion = !1), F = o.getPromotionReqObj(t, y), U = [o.fetchFrontPromotion(F)], e.next = 17, Promise.all(U);
          case 17:
            V = e.sent, W = i(V, 1), M = W[0], G = M ? M.promotionShowInfo : null, O = M ? M.promotionUseDescList : [], o.frontPromotionData = G, p.wlGlobalData.frontPromotionData = G, G && G.saleInfo && o.showSingleSalePrice(G.saleInfo), o.setData({
              promotionUseDescList: O
            }), o.handlePriceCalc(), j = {
              title: "本单可享",
              prefixDes: "",
              prefixYang: "¥",
              prefixAmount: "",
              promotionList: [],
              memberType: N
            }, q = [], z = o.mpGet(G, "userAssetInfoVo.mileageUsageVo"), Y = o.mpGet(G, "userAssetInfoVo.blackWhale"), G ? (j.memberType = G.memberType, G.maxReduceAmount && 1 === G.maxReduceSelect ? (j.prefixDes = "已享最大优惠", j.prefixAmount = G.maxReduceAmount.toString()) : G.useReduceAmount && (j.prefixDes = "已优惠", j.prefixAmount = G.useReduceAmount, j.prefixYang = "¥"), G.freeTickets || (_ = {
              exposeEventId: "100537",
              promotionType: w,
              showDescInfo: !1,
              descInfo: "",
              leftList: [{
                content: "优惠券",
                type: "span",
                style: m
              }],
              leftCanClick: !1,
              allCanClick: !0,
              rightCanClick: !1,
              rightList: []
            }, !G.showInfos.userMaxChoice && G.showInfos.maxReduceAmount ? _.rightList.push({
              content: G.showInfos.maxReduceAmount === G.showInfos.reduceAmount ? G.showInfos.useCount + "项优惠，共减" + G.showInfos.reduceAmount + "元" : "未达上限，最大可减" + G.showInfos.maxReduceAmount + "元",
              type: "capsule",
              showLeftIcon: !0
            }) : (G.showInfos.useCount ? ((H = o.mpGet(G, "showInfos.extendData.cornerImg")) && _.rightList.push({
              content: H,
              type: "img",
              style: "width: 75rpx; height: 30rpx; margin-right: 6rpx"
            }), _.rightList.push({
              content: G.showInfos.useCount + "项优惠，共减",
              type: "span",
              style: l
            }, {
              content: "¥" + (1 === G.showInfos.useCount && 0 === G.showInfos.reduceAmount ? "?" : G.showInfos.reduceAmount),
              type: "span",
              style: u,
              class: "font-tc-currency"
            })) : (K = Number(G.showInfos.canNotUsePromotionInfos.length) + Number(G.showInfos.mergerPromotionInfos.length) + Number(G.showInfos.profitInfos.length) <= 0, Q = Number(G.showInfos.mergerPromotionInfos.length) + Number(G.showInfos.profitInfos.length) <= 0 && Number(G.showInfos.canNotUsePromotionInfos.length) > 0, _.rightList.push({
              content: Q ? "暂无可用优惠" : K ? "暂无优惠" : "",
              type: "span",
              style: l
            }), T = Q || K, _.allCanClick = !K), _.rightList.length && _.allCanClick && _.rightList.push(f)), q.push(_), z && z.mileageReduceAmount && Y && Y.promotionId && Y.reduceAmount ? (J = o.mpGet(k, "promotionInfo.promotionList"), X = J && J.find((function(e) {
              return e.promotionType === A
            })), Z = {
              trackContent: "",
              exposeEventId: "100547",
              promotionType: A,
              showDescInfo: !X || X.showDescInfo,
              allCanClick: !1,
              leftCanClick: !0,
              rightCanClick: !0,
              descInfo: "",
              leftList: [{
                content: "可用权益",
                type: "span",
                style: m
              }],
              rightList: []
            }, (z.detailDesc || Y.detailInfo) && Z.leftList.push(d), $ = "", ee = 0, te = !1, 1 === Y.selectChoice && 1 === z.selectChoice ? ($ = "2项权益，共减", ee = Number(G.userAssetInfoVo.reduceAmount)) : 1 === Y.selectChoice || 1 === z.selectChoice ? ($ = "已减", 1 === Y.selectChoice && (ee = Y.reduceAmount), 1 === z.selectChoice && (ee = z.mileageReduceAmount)) : ($ = "可减", ee = Number(G.userAssetInfoVo.reduceAmount), te = !0), T && te ? Z.rightList.push({
              content: $ + "¥" + ee,
              type: "capsule",
              showLeftIcon: !0
            }) : Z.rightList.push({
              content: $,
              type: "span",
              style: l
            }, {
              content: "¥" + ee,
              type: "span",
              style: u,
              class: "font-tc-currency"
            }, f), Z.descAssetsInfo = [], oe = {
              exposeEventId: "100478",
              promotionType: S,
              allCanClick: !0,
              descInfo: z.detailDesc,
              leftList: [{
                content: "里程抵",
                type: "span",
                style: l
              }],
              rightList: [{
                content: "用" + z.mileageNum + "里程，抵扣¥" + z.mileageReduceAmount,
                type: "span",
                style: l
              }, I(z)]
            }, Z.descAssetsInfo.push(oe), ne = {
              exposeEventId: "100533",
              promotionType: E,
              allCanClick: !0,
              descInfo: Y.detailInfo,
              leftList: [{
                content: "黑鲸折上折",
                type: "span",
                style: l + " margin-right: 6rpx;"
              }],
              rightList: [{
                content: Y.redPackageDiscount + "，抵扣¥" + Y.reduceAmount,
                type: "span",
                style: l
              }, I(Y)]
            }, Y && Y.balanceDesc ? ne.leftList.push({
              content: Y.balanceDesc,
              type: "leftIconCapsule"
            }) : Y && Y.canUseTimes && ne.leftList.push({
              content: "剩余" + Y.canUseTimes + "次",
              type: "leftIconCapsule"
            }), ne.trackContent = o.getContent(ne.rightList, "span"), Z.descAssetsInfo.push(ne), q.push(Z)) : ((z && z.mileageReduceAmount || z.showDesc) && (ie = {
              trackContent: "",
              exposeEventId: "100478",
              promotionType: v,
              showDescInfo: !1,
              allCanClick: !1,
              leftCanClick: !1,
              descInfo: z.detailDesc,
              leftList: [{
                content: "里程抵",
                type: "span",
                style: m
              }],
              rightList: []
            }, z.detailDesc && (ie.leftCanClick = !0, ie.leftList.push(d)), 3 === z.selectChoice && z.showDesc ? ie.rightList.push({
              content: z.showDesc,
              type: "span",
              style: l
            }) : z.mileageNum && z.mileageReduceAmount ? (T && 1 !== z.selectChoice ? ie.rightList.push({
              content: "用" + z.mileageNum + "里程，可抵扣¥" + z.mileageReduceAmount,
              type: "capsule",
              class: ""
            }, I(z)) : ie.rightList.push({
              content: "用",
              type: "span",
              style: l
            }, {
              content: "" + z.mileageNum,
              type: "span",
              style: u,
              class: "font-tc-currency"
            }, {
              content: "里程",
              type: "span",
              style: l
            }, {
              content: (1 === z.selectChoice ? "已" : "再") + "抵扣¥" + z.mileageReduceAmount,
              type: "span",
              style: h,
              class: "redLabelbg"
            }, I(z)), ie.rightCanClick = !0) : (re = z.showDesc, ie.rightList.push({
              content: re && re || "暂无里程可抵扣",
              type: "span",
              style: l
            }), re && c.EventTrack.track("100829", z.mileageUsedCheckList)), ie.trackContent = o.getContent(ie.rightList, "span"), q.push(ie)), Y && Y.promotionId && Y.reduceAmount && (ae = {
              trackContent: "",
              exposeEventId: "100533",
              promotionType: L,
              showDescInfo: !1,
              allCanClick: !1,
              leftCanClick: !1,
              rightCanClick: !1,
              descInfo: Y.detailInfo,
              leftList: [{
                content: "黑鲸折上折",
                type: "span",
                style: m + " margin-right: 6rpx;"
              }],
              rightList: []
            }, Y && Y.balanceDesc ? (ae.leftCanClick = !0, ae.leftList.push({
              content: Y.balanceDesc,
              type: "leftIconCapsule"
            })) : Y && Y.canUseTimes && (ae.leftCanClick = !0, ae.leftList.push({
              content: "剩余" + Y.canUseTimes + "次",
              type: "leftIconCapsule"
            })), Y.showDesc && 3 === Y.selectChoice ? ae.rightList.push({
              content: Y.showDesc,
              type: "span",
              style: l
            }) : (ae.rightList.push({
              content: "" + Y.redPackageDiscount,
              type: "span",
              style: u,
              class: "font-tc-currency"
            }, {
              content: "，抵扣",
              type: "span",
              style: l
            }, {
              content: "¥" + Y.reduceAmount,
              type: "span",
              style: u,
              class: "font-tc-currency"
            }, I(Y)), ae.rightCanClick = !0), q.push(ae), ae.trackContent = o.getContent(ae.rightList, "span"))))) : j.prefixDes = "", j.promotionList = q, se = k.totalPrice || 0, ce = F.resourceInfos.map((function(e) {
              return {
                sceneryId: e.resourceId || "",
                ticketId: e.policyId || "",
                payAmount: e.amountAdvance
              }
            })), pe = {
              resourceId: (o.sceneryId || k.basicInfo.resourceId).toString(),
              productId: o.productId || k.basicInfo.productId,
              ticketId: Number(o.policyId || k.basicInfo.policyId),
              userKey: D || "",
              saleChannel: 220303,
              ticketInfoList: ce
            }, le = [k.basicInfo.uncertainTravelDay > 0 ? null : a.default.queryCashbackInfoForBook4({
              params: pe
            }), o.fetchCrossMarketingCoupon(Number(k.basicInfo.cityId), o.sceneryId), a.default.getMileageSendQueryInfo({
              params: {
                UnionId: D || "",
                PlatId: s.default.platId,
                OrderAmount: se,
                TravelDate: k.selectDate || ""
              }
            }), a.default.getPriceCalendarCopyWriting({
              params: {
                resourceId: o.sceneryId,
                productId: o.productId,
                ticketId: Number(o.policyId),
                selectDate: k.selectDate || "",
                saleChannel: 220303,
                specialSaleScene: k.isSession ? "book3.5" : "",
                selectTickets: k.basicInfo.inputNum || 0,
                userKey: o.unionId
              }
            })], Promise.all(le).then((function(e) {
              var t = i(e, 4),
                n = t[0],
                a = t[1].Body,
                s = t[2].Body,
                l = t[3],
                u = {},
                h = n && n.Body,
                d = l && l.Body,
                I = 0,
                y = o.dealSelectCouponTip(d, G, h, a ? a.priceLabelDesc : "");
              if (n && n.Body && +(n.Body.amount || 0) > 0 && j.promotionList) {
                var b = n.Body,
                  D = b.cashBackType,
                  T = void 0 === D ? 0 : D,
                  w = b.amount,
                  v = b.rules,
                  L = k.promotionInfo && k.promotionInfo.promotionList && k.promotionInfo.promotionList.find((function(e) {
                    return e.promotionType === x
                  })) || void 0,
                  A = {
                    exposeEventId: "100486",
                    promotionType: x,
                    cashBackType: T,
                    showDescInfo: !1,
                    rightCanClick: !1,
                    leftCanClick: !1,
                    allCanClick: !0,
                    cashbackSelected: L ? L.cashbackSelected : 1 === T,
                    descInfo: "",
                    leftList: [{
                      content: "订单返现",
                      type: "span",
                      style: m
                    }],
                    rightList: [r({
                      content: "" + C[T] + w,
                      type: "capsuleTag"
                    }, v ? {} : {
                      type: "tag",
                      style: "height:34rpx; font-size: 22rpx; color: #FF421C; line-height: 1; padding: 0 10rpx 0 8rpx; border-radius: 4rpx; background: linear-gradient(270deg, #FDEAE6 0%, rgba(253, 234, 230, 0.4) 100%);"
                    })]
                  };
                1 === T && (A.cashbackSelected && (I = 1 === T && T || 0), A.rightList.push(r({
                  content: ""
                }, g, {
                  onclickFunName: "cashBackClick"
                }))), 2 === T && (I = T), 1 === k.cashBackType && c.EventTrack.track(100487, {
                  type: "景酒返现勾选",
                  content: o.getCashBackContent(A.rightList)
                }), j.promotionList.push(A)
              }
              if (a && a.labelName || s && s.SendMileage && Number(s.SendMileage) > 0) {
                var S = {
                    exposeEventId: "100484",
                    promotionType: P,
                    showDescInfo: !1,
                    rightCanClick: !1,
                    leftCanClick: !1,
                    allCanClick: !1,
                    descInfo: "",
                    leftList: [{
                      content: "赠送权益",
                      type: "span",
                      style: m
                    }],
                    rightList: []
                  },
                  E = "height: 34rpx; box-sizing: border-box; font-size: 22rpx; background-color: #FDEAE6; color: #FF421C; line-height: 1; padding-right: 8rpx; padding-left: 8rpx; border-radius: 4rpx; display: flex; justify-content: center; align-items: center;";
                if (s && s.SendMileage && Number(s.SendMileage) > 0 && S.rightList.push({
                    content: "返" + s.SendMileage + "里程",
                    type: "tag",
                    style: E
                  }), a && a.labelName && (S.rightList.push({
                    content: a.labelName,
                    type: "tag",
                    style: "margin-left: 8rpx;" + E
                  }), u.couponInfoList = a.couponInfoList, u.couponDetailDes = a.couponDetailDes, u.redsBatchno = a.couponDetailDes[0].batchNo), S.rightList && S.rightList.length > 0 && (S.rightList.push(f), S.allCanClick = !0, j && j.promotionList)) {
                  var N = j && j.promotionList.findIndex((function(e) {
                    return e.promotionType === P
                  })); - 1 === N ? j && j.promotionList.push(S) : j.promotionList[N].rightList = S.rightList
                }
                j && !j.prefixDes && a.couponInfoList.length && (j.prefixDes = "订后可享" + a.couponInfoList.length + "项权益")
              }
              if (z && z.mileageReduceAmount) {
                u.mileageHeadReduceAmount = z.mileageReduceAmount, p.wlGlobalData.mileageHeadBook4CacheKey = "mileage_unionId_" + (o.unionId || "ohmdTt5oDLOb5etaE2DSoQ99nXMY");
                var B = wx.getStorageSync(p.wlGlobalData.mileageHeadBook4CacheKey);
                u.mileageHeadShow = !(!o.headerCouponEnd || o.hasHeaderCoupon || 1 != z.popShow || !z.mileagePolicyInfos.length || B && B[wx.tcDate().format("YYYY-MM-DD")])
              }
              o.setData(r({
                promotionInfo: j,
                isCouponsDataObs: !0,
                cashBackType: I,
                cashBackData: h,
                selectCouponTip: y,
                pageDataLoading: !1
              }, u), (function() {
                o.hasShowPromotions ? o.closeDownPromotions() : o.intersectionPromotionsFn()
              }));
              var R = o.mpGet(G, "showInfos.mutualExclusionPrompt");
              R && o.showToast(R), o.handlePromotionExpose(j)
            })).catch((function(e) {
              o.setData({
                pageDataLoading: !1
              })
            })), e.next = 41;
            break;
          case 40:
            k.selectDate ? (o.setData({
              pageDataLoading: !1
            }), o.hasNoSelectPriceInfo = !0) : (ue = {
              title: "本单可享",
              prefixDes: "请先选择使用日期",
              prefixYang: "",
              prefixAmount: "",
              promotionList: [],
              memberType: N
            }, o.setData({
              promotionInfo: ue,
              pageDataLoading: !1
            }), o.handlePriceCalc(), o.hasNoSelectDate = !0);
          case 41:
            b = !1, e.next = 46;
            break;
          case 44:
            o.setData({
              pageDataLoading: !1
            }), o.handlePriceCalc();
          case 46:
          case "end":
            return e.stop()
        }
      }), n, o)
    })))()
  },
  handlePromotionExpose: function(e) {
    var t = this;
    c.EventTrack.track("100471", (e.prefixDes ? e.prefixDes : "") + (e.prefixYang ? e.prefixYang : "") + (e.prefixAmount ? e.prefixAmount : "")), e.promotionList.forEach((function(e) {
      e.promotionType === x ? c.EventTrack.track(e.exposeEventId ? e.exposeEventId : "", {
        type: 1 === e.cashBackType ? "景酒返现" : "返现游",
        content: t.getCashBackContent(e.rightList)
      }) : (c.EventTrack.track(e.exposeEventId ? e.exposeEventId : "", e.trackContent), e.promotionType === A && e.descAssetsInfo.forEach((function(e) {
        c.EventTrack.track(e.exposeEventId ? e.exposeEventId : "", e.trackContent)
      })))
    }))
  },
  getContent: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
      t = arguments[1];
    return e.map((function(e) {
      return e.type === t ? e.content : ""
    })).join("")
  },
  getCashBackContent: function() {
    var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
    return this.getContent(e, "capsuleTag")
  },
  allItemClick: function(e) {
    var t = e.currentTarget.dataset,
      o = t.promotion,
      n = t.assetInfo,
      i = t.idx;
    o = n || o;
    var r = this.data,
      a = p.wlGlobalData;
    if (o && o.allCanClick) switch (o.promotionType) {
      case w:
        this.setData({
          showCouponPop: !0
        }), c.EventTrack.track(100538, r.promotionInfo.promotionList && r.promotionInfo.promotionList[i] && r.promotionInfo.promotionList[i].rightList.map((function(e) {
          return "span" === e.type ? e.content : ""
        })).join(""));
        break;
      case S:
        if (a.frontPromotionData) {
          var s = this.mpGet(a, "frontPromotionData.userAssetInfoVo.mileageUsageVo");
          if (s) {
            var l = {};
            l.rightsType = v, 1 === s.selectChoice || 3 === s.selectChoice ? l.actionType = 0 : l.actionType = 1, l.promotionId = s.promotionId, l.policyId = s.mileagePolicyInfos.map((function(e) {
              return e.policyId.toString()
            })), l.promotionTypeId = s.promotionTypeId, this.handleUserChoice(l), c.EventTrack.track(100479, ["取消勾选", "勾选"][l.actionType])
          }
        }
        break;
      case E:
        if (a.frontPromotionData.userAssetInfoVo.blackWhale) {
          var u = {};
          u.rightsType = L, 1 === a.frontPromotionData.userAssetInfoVo.blackWhale.selectChoice || 3 === a.frontPromotionData.userAssetInfoVo.blackWhale.selectChoice ? u.actionType = 0 : u.actionType = 1, u.promotionId = a.frontPromotionData.userAssetInfoVo.blackWhale.promotionId, u.promotionTypeId = a.frontPromotionData.userAssetInfoVo.blackWhale.promotionTypeId, this.handleUserChoice(u), c.EventTrack.track(100534, ["取消勾选折上折", "勾选折上折"][u.actionType])
        }
        break;
      case x:
        r.cashBackData.rules && this.setData({
          showCashBackPop: !0
        }), r.promotionInfo.promotionList && r.promotionInfo.promotionList[i] && [1, 2].includes(r.promotionInfo.promotionList[i].cashBackType) && (c.EventTrack.track(100487, {
          type: ["", "景酒返现说明", "返现游说明"][Number(r.promotionInfo.promotionList[i].cashBackType)],
          content: r.promotionInfo.promotionList[i].rightList.map((function(e) {
            return "capsuleTag" === e.type ? e.content : ""
          })).join("")
        }), c.EventTrack.track(100488, {
          type: ["", "景酒返现", "返现游"][Number(r.promotionInfo.promotionList[i].cashBackType)]
        }));
        break;
      case P:
        this.setData({
          showCrossRedsInfo: !0
        }), c.EventTrack.track(100485)
    }
  },
  leftItemClick: function(e) {
    var t = e.currentTarget.dataset,
      n = t.promotion,
      i = t.idx,
      r = this.data;
    if (n.leftCanClick) switch (n.promotionType) {
      case w:
        break;
      case v:
        r.promotionInfo && r.promotionInfo.promotionList && (this.setData(o({}, "promotionInfo.promotionList[" + i + "].showDescInfo", !r.promotionInfo.promotionList[i].showDescInfo)), c.EventTrack.track(100480));
        break;
      case L:
        r.promotionInfo && r.promotionInfo.promotionList && (this.setData(o({}, "promotionInfo.promotionList[" + i + "].showDescInfo", !r.promotionInfo.promotionList[i].showDescInfo)), c.EventTrack.track(100539));
        break;
      case x:
        break;
      case A:
        this.setData({
          showProfitPop: !0,
          descAssetsInfo: r.promotionInfo.promotionList[i].descAssetsInfo
        }), c.EventTrack.track(100548, "说明查看")
    }
  },
  cashBackClick: function(e) {
    var t = e.currentTarget.dataset.idx,
      n = this.data;
    if (n.promotionInfo.promotionList && n.promotionInfo.promotionList[t]) {
      this.setData(o({}, "promotionInfo.promotionList[" + t + "].cashbackSelected", !n.promotionInfo.promotionList[t].cashbackSelected));
      var i = 0;
      n.promotionInfo.promotionList[t].cashbackSelected && (i = n.promotionInfo.promotionList[t].cashBackType), this.setData({
        cashBackType: i
      }), c.EventTrack.track(100487, {
        type: ["景酒返现取消勾选", "景酒返现勾选"][Number(n.promotionInfo.promotionList[t].cashbackSelected)]
      })
    }
  },
  rightItemClick: function(e) {
    var t = e.currentTarget.dataset,
      n = t.promotion,
      i = t.idx,
      r = this.data,
      a = p.wlGlobalData;
    if (n.rightCanClick) switch (n.promotionType) {
      case w:
        break;
      case A:
        r.promotionInfo && r.promotionInfo.promotionList && (this.setData(o({}, "promotionInfo.promotionList[" + i + "].showDescInfo", !r.promotionInfo.promotionList[i].showDescInfo)), c.EventTrack.track(100548, ["收起", "展开"][Number(r.promotionInfo.promotionList[i].showDescInfo)]));
        break;
      case v:
        if (a.frontPromotionData) {
          var s = this.mpGet(a, "frontPromotionData.userAssetInfoVo.mileageUsageVo");
          if (s) {
            var l = {};
            l.rightsType = v, 1 === s.selectChoice || 3 === s.selectChoice ? l.actionType = 0 : l.actionType = 1, l.promotionId = s.promotionId, l.policyId = s.mileagePolicyInfos.map((function(e) {
              return e.policyId.toString()
            })), l.promotionTypeId = s.promotionTypeId, this.handleUserChoice(l), c.EventTrack.track(100479, ["取消勾选", "勾选"][l.actionType])
          }
        }
        break;
      case L:
        if (a.frontPromotionData) {
          var u = this.mpGet(a, "frontPromotionData.userAssetInfoVo.blackWhale");
          if (u) {
            var h = {};
            h.rightsType = L, 1 === u.selectChoice || 3 === u.selectChoice ? h.actionType = 0 : h.actionType = 1, h.promotionId = u.promotionId, h.promotionTypeId = u.promotionTypeId, this.handleUserChoice(h), c.EventTrack.track(100534, ["取消勾选折上折", "勾选折上折"][h.actionType])
          }
        }
        break;
      case x:
        break;
      case P:
        c.EventTrack.track(100485, n.trackContent)
    }
  },
  closeCrossRedsInfo: function(e) {
    this.setData({
      showCrossRedsInfo: !1
    })
  },
  intersectionPromotionsFn: function() {
    var e = this,
      t = !1,
      o = 100,
      n = wx.createIntersectionObserver(),
      i = this.createSelectorQuery();
    i.select(".submit-info").boundingClientRect(), i.exec((function(e) {
      e[0] && (o = e[0].height)
    })), n.relativeToViewport({
      bottom: -o
    }).observe("#promotion-info", (function(o) {
      o.intersectionRatio > 0 ? (t = !0, e.hasShowPromotions = !0, e.closeDownPromotions()) : n.disconnect()
    })), setTimeout((function() {
      if (!t) {
        var o = e.downPromotionsDataFn();
        e.setData({
          showDownPromotions: !0,
          downPromotionsData: o
        }), c.EventTrack.track(100898, o)
      }
    }), 500)
  },
  downPromotionsDataFn: function() {
    var e = this.frontPromotionData,
      t = e.userAssetInfoVo,
      o = e.showInfos,
      n = t && t.mileageUsageVo && t.mileageUsageVo.mileageReduceAmount || 0,
      i = o && o.reduceAmount || 0,
      r = this.data.cashBackData && this.data.cashBackData.amount || 0,
      a = t && t.blackWhale && t.blackWhale.reduceAmount || 0,
      s = parseFloat((i + n + a).toFixed(2));
    return s > 0 ? ["本单最高可减", s, "元"] : n > 0 ? ["本单里程可再抵扣", n, "元"] : r > 0 ? ["出游后做任务再返", r, "元"] : []
  }
};