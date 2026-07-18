var t = require("../../../../../../@babel/runtime/helpers/objectSpread2"),
  a = require("../../bury/index.js"),
  e = require("../../behavior/depBehavior");
Component({
  behaviors: [e],
  properties: {},
  data: {
    showNav: !1
  },
  methods: {
    updateHook: function() {
      wx.tcUtil.get(this, "data.order.extendData", {}).hotelNavigation && this.setData({
        showNav: !0
      })
    },
    openNav: function() {
      var e = wx.tcUtil.get(this, "data.order.extendData", {});
      if (e.hotelNavigation) {
        this.navigation(t(t({}, e.hotelNavigation), {}, {
          navigationText: e.hotelName
        }));
        var i = "minsu" === this.data.order.actureProjectTag ? "民宿导航" : "酒店导航";
        (0, a.mainPartClick)(this.data.order, i, i)
      }
    }
  }
});