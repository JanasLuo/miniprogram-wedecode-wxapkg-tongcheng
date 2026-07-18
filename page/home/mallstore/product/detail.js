var a = require("../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../@babel/runtime/helpers/regeneratorRuntime"),
  e = require("../../../../@babel/runtime/helpers/asyncToGenerator"),
  n = (a(require("../../../../util/regenerator-runtime")), require("../../../../util/encrypt")),
  s = getApp(),
  i = require("../util/util.js"),
  o = "../../../../",
  c = require(o + "util/util.js"),
  r = require(o + "util/userInfo.js"),
  d = require(o + "util/common.js"),
  l = require("../util/sku.js"),
  u = "",
  h = "",
  p = r.getUnionid,
  f = null;
wx.getSystemInfoSync().SDKVersion;
Page({
  data: {
    defaultUrl: "",
    headerbar: 0,
    scrollTop: 0,
    secbar: "",
    currentIndex: 0,
    intoView: 0,
    mileages: "",
    detail: "",
    recommondList: "",
    recHeight: "",
    recIndex: 0,
    critical: "",
    isShowAfs: !1,
    isShowAct: !1,
    isShowSku: !1,
    SkuList: [],
    layer: !1,
    HImgIdx: 1,
    scribingPrice: "",
    normalPrice: "",
    hasIntr: "",
    imgHeight: "",
    defaultSku: [],
    pdNum: 1,
    loading: !1,
    totalNavHeightNew: s.globalData.statusBarHeightNew,
    totalTopHeight: s.globalData.totalNavHeightNew,
    sedpage: !1,
    coupons: "",
    adr: "",
    isShowCoupon: !1,
    secConfirm: !1,
    canvasWidth: "",
    canvasHeight: "",
    shareImgUrl: "",
    acitvityImg: "",
    hasSelcet: !1,
    onError: !1,
    limtCount: 1,
    isChageAddress: !1,
    wxrefid: "",
    FriendShare: "",
    sceneValue: "",
    isAgress: !1,
    isFromWindow: !1,
    isShowAddDeskTips: !1,
    operationTime: null,
    ShowSnapShot: !1,
    QrCodeImage: "",
    airlineInput: "",
    isShowAirInputClose: "",
    airLinPos: "",
    airChooseIndex: "",
    PageModel: "picture"
  },
  jsData: {
    toptoHd: [],
    barname: [],
    skuId: "",
    searchKey: "",
    MultiProduct: !1,
    wxrefid: "",
    channelCode: "",
    storeCode: "",
    BandId: "",
    skuType: "",
    snapShotUrl: ""
  },
  onLoad: function(a) {
    var t = this,
      e = getApp(),
      n = wx.tcUtil.getSystemInfoSync() || {},
      s = wx.tcUtil.get(e, "globalData.comConfigData.mallSkylineInfo", {}),
      o = wx.tcUtil.compareVersion(e.appVersion, s.xcxVersion) >= 0,
      c = wx.tcUtil.compareVersion(n.SDKVersion, s.SDKVersion) >= 0,
      r = wx.tcUtil.compareVersion(n.version, s.appVersion) >= 0;
    t.jsData.skuId = a.skuId, t.jsData.searchKey = a.searchKey || "", t.jsData.wxrefid = a.wxrefid || "", t.jsData.channelCode = a.channelCode || "", t.jsData.storeCode = a.storeCode || "", t.jsData.BandId = a.BandId || "", t.jsData.priceTagId = a.priceTagId || "", c && o && r && "skyline" == this.renderer ? (t.setIsFromDesktop(), t.getUserinfo(), t.shareQrImage(), wx.getSystemInfo({
      success: function(e) {
        t.setData({
          canvasWidth: e.windowWidth,
          canvasHeight: .8 * e.windowWidth,
          wxrefid: a.wxrefid
        }), h = e.windowWidth
      }
    }), t.jsData.storeCode && i.evDetail("^WX_mp^商品详情页^门店信息", "^".concat(t.jsData.BandId, "^").concat(t.jsData.storeCode, "^").concat(t.jsData.wxrefid, "^"), "曝光"), i.pageDetail()) : wx.reLaunch({
      url: "/page/home/mallshop/detail/detail?skuId=".concat(a.skuId, "&searchKey=").concat(a.searchKey, "&wxrefid=").concat(a.wxrefid, "&channelCode=").concat(a.channelCode, "&storeCode=").concat(a.storeCode)
    })
  },
  onRouteDone: function() {
    this.setData({
      PageModel: "view"
    })
  },
  onReady: function() {},
  onShow: function() {
    var a = this,
      t = a.jsData.skuId,
      e = wx.getLaunchOptionsSync().scene || "";
    if (1154 == e) return a.getFriendCricle(), void a.setData({
      sceneValue: e
    });
    a.data.isChageAddress && (a.getUserAddress(t), a.data.isChageAddress = !1), a.getdedailInfo(t), wx.tcCommon.getPrivacyAuthorization(1).then((function(t) {
      t && t.agree && a.setData({
        isAgress: !0
      })
    }))
  },
  snapshotInit: function() {
    var a = this;
    wx.nextTick((function() {
      a.createSelectorQuery().select("#view").node().exec((function(t) {
        t[0].node.takeSnapshot({
          type: "arraybuffer",
          format: "png",
          success: function(t) {
            var e = "".concat(wx.env.USER_DATA_PATH, "/proudct").concat((new Date).getTime(), ".png");
            wx.getFileSystemManager().writeFileSync(e, t.data, "binary"), a.jsData.snapShotUrl = e
          },
          fail: function(a) {
            wx.showLoading({
              title: "保存失败..."
            })
          }
        })
      }))
    }), 1e3)
  },
  getdedailInfo: function(a, t) {
    var e = this,
      n = e.jsData,
      s = a || n.skuId;
    e.data.secConfirm = !1, i.intPostUnifi({
      servicename: "spuApi/spus/detailV2",
      param: {
        skuId: s,
        storeCode: n.storeCode,
        priceTagId: n.priceTagId || void 0
      },
      success: function(a) {
        if (200 == a.code && a.data) {
          t || (n.barname = []);
          var o = a.data.baseInfo && a.data.baseInfo.images;
          e.options.imageUrl && (o[0].imgUrl = e.options.imageUrl), o.forEach((function(a, t) {
            a.imgUrl = i.TcWepP(a.imgUrl)
          })), a.data.baseInfo || e.setData({
            onError: !0
          }), n.skuType = a.data.baseInfo.skuType;
          var c = a.data.baseInfo,
            r = a.data.sales,
            d = (a.data.button, a.data.saleAttrs && a.data.saleAttrs.attrs || []),
            u = c && c.images[0] && c.images[0].imgSize;
          !t && n.barname.push("商品"), d && d.length > 0 && (n.MultiProduct = !0, e.data.secConfirm = !0, i.evDetail("^WX_mp^商品详情页^商品型号^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光")), a.data.airCompanySkuInfo && i.evDetail("^WX_mp^商品详情页^商品型号^积分自定义充值^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), c.introduce = e.imghtml(c.introduce), r.recommendPriceTag && r.recommendPriceTag.priceImage ? e.setData({
            acitvityImg: r.recommendPriceTag.priceImage
          }) : e.setData({
            acitvityImg: r.priceBgImage
          }), e.data.limtCount = r.buyLimit, e.setData({
            loading: !0,
            hasSelcet: !0,
            detail: a.data,
            SkuList: l.buildShowList(d, s),
            secbar: n.barname,
            hasIntr: c.introduce,
            imgHeight: u && u.substring(u.indexOf("*") + 1, u.length),
            limtCount: r.buyLimit
          }), !t && e.getcritical(c.spuId, c.categoryId, c.skuTitle), r.coinExchangeRateInfo && r.coinExchangeRateInfo.activityEndTime && e.formatOperationGroupTime(r.coinExchangeRateInfo.activityEndTime - r.coinExchangeRateInfo.currDate), e.getUserAddress(s), e.getChooseValue(), c.images && c.images.forEach((function(a, t) {
            i.evDetail("^WX_mp^商品详情页^商品主图^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(t + 1, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光")
          })), a.data.marketingInfo.coupons && a.data.marketingInfo.coupons.length > 0 && i.evDetail("^WX_mp^商品详情页^领券入口^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), a.data.afterSales && a.data.afterSales.length > 0 && i.evDetail("^WX_mp^商品详情页^服务^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), a.data.afterSales && a.data.afterSales.length > 0 && i.evDetail("^WX_mp^商品详情页^活动^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), a.data.button && a.data.button.icon && i.evDetail("^WX_mp^商品详情页^里程不足浮标", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), i.evDetail("^WX_mp^商品详情页^立即购买", "^".concat(s, "^").concat(c.skuTitle, "^立即购买^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), i.evDetail("^WX_mp^商品详情页^", "^".concat(s, "^").concat(c.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "访问")
        } else e.setData({
          onError: !0
        })
      }
    })
  },
  getcritical: function(a, t, e) {
    var n = this,
      s = n.jsData;
    i.intPostUnifi({
      servicename: "spuApi/spus/evaluations",
      param: {
        spuId: a,
        pageSize: 2,
        pageNum: 1
      },
      success: function(o) {
        200 == o.code && o.data ? (o.data && o.data.list && o.data.list.length > 0 && (3 != s.skuType ? s.barname.push("评价") : s.barname.push("详情"), n.setData({
          critical: o.data
        }), i.evDetail("^WX_mp^商品详情页^商品详情页评价列表^", "^".concat(n.jsData.skuId, "^").concat(n.data.detail.baseInfo.skuTitle, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "曝光")), n.getRecommond(t, e, a)) : n.getRecommond(t, e, a)
      }
    })
  },
  getRecommond: function(a, t, e) {
    var n = this,
      s = this.jsData;
    i.intPostUnifi({
      servicename: "spuApi/spus/recommends",
      param: {
        spuId: e,
        catalogId: a,
        keyword: t,
        pageSize: 6,
        pageNum: 0,
        storeCode: s.storeCode
      },
      success: function(a) {
        if (200 == a.code && a.data) {
          var t = a.data.skuItems;
          if (!t || 0 == t.length) return n.data.hasIntr && s.barname.push("详情"), n.setData({
            secbar: s.barname
          }), void n.computedBar();
          3 != s.skuType && s.barname.push("推荐"), n.data.critical && n.data.critical.list.length > 0 && 3 == s.skuType ? (s.barname.push("推荐"), s.barname.push("评价")) : n.data.hasIntr && s.barname.push("详情"), 3 == s.skuType && !n.data.critical.list && s.barname.push("推荐"), i.evDetail("^WX_mp^商品详情页^", "^".concat(n.jsData.skuId, "^").concat(s.barname, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "曝光"), i.evDetail("^WX_mp^商品详情页^商品详情页推荐^", "^".concat(n.jsData.skuId, "^").concat(n.data.detail.baseInfo.skuTitle, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "曝光"), t && t.forEach((function(a) {
            i.evDetail("^WX_mp^商品详情页^商品详情页推荐^商品坑位", "^".concat(a.baseInfo.skuId, "^").concat(a.baseInfo.title, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "曝光")
          })), n.setData({
            recommondList: n.returnArray(t, 6),
            secbar: s.barname,
            recHeight: t.length >= 6 ? "732rpx" : "350rpx"
          }), n.computedBar()
        }
      }
    })
  },
  computedBar: function() {
    var a = this.jsData,
      t = this.createSelectorQuery();
    3 != a.skuType ? (t.select(".fdbar").boundingClientRect(), t.select("#productInfo").boundingClientRect(), t.select("#yelp").boundingClientRect(), t.select("#recommend").boundingClientRect(), t.select("#pd-intr").boundingClientRect(), t.exec((function(t) {
      t && t.forEach((function(e, n) {
        n > 0 && e && a.toptoHd.push(e.top - t[0].bottom - 10)
      }))
    }))) : (t.select(".fdbar").boundingClientRect(), t.select("#productInfo").boundingClientRect(), t.select("#pd-intr").boundingClientRect(), t.select("#recommend").boundingClientRect(), t.select("#yelp").boundingClientRect(), t.exec((function(t) {
      t && t.forEach((function(e, n) {
        n > 0 && e && a.toptoHd.push(e.top - t[0].bottom - 10)
      }))
    })))
  },
  choosesku: function(a) {
    var t = this,
      e = a.currentTarget.dataset,
      n = e.items,
      s = e.cell,
      o = t.data.SkuList,
      c = e.idx,
      r = e.index;
    if (s.status >= 2) i.showToast("暂无可售商品");
    else {
      1 == s.status ? (s.status = 0, n.selAttrValue = null) : (n.selAttrValue && 1 == n.selAttrValue.status && (n.selAttrValue.status = 0), s.status = 1, n.selAttrValue = s), o[c] = n, o[c].attrValues.forEach((function(a) {
        1 == a.status && (a.status = 0)
      })), o[c].attrValues[r].status = s.status, l.resetStatus(o), t.setData({
        SkuList: o,
        hasSelcet: !1
      });
      for (var d = o[0].selAttrValue && o[0].selAttrValue.skuList || [], u = 1; u < o.length; u++) d = l.getSameSkuIds(d, o[u].selAttrValue && o[u].selAttrValue.skuList || []);
      1 == d.length && t.getdedailInfo(d[0], 1), t.getChooseValue(), i.evDetail("^WX_mp^商品详情页^商品型号^", "^".concat(t.jsData.skuId, "^").concat(t.data.detail.baseInfo.skuTitle, "^").concat(t.jsData.wxrefid, "^").concat(t.jsData.channelCode, "^"), "点击")
    }
  },
  getChooseAttrValue: function() {
    for (var a = this.data.SkuList, t = [], e = 0; e < a.length; e++) {
      var n = a[e].selAttrValue;
      n && t.push(n.attrValue)
    }
    return i.evDetail("^WX_mp^商品详情页^规格弹窗^规格选择", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(t, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"), t.join(",")
  },
  getChooseValue: function() {
    var a = [],
      t = this.getChooseAttrValue();
    t && a.push(t), a.push(this.data.pdNum + this.data.detail.baseInfo.unit || "件"), a.join("，"), this.setData({
      defaultSku: a
    })
  },
  imghtml: function(a) {
    if (a) {
      var t = new RegExp("(i?)(<img.*?style=['\"])([^>]+>)", "gmi");
      return (a = a.replace(t, "$2max-width:100%;$3")) && a.replace(/<img /g, '<img width="100%" style="display:block;height:100%"')
    }
    return a
  },
  updatebar: function() {
    var a = this.jsData;
    this.setData({
      secbar: a.barname
    })
  },
  getCoupons: function() {
    var a = this,
      t = this.data.detail;
    t.marketingInfo.coupons && 0 == t.marketingInfo.coupons.length || (i.evDetail("^WX_mp^商品详情页^领券入口^", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), i.evDetail("^WX_mp^商品详情页^促销弹窗^", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), i.evDetail("^WX_mp^商品详情页^促销弹窗^优惠券^", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "曝光"), wx.showLoading({
      title: "加载中"
    }), i.intPostUnifi({
      servicename: "spuApi/spus/coupons",
      param: {
        buyLimit: t.sales.buyLimit,
        payType: t.sales.paymentType,
        salePrice: t.sales.salePrice,
        skuTitle: t.baseInfo.skuTitle,
        skuType: t.baseInfo.skuType,
        spuId: t.baseInfo.spuId,
        storeCode: a.jsData.storeCode
      },
      success: function(t) {
        200 == t.code && t.data && t.data.coupons && (wx.hideLoading(), a.setData({
          layer: !0,
          isShowCoupon: !0,
          coupons: t.data
        }))
      }
    }))
  },
  getcurcoupons: function(a) {
    var t = this,
      e = a.currentTarget.dataset.item;
    e.batchCode && (i.evDetail("^WX_mp^商品详情页^促销弹窗^优惠券^立即领取", "^".concat(t.jsData.skuId, "^").concat(t.data.detail.baseInfo.skuTitle, "^").concat(t.jsData.wxrefid, "^").concat(t.jsData.channelCode, "^"), "点击"), wx.showLoading({
      title: "领取中"
    }), i.intPostUnifi({
      servicename: "userApi/coupons/recharge",
      param: {
        batchCode: e.batchCode,
        spuId: t.data.detail.baseInfo.spuId
      },
      success: function(a) {
        200 == a.code ? (wx.hideLoading(), i.showToast("领取成功!"), setTimeout((function() {
          t.getCoupons()
        }), 2e3)) : i.showToast(a.data.msg || "领取失败!")
      }
    }))
  },
  getUserAddress: function(a, t) {
    var e = this,
      n = e.data.detail;
    i.intPostUnifi({
      servicename: "spuApi/spus/freightRemindV2",
      param: {
        skuId: a,
        addressCode: t || "",
        num: e.data.pdNum,
        deliveryType: n.deliveryTypes && n.deliveryTypes[0] && n.deliveryTypes[0].deliveryType
      },
      success: function(t) {
        if (200 == t.code && t.data) {
          var s = t.data.addressInfo && t.data.button;
          s && (n.button = s), i.evDetail("^WX_mp^商品详情页^立即购买", "^".concat(e.jsData.skuId, "^").concat(e.data.detail.baseInfo.skuTitle, "^").concat(s, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光"), e.setData({
            adr: t.data,
            detail: n
          }), t.data.addressInfo && i.evDetail("^WX_mp^商品详情页^地址^", "^".concat(a, "^").concat(n.baseInfo.skuTitle, "^").concat(e.jsData.wxrefid, "^").concat(e.jsData.channelCode, "^"), "曝光")
        }
      }
    })
  },
  checkAddress: function(a) {
    var t = this,
      e = a.currentTarget.dataset.item;
    t.data.isChageAddress = !0, e.addressInfo ? i.navigateTo(0, e.adrLsUrl, 1) : i.navigateTo(0, e.adrEdUrl, 1), i.evDetail("^WX_mp^商品详情页^地址^", "^".concat(t.jsData.skuId, "^").concat(t.data.detail.baseInfo.skuTitle, "^").concat(t.jsData.wxrefid, "^").concat(t.jsData.channelCode, "^"), "点击")
  },
  MinCount: function() {
    var a = this.data.pdNum;
    this.setData({
      pdNum: a - 1 > 1 ? a - 1 : 1
    }), this.getChooseValue(), i.evDetail("^WX_mp^商品详情页^规格弹窗^数量减号", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  addCount: function() {
    var a = this.data.limtCount,
      t = this.data.pdNum;
    t >= a ? i.showToast("超过最大购买数量~") : (this.setData({
      pdNum: t <= a ? Number(this.data.pdNum) + 1 : a
    }), this.getChooseValue(), i.evDetail("^WX_mp^商品详情页^规格弹窗^数量加号", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"))
  },
  changeCount: function(a) {
    var t = this.data.limtCount,
      e = (this.data.pdNum, a.detail.value ? parseInt(a.detail.value) : "");
    this.setData({
      pdNum: "" == e ? "" : e < t ? e : t
    }), i.evDetail("^WX_mp^商品详情页^规格弹窗^输入", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  goOrder: function(a) {
    var t = this,
      e = this.jsData,
      n = a.target.dataset.item,
      s = a.target.dataset.type || null,
      o = t.data.adr.addressInfo && t.data.adr.addressInfo.addressCode,
      c = e.searchKey,
      r = t.data.detail.deliveryTypes,
      d = n.saleAttrs && n.saleAttrs.attrs.length,
      l = this.data.pdNum || 1;
    if (i.evDetail("^WX_mp^商品详情页^立即购买^", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"), !t.data.isAgress) return wx.tcCommon.showPrivacyAuthorization(1).then((function(a) {
      if (!a || !a.agree) return !1;
      t.setData({
        isAgress: !0
      }), wx.setStorage({
        key: "mall_home_acceptLicense",
        data: "agree"
      })
    })), !1;
    if (this.data.detail.sales && this.data.detail.sales.buyLimitRemind) return i.showToast(this.data.detail.sales.buyLimitRemind), !1;
    if (1 != n.button.type && 2 != n.button.type && 8 != n.button.type && 9 != n.button.type) return i.showToast("看看其他商品吧~"), !1;
    if (0 != e.channelCode.indexOf("couponList"))
      if (this.data.detail.airCompanySkuInfo && this.data.detail.airCompanySkuInfo.exchangeRate && !this.data.airlineInput) i.showToast("请输入充值的金额~");
      else {
        var u = i.H5Host + "activity/mallVue3/ConfirmDetail?skuId=".concat(n.baseInfo.id, "&AirCode=").concat(n.baseInfo.rechargeInterfaceId, "&count=").concat(l, "&addressCode=").concat(o, "&zoneId=").concat(c, "&refid=").concat(e.wxrefid, "&channelCode=").concat(e.channelCode, "&storeCode=").concat(e.storeCode, "&denomination=").concat(this.data.airlineInput, "&priceTagId=").concat(e.priceTagId),
          h = i.H5Host + "activity/mallVue3/AirlineExpress?skuId=".concat(n.baseInfo.id, "&AirCode=").concat(n.baseInfo.rechargeInterfaceId, "&count=").concat(l, "&addressCode=").concat(o, "&zoneId=").concat(c, "&refid=").concat(e.wxrefid, "&channelCode=").concat(e.channelCode, "&storeCode=").concat(e.storeCode, "&denomination=").concat(this.data.airlineInput, "&priceTagId=").concat(e.priceTagId);
        if ((0 == r.length || 2 != r[0].deliveryType) && !(1 != t.data.detail.baseInfo.skuType || t.data.adr && t.data.adr.addressInfo)) return i.showToast("请先添加地址~"), !1;
        if (t.data.secConfirm && 0 == s && d > 0) t.checkSku();
        else {
          if (1 != t.data.detail.baseInfo.skuType && t.data.secConfirm) return t.data.hasSelcet ? void(8 == n.button.type ? i.navigateTo(0, h, 1) : i.navigateTo(0, u, 1)) : void i.showToast("请选择商品型号");
          if (t.data.secConfirm || 1 != t.data.detail.baseInfo.skuType) return 1 == s && e.MultiProduct || 0 == d ? t.data.hasSelcet ? void(8 == n.button.type ? i.navigateTo(0, h, 1) : i.navigateTo(0, u, 1)) : void i.showToast("请选择商品型号") : void(8 == n.button.type ? i.navigateTo(0, h, 1) : i.navigateTo(0, u, 1));
          8 == n.button.type ? i.navigateTo(0, h, 1) : i.navigateTo(0, u, 1)
        }
      }
    else wx.navigateTo({
      url: "/page/home/mallstore/components/order/order?skuId=".concat(n.baseInfo.id, "&AirCode=").concat(n.baseInfo.rechargeInterfaceId, "&count=").concat(l, "&addressCode=").concat(o, "&zoneId=").concat(c, "&refid=").concat(e.wxrefid, "&channelCode=").concat(e.channelCode, "&storeCode=").concat(e.storeCode, "&denomination=").concat(this.data.airlineInput, "&priceTagId=").concat(e.priceTagId),
      routeType: "wx://modal",
      routeConfig: {
        fullscreenDrag: !0,
        popGestureDirection: "multi"
      },
      routeOptions: {
        round: !1
      }
    })
  },
  gobuyTips: function(a) {
    var t = a.currentTarget.dataset.item;
    i.evDetail("^WX_mp^商品详情页^里程不足浮标", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"), i.jumpToUrl(t.button.linkUrl)
  },
  returnArray: function(a, t) {
    if (!a || !t) return [];
    for (var e = [], n = a, s = t, i = 0, o = n.length; i < o; i += s) e.push(n.slice(i, i + s));
    return e
  },
  onHide: function() {},
  onUnload: function() {
    i.mallShareKey.imageUrl = ""
  },
  scroll: wx.tcUtil.throttle((function(a) {
    var t, e, n = this.jsData,
      s = a.detail.scrollTop;
    e = s <= 200 ? s / 200 : 1, this.setData({
      headerbar: e
    }), n.toptoHd && n.toptoHd.forEach((function(a, e) {
      s > a - 15 && (t = e)
    })), this.setData({
      currentIndex: t
    }), this.setData({
      sedpage: s > 500
    })
  }), 60),
  looptv: function(a) {
    var t = a.currentTarget.dataset.idx,
      e = this.jsData;
    i.evDetail("^WX_mp^商品详情页^", "^".concat(this.jsData.skuId, "^").concat(e.barname[t], "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"), this.setData({
      currentIndex: t,
      scrollTop: e.toptoHd[t]
    })
  },
  goTop: function(a) {
    this.setData({
      scrollTop: 0
    })
  },
  silderrec: function(a) {
    this.setData({
      recIndex: a.detail.current
    })
  },
  changeheader: function(a) {
    var t = this.data.detail.baseInfo.skuTitle;
    this.setData({
      HImgIdx: a.detail.current + 1
    }), i.evDetail("^WX_mp^商品详情页^商品主图^", "^".concat(this.jsData.skuId, "^").concat(t, "^").concat(a.detail.current + 1, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  shareImage: function(a) {
    if (a) {
      u = wx.createCanvasContext("myCanvas");
      var t = {
          cover: "https://pic5.40017.cn/i/ori/198DU4rfWZq.png",
          imgUrl: a.baseInfo.images && a.baseInfo.images[0] && a.baseInfo.images[0].imgUrl || "https://pic5.40017.cn/i/ori/RTMOtaH33i.png",
          price: a.sales.salePrice ? a.sales.salePrice : "暂无售价",
          subtitle: a.sales.deductionMileageContent ? a.sales.deductionMileageContent : "超值商品里程兑",
          type: a.sales.paymentType
        },
        e = this.data.canvasWidth,
        n = this.data.canvasHeight,
        s = i.promixify(wx.getImageInfo),
        o = [t.cover, t.imgUrl];
      Promise.all(o.map((function(a) {
        return s({
          src: a
        })
      }))).then((function(a) {
        u.drawImage(a[1].path, 0, 0, e, n), u.drawImage(a[0].path, 0, 0, e, n), u.setTextAlign("left"), u.font = "normal 20px sans-serif", u.setFillStyle("#fff"), u.fillText("售价", .02 * h, n - 80), u.font = "normal 18px sans-serif", u.fillText(1 != t.type ? "￥" : " ", .02 * h, n - 40), u.font = "normal blod 26px sans-serif", u.fillText(t.price, 1 != t.type ? .07 * h : .02 * h, n - 40), u.font = "normal 16px sans-serif", u.fillText(1 != t.type ? "" : "里程", h * (.048 * t.price.length), n - 41), u.font = "normal blod 14px sans-serif", u.fillText("价格具有时效性", .02 * h, n - 10), u.setTextAlign("center"), u.font = "normal blod 22px sans-serif", u.fillText(t.subtitle, .7 * h, n - 10), u.stroke(), u.draw()
      }))
    }
  },
  imgonError: function(a) {
    var t = a.currentTarget.dataset,
      e = t.idx,
      n = t.curr,
      s = this.data.critical;
    s.list[e].imageList[n] = "https://pic5.40017.cn/i/ori/17KyTRtm5Mc.png", this.setData({
      critical: s
    })
  },
  imgOnLoad: function(a) {
    var t = a.currentTarget.dataset.item[0],
      e = i.ChangeClipper(t && t.imgUrl, "800");
    this.setData({
      "detail.baseInfo.images[0].imgUrl": e,
      PageModel: "view"
    })
  },
  jumpYelp: function() {
    var a = this;
    i.navigateTo(0, this.data.critical.list[0].sPageLink), i.evDetail("^WX_mp^商品详情页^商品详情页评价列表^查看全部", "^".concat(a.jsData.skuId, "^").concat(a.data.detail.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击")
  },
  previewImg: function(a) {
    var t = a.currentTarget.dataset.curr,
      e = a.currentTarget.dataset.item,
      n = this;
    wx.previewImage({
      current: e[t],
      urls: e
    }), i.evDetail("^WX_mp^商品详情页^商品详情页评价列表^商品主图", "^".concat(n.jsData.skuId, "^").concat(n.data.detail.baseInfo.skuTitle, "^").concat(t + 1, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "点击")
  },
  previewheaderImg: function(a) {
    var t = a.currentTarget.dataset.curr,
      e = a.currentTarget.dataset.item,
      n = [];
    e.forEach((function(a) {
      n.push(a.imgUrl)
    })), wx.previewImage({
      current: e[t].imgUrl,
      urls: n
    })
  },
  checkafs: function(a) {
    this.setData({
      layer: !0,
      isShowAfs: !0
    }), i.evDetail("^WX_mp^商品详情页^服务^", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  checkAct: function(a) {
    this.setData({
      layer: !0,
      isShowAct: !0
    }), i.evDetail("^WX_mp^商品详情页^活动弹窗^", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击"), i.evDetail("^WX_mp^商品详情页^活动弹窗", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  checkSku: function(a) {
    this.setData({
      layer: !0,
      isShowSku: !0
    })
  },
  closed: function() {
    var a = this,
      t = this.data.detail;
    a.data.isShowAct && i.evDetail("^WX_mp^商品详情页^活动弹窗^关闭按钮", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), a.data.isShowSku && i.evDetail("^WX_mp^商品详情页^规格弹窗^关闭按钮", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), a.data.isShowCoupon && i.evDetail("^WX_mp^商品详情页^优惠券弹窗^关闭按钮", "^".concat(a.jsData.skuId, "^").concat(t.baseInfo.skuTitle, "^").concat(a.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), this.setData({
      layer: !1,
      isShowAfs: !1,
      isShowAct: !1,
      isShowSku: !1,
      isShowCoupon: !1,
      isShowAddDeskTips: !1
    }), i.evDetail("^WX_mp^商品详情页^促销弹窗^关闭按钮", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(a.jsData.channelCode, "^"), "点击"), a.setData({
      ShowSnapShot: !1
    })
  },
  godetail: function(a) {
    var t = a.currentTarget.dataset.item;
    i.navigateTo("/page/home/mallstore/product/detail?skuId=" + t.baseInfo.skuId), i.evDetail("^WX_mp^商品详情页^商品详情页推荐^商品坑位", "^".concat(t.baseInfo.skuId, "^").concat(t.baseInfo.title, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  goAcitvity: function(a) {
    var t = this,
      e = a.currentTarget.dataset.item;
    i.evDetail("^WX_mp^商品详情页^活动弹窗^活动坑位", "^".concat(t.jsData.skuId, "^").concat(t.data.detail.baseInfo.skuTitle, "^").concat(e.title, "^").concat(t.jsData.wxrefid, "^").concat(t.jsData.channelCode, "^"), "点击"), i.navigateTo(e.link)
  },
  checkAcivitylink: function(a) {
    var t = this,
      e = a.currentTarget.dataset.item;
    !e || 12 != e.tagPriceType || t.data.isFromWindow ? e && e.link ? i.navigateTo(e.link) : (e && e.priceLink ? i.navigateTo(e.priceLink) : i.jumpToUrl(t.data.detail.sales.openedPriceLink), i.evDetail("^WX_mp^商品详情页^价格条幅", "^".concat(t.jsData.skuId, "^").concat(t.data.detail.baseInfo.skuTitle, "^").concat(e && e.priceLink ? "未开通" : "已开通", "^").concat(t.jsData.wxrefid, "^").concat(t.jsData.channelCode, "^"), "点击")) : t.setData({
      isShowAddDeskTips: !0
    })
  },
  gohome: function(a) {
    2 == getCurrentPages().length ? wx.navigateBack({
      delta: 1
    }) : wx.switchTab({
      url: "/page/home/mall/mall"
    }), i.evDetail("^WX_mp^商品详情页^通用工具栏", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^首页^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  goback: function(a) {
    1 == getCurrentPages().length ? wx.switchTab({
      url: "/page/home/mall/mall"
    }) : wx.navigateBack({
      delta: 1
    })
  },
  getUserinfo: function() {
    var a = this;
    i.intGetUnifi({
      servicename: "userApi/mileages/remain",
      success: function(t) {
        t && 200 == t.code && a.setData({
          mileages: t.data
        })
      }
    })
  },
  onShareTimeline: function() {
    var a = this,
      t = "wxrefid=1937365783&skuId=" + a.jsData.skuId + "&searchKey=" + a.jsData.channelCode;
    return {
      title: a.data.detail.baseInfo.skuTitle + "--货比三家，最优惠的一款",
      query: t
    }
  },
  setIsFromDesktop: function() {
    var a = this;
    ("1023" == getApp().globalData.scene || getApp().globalData.iOSFromDesktop) && d.compareVersion(wx.getSystemInfoSync().SDKVersion, "2.17.3") >= 0 && (console.log("从桌面场景进入********************", getApp().globalData.scene), a.setData({
      isFromWindow: !0
    })), p((function(t, e, s, o) {
      var c = {
        unionId: t,
        openId: e,
        isFromWindow: a.data.isFromWindow
      };
      (0, n.encryptData)(c).then((function(a) {
        var t = a.data,
          e = a.version;
        c.version = e, c.encryptedData = t, i.intPostUnifi({
          servicename: "decorationApi/home/setIsFromDesktop",
          param: c,
          success: function(a) {}
        })
      })).catch((function(a) {
        console.log("+++++++++++++", a)
      }))
    }))
  },
  formatOperationGroupTime: function(a, t) {
    var e = this;
    a > 0 && (f && (clearInterval(f), f = null), i.formatCountDown(a, (function(t, n) {
      a = t, e.setData({
        operationTime: n
      }), t < 0 && (clearInterval(f), f = null)
    })), f = setInterval((function() {
      i.formatCountDown(a, (function(n, s) {
        a = n, e.setData({
          operationTime: s
        }), n < 0 && (t && e.getdedailInfo(), clearInterval(f), f = null)
      }))
    }), 1e3))
  },
  airfocse: function(a) {
    this.setData({
      isShowAirInputClose: !0
    })
  },
  airblur: function(a) {
    this.setData({
      isShowAirInputClose: !1
    }), this.airInput(a)
  },
  airInput: function(a) {
    var t = a.detail.value,
      e = this.data.detail.airCompanySkuInfo.maxPoint,
      n = this.data.detail.airCompanySkuInfo.minPoint;
    if ("" != t) {
      if (t > 0 && t < n) return i.showToast("最少兑换" + n + "积分"), void this.setData({
        airlineInput: n
      });
      if (t > 0 && t > e) return i.showToast("最多兑换" + e + "积分"), void this.setData({
        airlineInput: e
      });
      if (t >= 10) {
        var s = 10 * Math.floor(t / 10);
        s >= n && this.setData({
          airlineInput: s
        })
      } else this.setData({
        airlineInput: t
      });
      i.evDetail("^WX_mp^商品详情页^商品型号^积分自定义充值^积分输入框^", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
    } else this.setData({
      airlineInput: ""
    })
  },
  clearInput: function() {
    this.setData({
      airlineInput: ""
    })
  },
  chooseAirExchange: function(a) {
    var t = this,
      e = a.target.dataset;
    this.setData({
      airChooseIndex: e.index,
      airlineInput: e.item
    }), setTimeout((function() {
      t.setData({
        airChooseIndex: ""
      })
    }), 200), i.evDetail("^WX_mp^商品详情页^商品型号^积分自定义充值^积分固定数额^", "^".concat(this.jsData.skuId, "^").concat(this.data.detail.baseInfo.skuTitle, "^").concat(e.item, "^").concat(this.jsData.wxrefid, "^").concat(this.jsData.channelCode, "^"), "点击")
  },
  getFriendCricle: function() {
    var a = this,
      t = "";
    wx.getSystemInfo({
      success: function(a) {
        t = a.platform
      }
    }), c.requestData({
      url: "https://tcmobileapi.17usoft.com/mallgatewayapi/spuApi/spus/shareSkuInfo",
      method: "POST",
      data: {
        skuId: a.jsData.skuId
      },
      header: {
        "content-type": "application/json",
        "TC-MALL-PLATFORM-CODE": "WX_MP",
        "TC-MALL-DEPT-CODE": "iH3PGf9ZucSMMEYi4keylA==",
        "TC-MALL-CLIENT": "API_CLIENT",
        "TC-MALL-OS-TYPE": "ios" == t ? "IOS" : "Android"
      },
      success: function(t) {
        t.data && 200 == t.data.code && a.setData({
          FriendShare: t.data.data
        })
      }
    })
  },
  shareQrImage: function() {
    var a = this;
    c.requestData({
      url: "https://wx.17u.cn/apppub/AppQrCode/GetAppQrCodeImgUrl",
      method: "POST",
      data: {
        appIdMap: 2,
        width: 200,
        path: "/page/home/mallstore/product/detail?skuId=".concat(a.jsData.skuId),
        name: "商品详情页面",
        remark: "remark",
        refId: "123446",
        isEntryDataBase: "1"
      },
      success: function(t) {
        a.setData({
          QrCodeImage: t.data.Path
        })
      }
    })
  },
  shareOrSave: function() {
    wx.hideLoading(), wx.showShareImageMenu({
      path: this.jsData.snapShotUrl
    })
  },
  onShareAppMessage: function() {
    var a = this;
    return e(t().mark((function e() {
      var n;
      return t().wrap((function(t) {
        for (;;) switch (t.prev = t.next) {
          case 0:
            n = a, a.data.shareImgUrl, a.data.detail, i.evDetail("^WX_mp^商品详情页^分享按钮^", "^".concat(n.jsData.skuId, "^").concat(n.data.detail.baseInfo.skuTitle, "^").concat(n.jsData.wxrefid, "^").concat(n.jsData.channelCode, "^"), "点击"), wx.showLoading({
              title: "加载中..."
            }), n.shareOrSave();
          case 3:
          case "end":
            return t.stop()
        }
      }), e)
    })))()
  }
});