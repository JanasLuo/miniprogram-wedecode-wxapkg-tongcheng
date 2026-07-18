function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
var t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var o = arguments[t];
      for (var n in o) Object.prototype.hasOwnProperty.call(o, n) && (e[n] = o[n])
    }
    return e
  },
  o = require("../../../../../track/eventTrack"),
  n = e(require("../../../../../utils/navigation")),
  a = require("../../common/tourist"),
  i = require("../../../../../utils/util"),
  r = e(require("../../../../../utils/Tracer.js")),
  c = getApp();
module.exports = {
  getSubmitData: function() {
    var e = this.data,
      t = e.basicInfo,
      o = e.totalPrice,
      a = e.payType,
      i = e.attachMsgSubmitData,
      s = void 0 === i ? {} : i,
      d = e.daytripExplainList,
      u = e.explainSelectProductIndex,
      m = e.explainSelectPackageIndex,
      f = e.isHasCart,
      y = e.isAddCart,
      b = e.chooseWinFreeOrder,
      v = e.winFreeOrderInfo,
      N = e.additionalInforData,
      g = e.precastChecked,
      k = c.wlGlobalData.trackLocation || {},
      C = k.countryId,
      T = k.countryName,
      L = void 0 === T ? "" : T,
      M = k.province,
      w = void 0 === M ? "" : M,
      D = k.provinceId,
      A = k.district,
      P = void 0 === A ? "" : A,
      S = k.countyId,
      x = k.cityName,
      E = void 0 === x ? "" : x,
      O = k.cityId,
      B = k.latitude,
      R = void 0 === B ? "" : B,
      V = k.longitude,
      W = void 0 === V ? "" : V,
      _ = {
        openId: this.openId,
        unionid: this.unionId,
        pageFrom: this.from || "",
        trackParam_IF: n.default.getIf(),
        trackParam_CH: n.default.readCh(),
        TrackParam_OF: n.default.getOf(),
        traceToken: this.traceToken,
        weChatSceneId: c.globalData.scene,
        longitude: W || 0,
        latitude: R || 0,
        appid: 2,
        wallet: c.globalData.wallet || 0,
        countryId: Number(C || 0),
        countryName: L,
        provinceId: Number(D || 0),
        provinceName: w,
        cityId: Number(O || 0),
        cityName: E,
        countyId: Number(S || 0),
        countyName: P
      },
      q = s.bookMan,
      j = void 0 === q ? "" : q,
      F = s.bookMobile,
      G = void 0 === F ? "" : F,
      H = s.linkEmail,
      U = void 0 === H ? "" : H,
      X = s.linkMobile,
      z = void 0 === X ? "" : X,
      J = s.linkMobileCode,
      K = void 0 === J ? "" : J,
      Q = s.bookRemark,
      Y = void 0 === Q ? "" : Q;
    "" == G && r.default.putData({
      event_name: "attachMsgSubmitData",
      target: "联系人手机号为空",
      extend_info: {
        msg: {
          attachMsgSubmitData: s,
          additionalInforData: N
        }
      }
    });
    var Z = l(this, G, K),
      $ = Z.linkCountry,
      ee = Z.linkCountryName,
      te = Z.resourceList,
      oe = Z.needaddnewcontactList,
      ne = Z.bookManInfo,
      ae = [];
    return b && ae.push({
      rightsProductId: v.productId,
      rightsTypeId: v.productType,
      RightsNum: 1,
      policyId: this.policyId
    }), {
      submitData: {
        OpenId: this.openId,
        UnionId: this.unionId,
        openId: this.openId,
        unionId: this.unionId,
        DeviceId: "",
        bookMan: j || ne.travelName || "",
        bookMobile: G || ne.travelMobile || "",
        linkEmail: U,
        linkMobile: z,
        linkMobileCode: K,
        linkCountry: $,
        linkCountryName: ee,
        changeShowInfo: (1 === t.precastTravelDay || t.uncertainTravelDay > 0) && g || 1 === t.standByTicket && 1 === t.standByTicketWithInfo.selected ? 1 : 0,
        totalAmount: o || 0,
        platId: 852,
        refId: Number(this.refId || 0),
        isPreOrder: 1 === t.precastTravelDay ? 1 : t.uncertainTravelDay > 0 ? 2 : 0,
        waitingGrab: 1 === t.standByTicket ? 1 : 0,
        resourceList: te,
        couponList: this.frontPromotionData ? p(this.frontPromotionData) : [],
        memberRightsList: ae,
        deliveryInfo: {},
        clientInfo: _,
        extendInfo: "",
        buyMode: 0,
        localSource: I(),
        bookRemark: Y,
        isPayLater: t.isEarlyBook && o && o > 0 && 1 == a ? 1 : 0,
        fromWebWhere: Number(this.fromWebWhere || 0),
        saleResourceId: this.saleResourceId || c.wlGlobalData.saleId || "",
        outTrack: c.wlGlobalData.outtrack || "",
        additionProductsList: [],
        daytripPackage: h(d, u, m, t, f, y),
        wxOrderVersion: 1
      },
      needaddnewcontactList: oe
    }
  }
};
var l = function(e, t, o) {
    var n = e.data,
      a = n.basicInfo,
      i = n.policyTouristsList,
      r = void 0 === i ? [] : i,
      c = n.selectPriceInfo,
      l = n.selectDate,
      u = n.orderList,
      m = void 0 === u ? [] : u,
      p = n.cashBackType,
      f = n.noTouristsInfo,
      I = void 0 === f ? {} : f,
      h = n.touristsData,
      b = n.isTermTicket,
      v = [],
      N = [],
      g = "",
      k = "",
      C = {
        travelName: "",
        travelMobile: ""
      };
    return r.forEach((function(n, i) {
      var r = n.customersList,
        u = void 0 === r ? [] : r,
        f = n.inputNum,
        T = n.policyId,
        L = n.price,
        M = n.showId,
        w = void 0 === M ? "" : M,
        D = n.needEnglishName,
        A = [];
      if (0 === n.needAllInfo) A = [{
        name: "游客"
      }];
      else if (h.showInputModule) {
        var P = I.formVal,
          S = s(P, D, T, a, m),
          x = S.contact,
          E = S.contactInfo;
        A = [x], N = E, 1 === a.needCountryInfo && P.nationalityInfo && (g = P.nationalityInfo.nationalCode || "", k = P.nationalityInfo.nationality || "")
      } else {
        var O = d(u, D, T, a, m);
        A = O.contacts, N = N.concat(O.contactInfo), 1 === a.needCountryInfo && O.linkCountry && O.linkCountryName && (g = O.linkCountry, k = O.linkCountryName)
      }
      var B = e.extraMap && e.extraMap.isMountList && e.extraMap.selectSceneInfos && e.extraMap.selectSceneInfos.length > 0 ? e.extraMap.selectSceneInfos : 23239 === a.productMode && 1 === a.isTogetherSceneTicket && a.sceneInfoList.length > 0 ? a.sceneInfoList : [];
      A.length && (A[0].mobile || (A[0].mobile = t || a.mobile || "", A[0].mobileCode = t ? o : "86"), 0 == i && (C.travelName = A[0].name, C.travelMobile = A[0].mobile));
      var R = m.length && m[i] && m[i].supplementaryList ? m[i].supplementaryList : [],
        V = {
          resourceId: Number(e.sceneryId),
          policyId: Number(T),
          qty: Number(f),
          price: 0 === i ? Number(c ? c.amountAdvance : 0) : L,
          travelBeginTime: l + " 00:00:00",
          travelEndTime: l + " 23:59:59",
          selectedDate: b ? "" : l || "",
          showId: 0 === i ? a.orderOutShowId : w,
          contactList: A,
          bookingSource: 0 === i ? 0 : 1,
          policyName: n.productName,
          shelfId: 0 === i ? e.shelfId : n.shelfId || "",
          showDes: 0 === i ? y(B) : "",
          showList: e.showDramaList,
          supplementaryList: a.needAdditionalInfo ? R : [],
          cashBackType: e.ifActivityScenery && a.uncertainTravelDay <= 0 ? {
            0: 7,
            1: 6,
            2: 8,
            3: 9
          } [p] : p
        };
      v.push(V)
    })), {
      resourceList: v,
      linkCountry: g,
      linkCountryName: k,
      needaddnewcontactList: N,
      bookManInfo: C
    }
  },
  s = function(e, t, o, n, r) {
    var c = e.chineseName,
      l = e.phoneNumber,
      s = e.phoneAreaNo,
      d = e.certType,
      m = e.certNumber,
      p = e.surname,
      y = e.givenName,
      I = e.nationalityInfo,
      h = s.countryCode || "86",
      b = "86" !== h,
      v = (0, i.trimAll)(p),
      N = (0, i.trimAll)(y),
      g = f(v, N),
      k = d && m ? (0, i.trimAll)(m[a.CertificateTypeId[d].id]) : "",
      C = u({
        linkerName: c || "",
        englishName: g,
        mobile: l ? l + "" : "",
        countryAreaCode: l ? h : "",
        certTypeId: d && m ? d : 0,
        certNo: k,
        firstName: N,
        familyName: v
      }, t, o, 0, n, r),
      T = [],
      L = [];
    return d && m && L.push({
      certType: d,
      certNo: k
    }), T.push({
      linkerName: c || g || "",
      mobile: b ? "" : l || "",
      listNos: L,
      englishXin: v,
      englishMing: N,
      countryAreaCode: h,
      areaCode: h,
      nationality: I ? I.nationality : "",
      nationalCode: I ? I.nationalCode : "",
      overSeasMobilephone: b ? ("+" + h + " " + (l || "")).trim() : ""
    }), {
      contact: C,
      contactInfo: T
    }
  },
  d = function(e, t, o, n, a) {
    var r = "",
      c = "",
      l = -1,
      s = e.flatMap((function(e) {
        return e.peopleList && e.peopleList.map((function(s) {
          l++;
          var d = u({
              linkerName: s.linkerName || "",
              englishName: s.englishName || "",
              mobile: s.showPhoneNumber || s.mobile || "",
              countryAreaCode: s.showAreaCode || "86",
              certTypeId: s.certTypeId && s.certNo ? s.certTypeId : 0,
              certNo: (0, i.trimAll)(s.certNo),
              firstName: s.englishMing || "",
              familyName: s.englishXin || "",
              crowdType: e.crowdType
            }, t, o, l, n, a),
            m = [];
          return m.push({
            id: s.id || "",
            memberId: s.memberId + "",
            linkerName: s.linkerName || ""
          }), s.nationalCode && s.nationality && (r = s.nationalCode, c = s.nationality), {
            contact: d,
            contactInfo: m
          }
        })) || []
      }));
    return {
      contacts: s.map((function(e) {
        return e.contact
      })),
      contactInfo: s.flatMap((function(e) {
        return e.contactInfo
      })),
      linkCountry: r,
      linkCountryName: c
    }
  },
  u = function(e, t, o, n, i, r) {
    var c = e.linkerName,
      l = e.englishName,
      s = e.mobile,
      d = void 0 === s ? "" : s,
      u = e.countryAreaCode,
      p = e.certTypeId,
      f = e.certNo,
      y = void 0 === f ? "" : f,
      I = e.firstName,
      h = e.familyName,
      b = e.crowdType;
    return {
      crowdType: Number(b || 0),
      name: c || l || "游客",
      mobile: d,
      mobileCode: u,
      idCard: y,
      idCardType: y ? Number(a.CertificateTypeId[p].typeId) : 0,
      contactExtends: m(t, l || "", d, o, n || 0, i, r),
      firstName: I,
      familyName: h
    }
  },
  m = function(e, t, o, n, a, i, r) {
    var c = [];
    if (e && t && (t && c.push({
        TcCode: "EnglishName",
        Datalist: ["|" + t]
      }), o && c.push({
        TcCode: "ContactPhone",
        Datalist: ["|" + o]
      })), 1 === i.needAdditionalInfo && r.length) {
      var l = r.findIndex((function(e) {
        return e.policyId === n
      }));
      if (l > -1) {
        var s = r[l].contactExtends[a];
        s && s.contentList && c.push.apply(c, function(e) {
          if (Array.isArray(e)) {
            for (var t = 0, o = Array(e.length); t < e.length; t++) o[t] = e[t];
            return o
          }
          return Array.from(e)
        }(s.contentList))
      }
    }
    return c
  },
  p = function(e) {
    var t = function(e) {
        return {
          copCode: e.promotionId || "",
          copAmount: e.reduceAmount || e.mileageReduceAmount || 0,
          copNum: e.batchCouponCode || "",
          batchNo: e.batchNo || "",
          policyId: e.policyId || 0,
          buyRightsProductId: 0,
          mileage: e.mileageNum || 0
        }
      },
      o = (e && e.showInfos && e.showInfos.mergerPromotionInfos || []).reduce((function(e, o) {
        return 1 === o.selectChoice && o.policySingleInfos ? e.concat(o.policySingleInfos.map(t)) : e
      }), []),
      n = [],
      a = e && e.userAssetInfoVo && e.userAssetInfoVo.blackWhale;
    a && 1 === a.selectChoice && (n = [t(a)]);
    var i = [],
      r = e && e.userAssetInfoVo && e.userAssetInfoVo.mileageUsageVo;
    return r && 1 === r.selectChoice && r.mileagePolicyInfos && (i = r.mileagePolicyInfos.map(t)), [].concat(o, n, i).filter((function(e) {
      return !!e.copCode
    }))
  },
  f = function(e, t) {
    return [e, t].filter(Boolean).join("/")
  },
  y = function(e) {
    return e.map((function(e) {
      return e.Content || e.content || ""
    })).filter(Boolean).join("/")
  },
  I = function() {
    var e = (c.wlGlobalData.localMember || {}).isNewLocal;
    return {
      "本地": 1,
      "异地": 2,
      "未知": 0
    } [void 0 === e ? "未知" : e]
  },
  h = function(e, n, a, i, r, c) {
    if (!(e && e.length && e[n])) return null;
    var l = e[n];
    if (!l.packageList || !l.packageList[a]) return null;
    var s = l.packageList[a];
    return o.EventTrack.track(100658, {
      sceneryName: i.resourceName,
      isHasCart: r,
      isAddCart: c,
      type: l.packageIconType,
      id: l.productCode,
      price: s.packageTotalPrice
    }), t({
      productCode: l.productCode,
      playDate: l.playDate,
      passengerList: l.passengerList
    }, s)
  };