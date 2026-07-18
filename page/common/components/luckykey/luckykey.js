var e = require("../../../home/index/store/hotel"),
  a = getApp(),
  t = require("../../../../util/common.js"),
  o = "page/common/search/search";
Component({
  properties: {
    luckyData: {
      type: Object,
      value: {}
    },
    isShowLuckyKey: {
      type: Boolean,
      value: !1,
      observer: function(e, a, t) {}
    }
  },
  data: {},
  ready: function() {},
  methods: {
    handletouchmove: function(e) {},
    useLuckyKey: function() {
      this.triggerEvent("changeLucky", {});
      var c = {
        code: this.data.luckyData.code,
        operateType: 2,
        operateTrack: 6
      };
      a.globalData.hotel.luckykey = c;
      var n = wx.tcUtil.get(e.vm, "locInfo.id", "");
      if (3 == (wx.getStorageSync("home-lasttab") || 0)) {
        var i = wx.tcUtil.get(getCurrentPages(), "[0].data.hcity.id", "");
        n = "" != i ? i : n
      }
      wx.elong_api && wx.elong_api.navigateTo({
        url: "/page/hotel/pages/inlandnew/vitalviews/newlist/index?city=".concat(n, "&ref=wxqbh5&ch=wxindex_search&filters=10034_1013_口令优惠")
      });
      var l = a.globalData.locationInfo || {},
        r = l.Id || (l.TcLocation || {}).id || "";
      t.ev(o, "2000", "/sbox/ac/window", "|*|locCId:".concat(r, "|*|pgPath:/global/homepage|*|plat:5|*|"), "search", "13")
    },
    closeLuckyKey: function() {
      this.triggerEvent("changeLucky", {});
      var e = a.globalData.locationInfo || {},
        c = e.Id || (e.TcLocation || {}).id || "";
      t.ev(o, "2000", "/sbox/ac/window/close", "|*|locCId:".concat(c, "|*|pgPath:/global/homepage|*|plat:5|*|"), "search", "13")
    }
  }
});