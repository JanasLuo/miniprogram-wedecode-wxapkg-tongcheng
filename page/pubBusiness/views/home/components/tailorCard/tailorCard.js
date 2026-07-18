var t = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e, i = require("../../../../behaviors/useCreateOrder"),
  a = (e = i) && e.__esModule ? e : {
    default: e
  },
  n = require("../../../../config"),
  o = require("../../../../util/tool"),
  r = require("../../../../util/wrapConfig"),
  u = require("../util");
Component((0, r.wrapComponentConfig)({
  behaviors: [a.default],
  properties: {
    locationCity: {
      type: Object,
      value: {}
    },
    locationType: {
      type: Number,
      value: 1
    },
    destCity: {
      type: Object,
      value: {
        cityName: "",
        cityId: "",
        idpath: "",
        belong: 0
      }
    },
    privateStrategy: {
      type: Object,
      value: {}
    },
    config: {
      type: Object,
      value: {},
      observer: function(t) {
        this.setData({
          btnTip: t.tabTip || {}
        })
      }
    }
  },
  data: {
    isFoucus: !1,
    isLowValueDest: !1
  },
  observers: {
    "destCity.cityName": function(t) {
      this.queryLowValueDest()
    }
  },
  lifetimes: {},
  methods: {
    onGotoDep: function() {
      var t = this.data.locationCity || {},
        e = t.cname,
        i = t.cid;
      (0, u.track)({
        label: "瓷片区定制出发地",
        value: {
          locationcity: e
        }
      }), wx.navigateTo({
        url: "/page/pubBusiness/views/dep/dep?page=mhome&formCity=" + encodeURIComponent(e) + "&fromCityId=" + i
      })
    },
    queryLowValueDest: function() {
      var e = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, i) {
            return function a(n, o) {
              try {
                var r = e[n](o),
                  u = r.value
              } catch (t) {
                return void i(t)
              }
              return r.done ? void t(u) : Promise.resolve(u).then((function(t) {
                a("next", t)
              }), (function(t) {
                a("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function i() {
        var a, r;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if ((a = e.data.destCity).cityName) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return t.next = 5, (0, o.djRequest)({
                method: "POST",
                url: n.baseURL + "/vacation/webapp/tailor/isLowValueDest",
                data: {
                  cityName: a.cityName
                }
              });
            case 5:
              r = t.sent, e.setData({
                isLowValueDest: r.tailor
              });
            case 7:
            case "end":
              return t.stop()
          }
        }), i, e)
      })))()
    },
    onDestPop: function() {
      var t = this.data.destCity;
      (0, u.track)({
        label: "瓷片区定制目的地",
        value: {
          destinationcity: t.cityName
        }
      }), this.triggerEvent("openDestPop")
    },
    onClickIpt: function() {
      this.data.isFoucus || this.data.phoneNumber || this.setData({
        isFoucus: !0
      })
    },
    onInput: function(t) {
      var e = "phone" === t.target.dataset.type ? "phoneNumber" : "smsCode";
      this.setData(function(t, e, i) {
        return e in t ? Object.defineProperty(t, e, {
          value: i,
          enumerable: !0,
          configurable: !0,
          writable: !0
        }) : t[e] = i, t
      }({}, e, t.detail.value))
    },
    onFocus: function(t) {
      var e = this.data.phoneNumber;
      (0, u.track)({
        label: "瓷片区手机号",
        value: {
          phonenumber: e
        }
      }), this.setData({
        isFoucus: !0
      })
    },
    onBlur: function(t) {
      this.setData({
        isFoucus: !1
      })
    },
    onDelPhone: function() {
      this.setData({
        phoneNumber: ""
      })
    },
    onEditPhone: function() {
      this.setData({
        isFoucus: !0
      })
    },
    onSubmit: function() {
      var t = this.data,
        e = t.locationCity,
        i = t.destCity,
        a = t.phoneNumber,
        n = t.smsCode;
      t.submitLoading || (this.submitOrder({
        srcCity: {
          cityId: e.cid,
          cityName: e.cname
        },
        destCity: i,
        refid: "2000687566",
        fromPageId: 100
      }, (function(t) {
        var o = "submit" === (t || {}).code ? 1 : 0;
        (0, u.track)({
          label: "瓷片区提单按钮",
          value: {
            submitim: o,
            locationcity: e.cname,
            destinationcity: i.cityName,
            phonenumber: a,
            captcha: n
          }
        })
      })), this.triggerEvent("submit", {
        tabType: this.data.config.tabType
      }))
    },
    onDelDest: function() {
      this.setData({
        destCity: {
          cityName: "",
          cityId: "",
          idpath: "",
          belong: 0
        }
      })
    },
    onClickService: function(t) {
      var e = t.currentTarget.dataset.item;
      (0, u.track)({
        label: "瓷片区定制icon",
        value: {
          iconname: e.brief
        }
      });
      var i = e.jumpUrl;
      i && (0, o.openUrl)(i)
    }
  }
}));