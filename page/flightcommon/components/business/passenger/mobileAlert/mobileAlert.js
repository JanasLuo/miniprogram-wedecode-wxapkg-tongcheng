function e(e) {
  if (Array.isArray(e)) {
    for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
    return i
  }
  return Array.from(e)
}
var t, i = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var a in i) Object.prototype.hasOwnProperty.call(i, a) && (e[a] = i[a])
    }
    return e
  },
  a = require("../../../../util/request"),
  n = require("../../../../util/iComponent"),
  r = (t = n) && t.__esModule ? t : {
    default: t
  },
  o = require("../scripts/utils.js"),
  s = require("../../script/api.js");
(0, r.default)({
  properties: {
    show: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        if (e) {
          var t = this.data.passList;
          if (t && t.length) {
            this.setData({
              list: t
            });
            var i = t.map((function(e) {
              return e.linkerName
            }));
            o.wuKongEvent(this.data.wkInfo, {
              actionName: "补充手机号弹窗曝光",
              actionCode: "3_37_6",
              extra: "中文姓名:[" + i.join("、") + "]"
            })
          }
        }
      }
    },
    wkInfo: {
      type: Object,
      value: {}
    },
    zIndex: {
      type: Number,
      value: 1e3
    },
    mobileLimit: {
      type: Object,
      value: null
    },
    passList: {
      type: Array,
      value: []
    },
    scope: {
      type: Number,
      value: 0
    }
  },
  data: {
    swiperIndex: 0,
    list: [],
    isMobileFocus: !1
  },
  methods: {
    handleInput: function(t) {
      var i = t.currentTarget.dataset.index,
        a = t.detail.value,
        n = [].concat(e(this.data.list));
      n && n.length && n[i] && (n[i].mobile = a, this.setData({
        list: n
      }))
    },
    hadleClear: function(t) {
      var i = t.currentTarget.dataset.index,
        a = [].concat(e(this.data.list));
      a && a.length && a[i] && (a[i].mobile = "", this.setData({
        list: a
      }))
    },
    handleFocus: function() {
      this.setData({
        isMobileFocus: !0
      })
    },
    handleBlur: function(t) {
      var i = this,
        a = t.currentTarget.dataset.index,
        n = t.detail.value,
        r = [].concat(e(this.data.list));
      r && r.length && r[a] && (r[a].mobile = n, setTimeout((function() {
        i.setData({
          isMobileFocus: !1
        })
      }), 10), this.checkMobileAndToast(n))
    },
    close: function() {
      [].concat(e(this.data.list)).forEach((function(e) {
        o.isChineseMainlandMobile(e.mobile) || (e.mobile = "")
      })), this.triggerEvent("close"), this.setData({
        list: [],
        swiperIndex: 0
      })
    },
    handleConfirm: function(t) {
      var i = this,
        a = setTimeout((function() {
          var n = t.currentTarget.dataset.index,
            r = [].concat(e(i.data.list));
          if (r && r.length && r[n]) {
            var s = r[n];
            i.checkMobileAndToast(s.mobile) && (n === r.length - 1 ? (i.triggerEvent("triggerData", r), i.close(), i.setData({
              swiperIndex: 0
            })) : i.setData({
              swiperIndex: n + 1
            }), i.updatePassByApi(s), o.wuKongEvent(i.data.wkInfo, {
              actionName: "补充手机号弹窗保存",
              actionCode: "3_37_7",
              extra: "中文姓名:[" + s.linkerName + "]^手机号:[" + s.mobile + "]"
            }), clearTimeout(a))
          }
        }), 50)
    },
    updatePassByApi: function(e) {
      var t = wx.tcUtil.getUser().openId || "",
        i = wx.tcUtil.getUser().unionId || "",
        n = wx.tcUtil.getUser().memberId || 0,
        r = wx.tcfw.getStorageSync("_flight_passenger_book2Source") || {},
        o = this.collectParams({
          traceId: r.traceId,
          memberId: n,
          unionId: i,
          openId: t,
          scope: r.scope,
          p: e
        });
      (0, a.request)({
        url: s.updateContact,
        data: o,
        method: "POST"
      })
    },
    collectParams: function(e) {
      var t = e.traceId,
        a = e.memberId,
        n = void 0 === a ? 0 : a,
        r = e.unionId,
        o = e.openId,
        s = e.scope,
        l = e.p,
        c = l.listNos && l.listNos.map((function(e) {
          return {
            certNo: e.certNo,
            certType: e.certType,
            certActiveTime: e.certActiveTime || null
          }
        })) || [],
        u = {
          traceId: t,
          memberId: n,
          unionId: r,
          openId: o,
          products: 0 == s ? "1" : "12",
          platformId: 2,
          channel: 852,
          mobile: l.mobile,
          sex: l.sex,
          birthday: l.birthday,
          listNos: c,
          linkerType: l.age < 2 ? 2 : l.age < 12 ? 1 : 0,
          setPersonal: 0,
          id: l.id,
          upDel: 0,
          englishXin: l.englishXin || "",
          englishMing: l.englishMing || "",
          linkerName: 0 == s ? l.linkerName || l.name || "" : l.linkerName || ""
        },
        d = l.national || {},
        h = d.name,
        p = d.code;
      return h && p && (u = i({}, u, {
        nationality: h,
        nationalCode: p
      })), u
    },
    swiperChange: function(e) {
      this.setData({
        swiperIndex: e.detail.current
      })
    },
    checkMobileAndToast: function() {
      var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return e ? !!o.isChineseMainlandMobile(e) || (wx.showToast({
        title: "请输入正确的手机号码",
        icon: "none"
      }), !1) : (wx.showToast({
        title: "请输入手机号码",
        icon: "none"
      }), !1)
    }
  }
});