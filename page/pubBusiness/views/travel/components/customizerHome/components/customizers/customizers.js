var t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  a = require("../../../../../../config"),
  r = require("../../../../../../util/tool"),
  n = require("../../../../../../util/track"),
  i = require("../../../../../../util/wrapConfig");
Component((0, i.wrapComponentConfig)({
  properties: {
    activeTab: {
      type: Number,
      value: 0
    },
    dest: {
      type: Object,
      value: {},
      observer: function(t) {
        this.getData()
      }
    },
    currentTabName: {
      type: String,
      value: ""
    }
  },
  data: {
    customizerList: [],
    vertical: !1,
    autoplay: !1,
    duration: 500,
    currentIdx: 1,
    loading: !0,
    isHarmony: !1
  },
  lifetimes: {
    attached: function() {
      var t = wx.tcUtil.getSystemInfoSync() || {};
      this.setData({
        isHarmony: "ohos" == t.platform
      })
    },
    ready: function() {},
    detached: function() {}
  },
  methods: {
    getData: function() {
      var i = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function r(n, i) {
              try {
                var o = e[n](i),
                  c = o.value
              } catch (t) {
                return void a(t)
              }
              return o.done ? void t(c) : Promise.resolve(c).then((function(t) {
                r("next", t)
              }), (function(t) {
                r("throw", t)
              }))
            }("next")
          }))
        }
      }(t().mark((function o() {
        var c, u, s, d, l;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (c = {}, u = i.data, s = u.activeTab, d = u.dest, (c = s ? {
                  labelIdType: s,
                  labelId: d.id,
                  pageSize: "15"
                } : {
                  destName: d.name,
                  pageSize: "15"
                }).destName || c.labelId) {
                t.next = 5;
                break
              }
              return t.abrupt("return");
            case 5:
              return i.setData({
                loading: !0
              }), t.next = 8, (0, r.djRequest)({
                method: "POST",
                url: a.baseURL + "/vacation/webapp/tailor/getCustomizerList",
                data: c
              });
            case 8:
              l = (l = t.sent).map((function(t) {
                return e({}, t, {
                  HeadPortraitUrl: (0, r.imgUriFmt)({
                    url: t.HeadPortraitUrl,
                    width: 240,
                    height: 328
                  })
                })
              })), i.setData({
                customizerList: l,
                loading: !1
              }, (function() {
                var t = i.data,
                  e = t.currentTabName,
                  a = t.dest;
                wx.nextTick((function() {
                  l.forEach((function(t, r) {
                    (0, n.track)({
                      category: "cvg2021_xdj_定制_定制师频道页",
                      action: "view",
                      label: "定制师卡片",
                      value: {
                        tab: e,
                        tab_tag: a.name,
                        accountid: t.AccountId,
                        name: t.Name
                      },
                      observer: {
                        dom: ".swiper-item-" + r,
                        relativeTo: ".swiper-wrap",
                        ratio: .5
                      }
                    }, i)
                  }))
                }))
              }));
            case 11:
            case "end":
              return t.stop()
          }
        }), o, i)
      })))()
    },
    goDetail: function(t) {
      var e = t.currentTarget.dataset.customizer,
        a = e.AccountIdStr,
        i = e.SupplierIdStr,
        o = e.Name,
        c = e.AccountId,
        u = this.data,
        s = u.currentTabName,
        d = u.dest;
      (0, n.track)({
        category: "cvg2021_xdj_定制_定制师频道页",
        action: "click",
        label: "定制师卡片",
        value: {
          tab: s,
          tab_tag: d.name,
          accountid: c,
          name: o
        }
      }), (0, r.openUrl)("/jolly/tailor/customizer?accountIdStr=" + a + "&supplierIdStr=" + i)
    },
    onChangeIdx: function(t) {
      var e = t.detail.current;
      this.setData({
        currentIdx: e
      })
    },
    onAnimationFinish: function(t) {
      var e = t.detail.current;
      this.setData({
        currentIdx: e
      })
    }
  }
}));