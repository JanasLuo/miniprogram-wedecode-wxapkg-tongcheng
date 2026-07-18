require("../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, s) {
      return function r(n, o) {
        try {
          var i = t[n](o),
            a = i.value
        } catch (e) {
          return void s(e)
        }
        return i.done ? void e(a) : Promise.resolve(a).then((function(e) {
          r("next", e)
        }), (function(e) {
          r("throw", e)
        }))
      }("next")
    }))
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var s, r = require("../config"),
  n = require("../util/storage.js"),
  o = require("../util/tool"),
  i = require("../util/validator.js");
exports.default = Behavior({
  data: {
    submitLoading: !1,
    phoneNumber: "",
    showComplete: !1,
    customRepeatToast: !1,
    needSms: !1,
    smsCode: "",
    smsTimeout: 0,
    orderNo: ""
  },
  smsTimer: null,
  successTimer: null,
  methods: {
    submitOrder: wx.tcUtil.debounce((s = t(e().mark((function t(s, a) {
      var u, c, d, m, h, l, p, b, f, v, w, x, T, y, k, C, g, N, I, S, q, D, P, R, O, j, L, U, _, M, E, H, W, A, B, J, K, z, F = this;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (u = this.data, c = u.submitLoading, d = u.phoneNumber, m = u.needSms, h = u.smsCode, l = u.customRepeatToast, !c) {
              e.next = 3;
              break
            }
            return e.abrupt("return");
          case 3:
            if (p = s.refid, b = s.fromPageId, f = s.srcCity, v = void 0 === f ? {} : f, w = s.destCity, x = void 0 === w ? {} : w, T = s.businessType, y = void 0 === T ? 0 : T, k = s.contactWay, C = void 0 === k ? 0 : k, g = s.validate, N = void 0 === g ? {
                phone: !0,
                src: !0,
                dest: !0
              } : g, I = s.checkPhone, S = void 0 === I || I, q = a && "function" == typeof a, !N.src) {
              e.next = 11;
              break
            }
            if (v.cityId && v.cityName) {
              e.next = 11;
              break
            }
            return wx.showToast({
              title: "请选择出发城市",
              icon: "none"
            }), q && a({
              code: "no-srcCity"
            }), e.abrupt("return");
          case 11:
            if (!N.dest) {
              e.next = 16;
              break
            }
            if (x.cityId && x.cityName) {
              e.next = 16;
              break
            }
            return wx.showToast({
              title: "请选择目的地",
              icon: "none"
            }), q && a({
              code: "no-destCity"
            }), e.abrupt("return");
          case 16:
            if (!N.phone) {
              e.next = 25;
              break
            }
            if (d) {
              e.next = 21;
              break
            }
            return wx.showToast({
              title: "请输入手机号",
              icon: "none"
            }), q && a({
              code: "no-phoneNumber"
            }), e.abrupt("return");
          case 21:
            if (i.validator.mobile(d)) {
              e.next = 25;
              break
            }
            return wx.showToast({
              title: "请输入正确的手机号",
              icon: "none"
            }), q && a({
              code: "error-phoneNumber"
            }), e.abrupt("return");
          case 25:
            return this.setData({
              submitLoading: !0,
              showComplete: !0
            }), D = (0, n.getStorageSync)("journey_trackids") || {}, P = D.outid, R = void 0 === P ? "" : P, O = D.prmid, j = void 0 === O ? "" : O, L = D.qdid, U = void 0 === L ? "" : L, _ = D.modid, M = void 0 === _ ? "" : _, E = {
              src: v.cityName,
              srcId: v.cityId,
              destId: x.cityId,
              destName: x.cityName,
              destIdpath: x.idpath,
              phone: d,
              businessType: y,
              refId: p,
              marketRefId: JSON.stringify({
                outid: R,
                prmid: j,
                qdid: U,
                modid: M
              }),
              fromPage: b,
              checkPhone: S,
              smsCode: m ? h : ""
            }, C && (E.contactWay = C), e.next = 31, (0, o.djRequest)({
              method: "POST",
              url: r.baseURL + "/vacation/webapp/tailor/createOrder",
              data: E
            });
          case 31:
            if (H = e.sent, this.setData({
                submitLoading: !1
              }), A = (W = H || {}).Code, B = void 0 === A ? "" : A, J = W.Message, K = W.IsSuccess, ![4444, 4445].includes(B)) {
              e.next = 39;
              break
            }
            return this.setData({
              needSms: !0,
              smsCode: "",
              showComplete: !1
            }), 4445 == B && wx.showToast({
              title: J,
              icon: "none"
            }), q && a({
              code: "submit",
              status: "need-sms"
            }), e.abrupt("return");
          case 39:
            if (this.setData({
                needSms: !1
              }), !K) {
              e.next = 45;
              break
            }
            q && a({
              code: "submit",
              status: "success"
            }), 6001 == B || 6002 == B || 6003 == B ? (this.setData({
              showComplete: !1
            }), (0, o.openUrl)(J)) : (this.setData({
              orderNo: J
            }), this.successTimer = setTimeout((function() {
              F.setData({
                showSuccess: !0
              }), clearTimeout(F.successTimer)
            }), 1500)), e.next = 52;
            break;
          case 45:
            if (q && a({
                code: "submit",
                status: "fail"
              }), this.setData({
                showComplete: !1
              }), z = "", z = 4e3 == B ? "您已提交了同样目的地的定制需求单，我们正在处理了哦，请勿重复提交~" : 4001 == B ? J : "出了点问题，稍后请重试", !l || ![4e3, 4001].includes(B)) {
              e.next = 51;
              break
            }
            return e.abrupt("return");
          case 51:
            wx.showToast({
              title: z,
              icon: "none"
            });
          case 52:
          case "end":
            return e.stop()
        }
      }), t, this)
    }))), function(e, t) {
      return s.apply(this, arguments)
    }), 300),
    sendSms: function() {
      var s = this;
      return t(e().mark((function t() {
        var n, a, u, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (n = s.data, a = n.phoneNumber, u = n.smsTimeout, a) {
                e.next = 4;
                break
              }
              return wx.showToast({
                title: "请输入手机号",
                icon: "none"
              }), e.abrupt("return");
            case 4:
              if (i.validator.mobile(a)) {
                e.next = 7;
                break
              }
              return wx.showToast({
                title: "请输入正确的手机号",
                icon: "none"
              }), e.abrupt("return");
            case 7:
              if (!(u > 0)) {
                e.next = 9;
                break
              }
              return e.abrupt("return");
            case 9:
              return e.next = 11, (0, o.djRequest)({
                method: "POST",
                url: r.baseURL + "/vacation/webapp/common/sendSmsCode",
                data: {
                  phone: a,
                  tpl: "CHECK_PHONE"
                }
              });
            case 11:
              "200" == (c = e.sent).Code ? (wx.showToast({
                title: "验证码已发送，请注意查收",
                icon: "none"
              }), s.setData({
                smsTimeout: 60
              }, (function() {
                s.smsTimer = setInterval((function() {
                  var e = s.data.smsTimeout;
                  0 >= e ? (clearInterval(s.smsTimer), s.smsTimer = null) : s.setData({
                    smsTimeout: e - 1
                  })
                }), 1e3)
              }))) : wx.showToast({
                title: c.Msg || "验证码发送失败，请稍后重试",
                icon: "none"
              });
            case 13:
            case "end":
              return e.stop()
          }
        }), t, s)
      })))()
    }
  }
});