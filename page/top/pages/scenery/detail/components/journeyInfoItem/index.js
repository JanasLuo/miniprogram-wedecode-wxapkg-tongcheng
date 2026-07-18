var e, t = require("../../../../../utils/proxy"),
  n = require("../../../../../utils/navigation"),
  i = (e = n) && e.__esModule ? e : {
    default: e
  },
  r = require("../../../../../track/eventTrack");
wx.tn.regeneratorRuntime;
(0, t.$Component)({
  properties: {
    item: {
      type: Object,
      value: {}
    },
    itemIndex: Number,
    allIndex: Number
  },
  data: {
    firstContent: null,
    hasTimeTag: !1,
    showTimeActivityBlock: !1,
    TitleLineFlag: !1,
    inFirstLineTitle: ""
  },
  observers: {
    item: function(e) {
      if (e) {
        var t = e.contentList || [],
          n = t[0] || null,
          i = (1 === e.funFirstType || 8 === e.funFirstType) && e.beginTime,
          r = i || e.activityDesc,
          a = function(e) {
            return (e || "").replace(/[^a-zA-Z0-9\u4E00-\u9FA5]/g, "")
          },
          l = function(e) {
            var n = a(e.typeName || "").length,
              i = a(t && t.length && t[0] && t[0].name || "").length,
              r = a(t && t.length && t[1] && t[1].name || "").length;
            switch (e.funFirstType) {
              case 3:
                return 1 === t.length && 12 >= i;
              case 2:
                return 2 === t.length && 12 >= n + i + r;
              case 4:
              case 8:
                return !!t.length && 12 >= n + i;
              default:
                return 1 === t.length && 12 >= n + i
            }
          };
        this.setData({
          firstContent: n,
          hasTimeTag: i,
          showTimeActivityBlock: r,
          TitleLineFlag: l(e),
          inFirstLineTitle: function(e) {
            if (!l(e)) return "";
            if (1 === t.length) return 3 !== e.funFirstType ? e.typeName + "·" + (t && t.length && t[0] && t[0].name || "") : t && t.length && t[0] && t[0].name || "";
            if (t.length > 1) {
              if (2 === e.funFirstType) return e.typeName + "·" + (t && t.length && t[0] && t[0].name || "") + "·" + (t && t.length && t[1] && t[1].name || "");
              if (4 === e.funFirstType || 8 === e.funFirstType) return e.typeName + "·" + (t && t.length && t[0] && t[0].name || "")
            }
            return ""
          }(e)
        })
      }
    }
  },
  methods: {
    goNearbyHotel: function(e) {
      this._hotelTimer && clearTimeout(this._hotelTimer), this._hotelTimer = setTimeout((function() {
        var t = e.currentTarget.dataset.hotel;
        t.url && (r.EventTrack.track(101013, {
          type: "product",
          clickType: "酒店"
        }), i.default.go({
          url: t.url
        }))
      }), 300)
    }
  }
});