var e = require("../../../../../@babel/runtime/helpers/regeneratorRuntime");
var r = require("../../utils/index"),
  t = require("../orderBookPop/computePriceDetail"),
  n = require("../../utils/enums"),
  u = (require("../../../../../util/regenerator-runtime.js"), require("../../../../mergeTraincommon/script/tUtil.js"));
(0, r.createComponent)({
  methods: {
    check: function(r) {
      var i = this,
        o = r.seatInfo,
        a = r.passengerData,
        s = r.priceDetail,
        c = r.setMenuReduce;
      return function(e) {
        return function() {
          var r = e.apply(this, arguments);
          return new Promise((function(e, t) {
            return function n(u, i) {
              try {
                var o = r[u](i),
                  a = o.value
              } catch (e) {
                return void t(e)
              }
              return o.done ? void e(a) : Promise.resolve(a).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var T, l, _, I;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              if (T = (0, t.getAdultUnitTicketPriceForDiscountCheck)({
                  seatInfo: o,
                  passengerData: a
                }), l = Number(s.discountTotal) || 0, l > 0 && l >= T) {
                e.next = 5;
                break
              }
              return e.abrupt("return", {
                removeAncillarySubsidy: !1
              });
            case 5:
              if (_ = c && c.show && Number(c.price) || 0, !((I = _ > 0) && l - _ >= T)) {
                e.next = 10;
                break
              }
              return u.showAlert(n.TICKET_DISCOUNT_SUBMIT_GUARD.ALERT_OVER_DEDUCT, n.TICKET_DISCOUNT_SUBMIT_GUARD.ALERT_BTN_KNOW), e.abrupt("return", null);
            case 10:
              if (!I) {
                e.next = 18;
                break
              }
              return u.pushEvent("B15ydtk-submit-youhuilanjie-show"), e.next = 14, new Promise((function(e) {
                var r = i.selectComponent("#reduceMaxModal"),
                  t = c && c.name ? c.name : "";
                r.show({
                  title: {
                    text: n.TICKET_DISCOUNT_SUBMIT_GUARD.MODAL_TITLE
                  },
                  showCross: !0,
                  content: "" + n.TICKET_DISCOUNT_SUBMIT_GUARD.MODAL_CONTENT_PREFIX + t + n.TICKET_DISCOUNT_SUBMIT_GUARD.MODAL_CONTENT_SUFFIX,
                  contentStyle: "font-size: 14px; color: #666666;",
                  bgCloseFn: function() {
                    e(!1)
                  },
                  button: [{
                    text: n.TICKET_DISCOUNT_SUBMIT_GUARD.MODAL_BTN_CONTINUE,
                    color: "#06C584",
                    fn: function() {
                      e(!0)
                    }
                  }]
                })
              }));
            case 14:
              if (e.sent) {
                e.next = 17;
                break
              }
              return e.abrupt("return", null);
            case 17:
              return e.abrupt("return", {
                removeAncillarySubsidy: !0
              });
            case 18:
              return e.abrupt("return", {
                removeAncillarySubsidy: !1
              });
            case 19:
            case "end":
              return e.stop()
          }
        }), r, i)
      })))()
    }
  }
});