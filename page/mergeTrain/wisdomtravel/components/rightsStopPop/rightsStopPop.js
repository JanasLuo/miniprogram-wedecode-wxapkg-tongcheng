var t = require("../../common/js/bookOrder.js"),
  i = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {},
  data: {
    visible: !1,
    rights: null
  },
  methods: {
    init: function(t, i) {
      this.setData({
        visible: !0,
        rights: t
      }), this.cb = i, this.setPoint("hxwx-new-txy-qywltc-show")
    },
    doCancel: function() {
      this.setData({
        visible: !1
      }), this.cb && this.cb(0), this.setPoint("hxwx-new-txy-qywltc-fqyh-click")
    },
    doUse: function() {
      this.setData({
        visible: !1
      }), this.cb && this.cb(1, this.data.rights), this.setPoint("hxwx-new-txy-qywltc-ljsy-click")
    },
    setPoint: function(e) {
      var s = getCurrentPages(),
        n = this.data.rights;
      if (s && s.length > 0) {
        var o = s[s.length - 1],
          a = o.data,
          c = a.allAddValue,
          r = a.refId,
          l = a.planCode,
          h = a.planInfo,
          d = a.transferType,
          u = o.selectComponent("#submitOrder") || {},
          y = {
            channelType: (0, t.getIsEticketStatus)(c) ? "电子客票" : "12306电子票",
            trafficType: "TTT" == d ? "TTT" : h.trafficType || "",
            tdName: h.tdName,
            refId: r,
            planCode: l,
            fromCity: h.fromCity,
            toCity: h.toCity,
            Price: {
              Total: (u.data || {}).totalPrice || 0,
              coupondiscount: 0,
              milediscount: 0
            },
            discount: "mile" == n._type ? n.maxDiscountMiles : n.price,
            discountType: "mile" == n._type ? 2 : 1
          };
        i.pushEvent(e, y)
      }
    }
  }
});