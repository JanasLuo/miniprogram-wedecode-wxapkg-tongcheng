var e = require("../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t, n = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var o in n) Object.prototype.hasOwnProperty.call(n, o) && (e[o] = n[o])
    }
    return e
  },
  o = function(e, t) {
    if (Array.isArray(e)) return e;
    if (Symbol.iterator in Object(e)) return function(e, t) {
      var n = [],
        o = !0,
        r = !1,
        a = void 0;
      try {
        for (var i, u = e[Symbol.iterator](); !(o = (i = u.next()).done) && (n.push(i.value), !t || n.length !== t); o = !0);
      } catch (e) {
        r = !0, a = e
      } finally {
        try {
          !o && u.return && u.return()
        } finally {
          if (r) throw a
        }
      }
      return n
    }(e, t);
    throw new TypeError("Invalid attempt to destructure non-iterable instance")
  },
  r = (require("../../../../../track/eventTrack"), require("../../../../../utils/config")),
  a = require("../../../../../utils/daytripService"),
  i = (t = a) && t.__esModule ? t : {
    default: t
  };
Component({
  properties: {
    productCode: {
      type: String,
      value: ""
    },
    productName: {
      type: String,
      value: ""
    },
    packageCode: {
      type: String,
      value: ""
    },
    unionId: {
      type: String,
      value: ""
    },
    showSupplierInfo: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    travelJourney: null,
    refundModifyRules: null,
    otherInstructionsData: null,
    safeNoticeInfo: null,
    bookInfoPlayPopLoading: !0,
    costTabSelectIndex: 0,
    showDetailContentPop: !1,
    scrollViewId: "",
    tabs: {
      costInfo: !1,
      refundRules: !1,
      useMethods: !1,
      orderInfo: !1,
      precautions: !1,
      merchantInfo: !1
    },
    actionIds: {
      costInfo: {
        exposureId: "101016",
        clickId: "101017"
      },
      refundRules: {
        exposureId: "101018",
        clickId: "101019"
      },
      useMethods: {
        exposureId: "101020",
        clickId: "101021"
      },
      orderInfo: {
        exposureId: "101022",
        clickId: "101023"
      },
      precautions: {
        exposureId: "101024",
        clickId: "101025"
      },
      merchantInfo: {
        exposureId: "101026",
        clickId: "101027"
      }
    }
  },
  lifetimes: {
    attached: function() {
      this.getBookInfoPlayInfo()
    }
  },
  methods: {
    getBookInfoPlayInfo: function() {
      var t = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, n) {
            return function o(r, a) {
              try {
                var i = t[r](a),
                  u = i.value
              } catch (e) {
                return void n(e)
              }
              return i.done ? void e(u) : Promise.resolve(u).then((function(e) {
                o("next", e)
              }), (function(e) {
                o("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var a, u, s, c, d, l, f, p, h, I, y, v, g, m, b, P, w;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return a = t.data, u = a.productCode, s = a.packageCode, c = a.showSupplierInfo, d = a.unionId, l = {
                productCode: u,
                unionId: d
              }, e.next = 4, Promise.all([t.getPromiseMethods(i.default.getDaytripTravelJourney.bind(i.default), n({}, l, {
                packageCode: s
              })), t.getPromiseMethods(i.default.getDaytripRefundModifyRules.bind(i.default), l), t.getPromiseMethods(i.default.getDaytripOtherInstructions.bind(i.default), l)]);
            case 4:
              if (f = e.sent, p = o(f, 3), h = p[0], I = p[1], y = p[2], v = [], g = null, y && y.length) {
                e.next = 13;
                break
              }
              return e.abrupt("return");
            case 13:
              (m = y.find((function(e) {
                return 1 === e.type
              }))) && v.push(n({}, m, {
                title: "预订说明",
                id: "orderInfo"
              })), (b = y.find((function(e) {
                return 2 === e.type
              }))) && v.push(n({}, b, {
                title: "注意事项",
                id: "precautions"
              })), c && ((P = y.find((function(e) {
                return 3 === e.type
              }))) && v.push(n({}, P, {
                title: "商家信息",
                id: "merchantInfo"
              }))), (w = y.find((function(e) {
                return 4 === e.type
              }))) && (g = w), t.setData({
                travelJourney: h,
                refundModifyRules: I,
                otherInstructionsData: v,
                safeNoticeInfo: g,
                bookInfoPlayPopLoading: !1
              });
            case 21:
            case "end":
              return e.stop()
          }
        }), r, t)
      })))()
    },
    getPromiseMethods: function(e, t) {
      return new Promise((function(n) {
        e({
          params: t
        }, (function(e) {
          n(e.isSuccess && 200 === e.stateCode && e.data ? e.data : null)
        }))
      }))
    },
    handleToggleTab: function(e) {
      var t = this,
        o = e.detail,
        r = o.id,
        a = o.includeTab,
        i = n({}, this.data.tabs, function(e, t, n) {
          return t in e ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0
          }) : e[t] = n, e
        }({}, r, a));
      Object.keys(i).forEach((function(e) {
        e !== r && (i[e] = !1)
      })), this.setData({
        tabs: i
      }, (function() {
        setTimeout((function() {
          t.setData({
            scrollViewId: a ? r : ""
          })
        }), 350)
      }))
    },
    closeBookInfoPlayPop: function() {
      this.triggerEvent("closeBookInfoPlayPop")
    },
    selectCostIndex: function(e) {
      var t = e.currentTarget.dataset.index;
      this.setData({
        costTabSelectIndex: t,
        scrollViewId: "costInfo"
      })
    },
    goPdfUrl: function(e) {
      var t = e.currentTarget.dataset,
        n = t.url,
        o = t.type,
        a = t.title,
        i = t.ispdf;
      if (1 == o) {
        var u = r.wchat17u + "/localactivity/",
          s = u + "dayTrip/pdfH5?pdfUrl=" + encodeURIComponent("https://file.40017.cn/js40017cnproduct/cn/s/2023/daytrip/order/book_safe.pdf") + "&name=" + encodeURIComponent("同程旅行告知游客注意事项") + "&hideShare=1";
        i && (s = u + "dayTrip/pdfH5?pdfUrl=" + encodeURIComponent(n) + "&name=" + encodeURIComponent(a) + "&hideShare=1"), wx.navigateTo({
          url: "/page/home/webview/webview?src=" + encodeURIComponent(s) + "&isRdUserId=1"
        })
      } else 2 == o && this.setData({
        showDetailContentPop: !0
      })
    },
    closePlayDetailContentPop: function() {
      this.setData({
        showDetailContentPop: !1
      })
    }
  }
});