Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.vmV5 = exports.vmV3 = exports.vmV2 = exports.vm = void 0;
require("../../../home/index/util/index");
var e = require("../../../../util/common"),
  t = "xcx_membercenter_index_20221028",
  c = {
    storageKey: t,
    storage: wx.tcfw.getStorageSync(t) || {},
    evVal: "",
    evValPop: "",
    wxrefid: "",
    testValue: "",
    setStorage: function(e) {
      for (var t in e) c.storage[t] = e[t];
      wx.tcfw.setStorageSync(c.storageKey, c.storage)
    },
    ev: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^Page1等级会员中心首页^".concat(t, "^"), "".concat(this.evVal).concat(c ? c + "^" : "").concat(this.wxrefid, "^"), "等级会员中心", a || "点击")
    },
    pageName: function(t) {
      (0, e.page)(t ? "/page/home/mallassist/mallhome/eliteIndex" : "/page/activetemplate/membercenter/home/index", "2000")
    },
    evD: function(t, c, a) {
      var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(this.evVal).concat(c ? c + "^" : "").concat(this.wxrefid, "^"), "".concat(a), n || "点击")
    },
    evPop: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(this.evValPop).concat(c ? c + "^" : "").concat(this.wxrefid, "^"), "等级会员中心", a || "点击")
    },
    evlevel: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(c ? c + "^" : "").concat(this.wxrefid, "^"), "里程等级分", a || "点击"), (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^Page1等级会员中心首页^".concat(t), "".concat(this.evVal).concat(c ? ("^" === c[0] ? c.slice(1) : c) + "^" : "").concat(this.wxrefid, "^"), "等级会员中心", a || "点击")
    },
    evEliteTask: function(t, c, a) {
      var n = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(this.evVal).concat(c ? c + "^" : "").concat(this.wxrefid, "^"), a, n || "点击")
    },
    evlevelGift: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击";
      (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(c ? c + "^" : "").concat(this.wxrefid, "^"), "礼品卡等级分", a || "点击"), (0, e.ev)("page/activetemplate/membercenter/home/index", 2e3, "^平台：微信_小程序^Page1等级会员中心首页^".concat(t), "".concat(this.evVal).concat(c ? ("^" === c[0] ? c.slice(1) : c) + "^" : "").concat(this.wxrefid, "^"), "等级会员中心", a || "点击")
    }
  },
  a = {
    apiUrl: "https://wx.17u.cn",
    refid: "",
    prefix: "",
    isClickSign: !1,
    evEPV2: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击",
        n = getCurrentPages(),
        o = "page/activetemplate/membercenter/components/equityPoolV2";
      n.length && (o = n[n.length - 1].route || o), (0, e.ev)(o, 2e3, "".concat(t), "^".concat(a || "点击", "^").concat(this.prefix ? this.prefix + "^" : "").concat(c ? c + "^" : "", "refid[").concat(this.refid, "]^"), "首页半浮层", a || "点击")
    }
  },
  n = {
    wxrefid: "",
    suffix: "",
    evFreq: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击",
        n = getCurrentPages(),
        o = "page/activetemplate/membercenter/components/equityPool";
      n.length && (o = n[n.length - 1].route || o), (0, e.ev)(o, 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(c ? "^" + c : "").concat(this.suffix).concat(this.wxrefid, "^"), "会员提频页", a || "点击")
    }
  },
  o = {
    wxrefid: "",
    suffix: "",
    evPopup: function(t, c) {
      var a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "点击",
        n = getCurrentPages(),
        o = "page/activetemplate/membercenter/components/popMember/popmember";
      n.length && (o = n[n.length - 1].route || o), (0, e.ev)(o, 2e3, "^平台：微信_小程序^".concat(t, "^"), "".concat(this.suffix).concat(c + "^").concat(this.wxrefid, "^"), "等级会员中心", a || "点击")
    }
  };
exports.vmV5 = o, exports.vmV3 = n, exports.vmV2 = a, exports.vm = c;