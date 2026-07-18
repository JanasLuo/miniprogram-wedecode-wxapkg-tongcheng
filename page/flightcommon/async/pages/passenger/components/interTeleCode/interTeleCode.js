var t = require("../../../../../util/request"),
  e = require("../../scripts/api"),
  i = "abcdefghjklmnprstwxyz".toUpperCase().split("");
i.unshift("热门"), Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    rightBoxTop: 68,
    customHeight: getApp().globalData.totalNavHeightNew,
    topDistance: 32,
    scrollLetter: "",
    nationalBoxStyle: "",
    scrollTop: 0,
    tapLetterFlag: !1,
    swipeLetter: "",
    swipeInfo: null,
    currentCode: "",
    hotList: [{
      mc: "86",
      code: "CN",
      nm: "中国大陆",
      py: "ZHONGGUO",
      enm: "China",
      cid: "1"
    }, {
      mc: "886",
      code: "TW",
      nm: "中国台湾",
      py: "ZGTAIWAN",
      enm: "Taiwan,China",
      cid: "35"
    }, {
      mc: "852",
      code: "HK",
      nm: "中国香港",
      py: "ZGXIANGGANG",
      enm: "Hong Kong,China",
      cid: "33"
    }, {
      mc: "853",
      code: "MO",
      nm: "中国澳门",
      py: "ZGAOMEN",
      enm: "Macau,China",
      cid: "34"
    }, {
      mc: "1",
      code: "CA",
      nm: "加拿大",
      py: "JIANADA",
      enm: "Canada",
      cid: "2780"
    }],
    letterList: i,
    codeList: []
  },
  ready: function() {
    this.init();
    var t = wx.getSystemInfoSync().windowHeight,
      e = this.data.topDistance;
    this.setData({
      nationalBoxStyle: "height:" + (t - e) + "px"
    })
  },
  methods: {
    init: function() {
      this.initCodeList()
    },
    initCodeList: function() {
      var t = wx.tcfw.getStorageSync("_flight_passenger_inter_telecode_list");
      t && t.time && (wx.tcDate() - wx.tcDate(t.time)) / 864e5 <= 1 && t.list && t.list.length ? (this.setData({
        codeList: t.list
      }), this.setLetterToggle("A")) : this.getMobileCodeList()
    },
    getMobileCodeList: function() {
      var i = this;
      (0, t.request)({
        url: e.queryOverseasMobileCode,
        method: "GET",
        success: function(t) {
          if (t && t.data && t.data.data && t.data.data.length) {
            var e = t.data.data,
              a = {},
              o = [];
            for (var n in e.sort((function(t, e) {
                return (t.py ? t.py[0] : "Z").charCodeAt(0) - (e.py ? e.py[0] : "Z").charCodeAt(0)
              })), e.forEach((function(t) {
                if (t.py && t.mc) {
                  var e = t.py[0];
                  a[e] ? a[e].push(t) : a[e] = [t]
                }
              })), a) o.push({
              open: !1,
              initial: n,
              value: a[n]
            });
            i.setData({
              codeList: o
            }), wx.tcfw.setStorageSync("_flight_passenger_inter_telecode_list", {
              list: o,
              time: wx.tcDate()
            })
          }
          i.setLetterToggle("A")
        }
      })
    },
    toggleSheet: function() {
      this.triggerEvent("close")
    },
    setLetterToggle: function(t) {
      var e = this.data.codeList;
      e.forEach((function(e) {
        e.initial == t ? e.open = !e.open : e.open = !1
      })), this.setData({
        codeList: e
      })
    },
    hotCheckEv: function(t) {
      var e = t.currentTarget.dataset,
        i = e.code,
        a = e.name;
      this.setData({
        currentCode: i
      }), i && this.checkedTeleCode(i, a)
    },
    letterToggleEv: function(t) {
      var e = this,
        i = t.currentTarget.id,
        a = t.currentTarget.dataset.initial;
      this.setLetterToggle(a), setTimeout((function() {
        e.setData({
          scrollLetter: i
        })
      }), 20)
    },
    letterCheckEv: function(t) {
      var e = t.currentTarget.dataset,
        i = e.code,
        a = e.name;
      this.setData({
        currentCode: i
      }), i && this.checkedTeleCode(i, a)
    },
    checkedTeleCode: function(t, e) {
      this.triggerEvent("checkedTeleCode", {
        name: e,
        code: t
      }), this.toggleSheet()
    },
    tapRightBox: function(t) {
      var e = this,
        i = this.data || {},
        a = i.codeList,
        o = i.letterList,
        n = t.target.offsetTop,
        s = Math.floor(n / (330 / o.length)),
        r = o[s] || "",
        c = 0 == s ? "letter_rm" : "letter_" + r;
      if (r) {
        0 == s ? a.forEach((function(t) {
          t.open = !1
        })) : a.forEach((function(t) {
          t.open = t.initial === r
        })), this.setData({
          tapLetterFlag: !0,
          swipeLetter: r,
          codeList: a
        });
        var l = setTimeout((function() {
          e.setData({
            tapLetterFlag: !1,
            scrollLetter: c
          }), clearTimeout(l)
        }), 200)
      }
    }
  }
});