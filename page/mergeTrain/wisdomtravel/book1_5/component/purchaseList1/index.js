var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  if (Array.isArray(e)) {
    for (var t = 0, r = Array(e.length); t < e.length; t++) r[t] = e[t];
    return r
  }
  return Array.from(e)
}

function r(e) {
  return function() {
    var t = e.apply(this, arguments);
    return new Promise((function(e, r) {
      return function n(a, o) {
        try {
          var s = t[a](o),
            i = s.value
        } catch (e) {
          return void r(e)
        }
        return s.done ? void e(i) : Promise.resolve(i).then((function(e) {
          n("next", e)
        }), (function(e) {
          n("throw", e)
        }))
      }("next")
    }))
  }
}
var n, a, o = require("../../../common/js/api/common"),
  s = require("../../../../../mergeTraincommon/script/tUtil.js"),
  i = (n = s) && n.__esModule ? n : {
    default: n
  },
  u = require("../../../common/js/date"),
  c = require("../../../../../mergeTraincommon/new/store/store"),
  h = (require("../../../../../../util/regenerator-runtime.js"), require("../../../common/js/util")),
  l = h.uuid,
  p = h.checkIsSuccess;
Component({
  properties: {
    packageList: {
      type: Array,
      value: [],
      observer: function(e) {
        e && e.length && this.setData({
          list: e
        })
      }
    },
    seatInfo: {
      type: Object,
      value: {}
    }
  },
  data: {
    list: [],
    isNewInsStyle: !0
  },
  methods: {
    xgBookFun: function(e) {
      var t = e.currentTarget.dataset.item,
        r = this.data.seatInfo;
      r.channelShelf = [], "normal" !== t.type && (r.channelShelf = [t]), i.default.pushEvent("book1.5_空空页面", {
        type: "normal" !== t.type,
        traceid: c.trainStore.getStore("tTraceId"),
        shelves: t.shelfCode || "",
        sku: t.skuCode || "",
        price: t.salePrice || "",
        productType: r.productType || ""
      }, "选购服务点击订", "xcx_1"), this.triggerEvent("bookFF", r, {
        bubbles: !0,
        composed: !0
      })
    },
    checkDetail: (a = r(e().mark((function r(n) {
      var a, o, s, i;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            if (a = n.currentTarget.dataset.item, (o = this.data.seatInfo).channelShelf = [], s = [], "normal" != a.type) {
              e.next = 7;
              break
            }
            return this.xgBookFun(n), e.abrupt("return");
          case 7:
            if ("9049" != a.categoryType) {
              e.next = 14;
              break
            }
            return e.next = 10, this.shelfDetail(a);
          case 10:
            (i = e.sent).length ? s.push.apply(s, t(i)) : s.push(a), e.next = 15;
            break;
          case 14:
            s.push(a);
          case 15:
            o.channelShelf = [a], this.triggerEvent("checkDetail", {
              product: a,
              seatInfo: this.data.seatInfo,
              shelfDetailList: s
            }, {
              bubbles: !0,
              composed: !0
            });
          case 17:
          case "end":
            return e.stop()
        }
      }), r, this)
    }))), function(e) {
      return a.apply(this, arguments)
    }),
    shelfDetail: function(t) {
      var n = this;
      return r(e().mark((function r() {
        var a, s, i, c, h, f, d, m;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data, s = {
                header: {
                  serviceMethod: "BindingDetailSearch",
                  traceId: l(),
                  requestTime: (0, u.formatDate)(new Date, "YYYY-MM-DD hh:mm:ss")
                },
                body: {
                  datas: a,
                  insRichText: !0
                }
              }, e.next = 4, (0, o.getShelfDetailInfo)(s);
            case 4:
              if (i = e.sent, c = [], h = {}, p(i) && ((f = (i.data.body || {}).productList) && f.length))
                for (d = 0; d < f.length; d++) m = f[d], h[m.categoryType] || !m.productDetail || "9008" != m.categoryType && "9011" != m.categoryType || (c.push(JSON.parse(m.productDetail)), h[m.categoryType] = !0);
              return e.abrupt("return", c);
            case 9:
            case "end":
              return e.stop()
          }
        }), r, n)
      })))()
    }
  }
});