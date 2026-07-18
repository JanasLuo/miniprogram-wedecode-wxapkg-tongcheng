var t = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function e(t) {
  if (Array.isArray(t)) {
    for (var e = 0, a = Array(t.length); e < t.length; e++) a[e] = t[e];
    return a
  }
  return Array.from(t)
}
var a = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var a = arguments[e];
      for (var r in a) Object.prototype.hasOwnProperty.call(a, r) && (t[r] = a[r])
    }
    return t
  },
  r = require("../../../../../../util/wrapConfig"),
  i = require("../../../../../../config"),
  n = require("../../../../../../util/tool"),
  o = require("../../../../../../util/track");
Component((0, r.wrapComponentConfig)({
  properties: {
    dest: {
      type: Object,
      value: null,
      observer: function(t) {
        this.data.activeTab || this.setData({
          leftFeedList: [],
          rightFeedList: [],
          pageIndex: 1,
          totalPage: 1,
          caseList: []
        }), this.getData(t)
      }
    },
    activeTab: {
      type: Number,
      value: 0
    },
    currentTabName: {
      type: String,
      value: ""
    }
  },
  data: {
    leftFeedList: [],
    rightFeedList: [],
    pageIndex: 1,
    totalPage: 1,
    caseList: [],
    isLoading: !1
  },
  lifetimes: {
    attached: function() {},
    detached: function() {}
  },
  methods: {
    getData: function(r) {
      var c = this;
      return function(t) {
        return function() {
          var e = t.apply(this, arguments);
          return new Promise((function(t, a) {
            return function r(i, n) {
              try {
                var o = e[i](n),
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
      }(t().mark((function s() {
        var u, d, l, g, f, h, p, v, b, m;
        return t().wrap((function(t) {
          for (;;) switch (t.prev = t.next) {
            case 0:
              if (u = c.data, d = u.pageIndex, l = u.caseList, g = u.activeTab, r && r.id && !g && !c.data.isLoading) {
                t.next = 3;
                break
              }
              return t.abrupt("return");
            case 3:
              return f = {
                cityId: r.id,
                pageIndex: d,
                pageSize: 10
              }, c.data.isLoading = !0, t.next = 7, (0, n.djRequest)({
                method: "POST",
                url: i.baseURL + "/vacation/webapp/tailor/caseByCityIdList",
                data: f
              });
            case 7:
              h = t.sent, d > 1 ? (p = l).push.apply(p, e(h.data)) : l = h.data, c.data.isLoading = !1, l = l.map((function(t) {
                return a({}, t, {
                  PicUrl: (0, n.imgUriFmt)({
                    url: t.PicUrl,
                    width: 350,
                    height: 350,
                    cut: !0
                  })
                })
              })), c.setData({
                caseList: l,
                leftFeedList: l.filter((function(t, e) {
                  return e % 2 == 0
                })),
                rightFeedList: l.filter((function(t, e) {
                  return e % 2 != 0
                })),
                totalPage: h.page
              }), l && l.length && (v = c.data, b = v.dest, m = v.currentTabName, l.forEach((function(t, e) {
                (0, o.track)({
                  category: "cvg2021_xdj_定制_定制师频道页",
                  action: "view",
                  label: "定制案例",
                  value: {
                    tab: m,
                    tab_tag: b.name,
                    caseid: t.CaseNo
                  },
                  observer: {
                    dom: ".charter-item-" + t.CaseNo
                  }
                }, c)
              })));
            case 13:
            case "end":
              return t.stop()
          }
        }), s, c)
      })))()
    },
    nextPage: wx.tcUtil.throttle((function() {
      var t = this.data;
      t.pageIndex >= t.totalPage || this.data.isLoading || (this.data.pageIndex += 1, this.getData(this.data.dest))
    }), 300),
    onDetail: function(t) {
      var e = t.detail.caseid,
        a = this.data,
        r = a.dest,
        i = a.currentTabName;
      (0, o.track)({
        category: "cvg2021_xdj_定制_定制师频道页",
        action: "click",
        label: "定制案例",
        value: {
          tab: i,
          tab_tag: r.name,
          caseid: e
        }
      })
    }
  }
}));