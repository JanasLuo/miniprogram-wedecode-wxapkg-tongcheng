var e = require("../../../../../@babel/runtime/helpers/typeof"),
  o = "function" == typeof Symbol && "symbol" == e(Symbol.iterator) ? function(o) {
    return e(o)
  } : function(o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : e(o)
  },
  t = require("./../../../../mergeTraincommon/new/model/passenger/index"),
  i = (require("../../../../mergeTraincommon/script/tUtil.js"), require("../../../../mergeTraincommon/script/user.js"), getApp());
Component({
  properties: {
    loveCare: Boolean,
    isDemo: Boolean,
    kpBg: {
      type: Boolean,
      value: !1
    },
    loginCarUI: {
      type: Boolean,
      value: !1
    },
    isShowInvitaion: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    kp: null
  },
  methods: {
    init: function(e, o, n, r) {
      if (!t.paerUtil.getCheckedPassByLoginWithWXFriends().some((function(e) {
          return "3" == e.pType && "3" == e.buyType
        })) && i.globalData.LoginShelfProduct) {
        var a = i.globalData.LoginShelfProduct,
          s = {};
        s.SalePrice = a.salePrice, s.TagText = a.productName, s.ExplainOne = a.extendInfo.configTextList.selectPointSummary, s.showTag = a.extendInfo.productServiceTags || [], s.BtnText = "去购票", s.isDemo = a.isDemo, s.isDemo2 = a.isDemo2, s._DownBtn = "+" + a.salePrice + "/张", s.shelfCode = a.shelfCode, s.skuCode = a.skuCode, s.spuCode = a.spuCode, s.categoryType = a.categoryType, s._uuid = a._uuid || "", this.setData({
          kp: s
        }), this.triggerEvent("setKp", s)
      }
    },
    buyKp: function(e) {
      e && "object" != (void 0 === e ? "undefined" : o(e)) && this.data.kp && (this.data.kp._from = e), this.page ? this.page.buyKp() : this.triggerEvent("buyKp", this.data.kp)
    }
  }
});