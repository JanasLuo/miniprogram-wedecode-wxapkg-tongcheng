var e = require("../../../../../../@babel/runtime/helpers/regeneratorRuntime");
var t = require("../../../../config"),
  r = require("../../../../util/tool"),
  o = require("../../../../util/wrapConfig"),
  n = require("../util");
Component((0, o.wrapComponentConfig)({
  properties: {
    locationCity: {
      type: Object,
      value: {},
      observer: function(e, t) {
        (e && e.cid) != (t && t.cid) && this.getKeywords()
      }
    },
    locationType: {
      type: Number,
      value: 1
    },
    swiperAuto: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    loading: !0,
    keywords: [],
    currWord: "",
    query: "refid=2000412075&qdid=qBg2rbwFC"
  },
  attached: function() {},
  methods: {
    wordChange: function(e) {
      var t = e.detail.current,
        r = (this.data.keywords[t] || {}).text;
      this.setData({
        currWord: r || ""
      })
    },
    toDest: function() {
      (0, n.track)({
        label: "搜索框"
      }), (0, r.openUrl)("/tourism/dest?" + this.data.query)
    },
    onClickBtn: function() {
      var e = this.data,
        t = e.currWord,
        o = "/tourism/list?dest=" + t + "&" + e.query;
      (0, n.track)({
        label: "搜索按钮",
        value: {
          keyword: t
        }
      }), (0, r.openUrl)(o)
    },
    getKeywords: function() {
      var o = this;
      return function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, r) {
            return function o(n, a) {
              try {
                var i = t[n](a),
                  u = i.value
              } catch (e) {
                return void r(e)
              }
              return i.done ? void e(u) : Promise.resolve(u).then((function(e) {
                o("next", e)
              }), (function(e) {
                o("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function n() {
        var a, i, u;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return o.setData({
                loading: !0
              }), e.next = 3, (0, r.djRequest)({
                method: "POST",
                url: t.baseURL + "/vacation/webapp/list/recommend",
                data: {
                  type: "keyword",
                  category: "all",
                  cityId: o.data.locationCity.cid
                }
              });
            case 3:
              a = e.sent, i = (a || [])[0] || {}, u = i.text, o.setData({
                keywords: a || [],
                currWord: u || "",
                loading: !1
              });
            case 6:
            case "end":
              return e.stop()
          }
        }), n, o)
      })))()
    },
    onGotoDep: function() {
      var e = this.data,
        t = e.locationCity,
        r = e.query,
        o = t || {},
        a = o.cname,
        i = o.cid;
      (0, n.track)({
        label: "首页3.0-出发地切换",
        value: {
          defaultcity: a
        }
      }), wx.navigateTo({
        url: "/page/pubBusiness/views/dep/dep?page=mhome&formCity=" + encodeURIComponent(a) + "&fromCityId=" + i + "&" + r
      })
    }
  }
}));