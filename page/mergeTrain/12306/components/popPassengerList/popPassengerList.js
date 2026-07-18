Component({
  properties: {
    list: {
      type: Array,
      value: []
    },
    selectedIndex: {
      type: Number,
      value: -1
    },
    page: {
      type: String,
      value: ""
    }
  },
  data: {
    isOpened: !1,
    animationData: {},
    isIpx: wx.tcValidate.isIPhoneX(),
    cardTypes: [{
      name: "身份证",
      val: 1
    }, {
      name: "护照",
      val: 5
    }, {
      name: "台胞证",
      val: 4
    }, {
      name: "港澳台通行证",
      val: 3
    }],
    clickSelect: !1
  },
  created: function() {},
  methods: {
    selected: function(e) {
      this.setData({
        clickSelect: !0
      });
      var t = e.currentTarget.dataset.item;
      this.triggerEvent("selected", {
        passenger: t,
        selectedIndex: e.currentTarget.dataset.index
      }), this.close()
    },
    setAnimation: function(e, t) {
      var a = wx.createAnimation({
        duration: t || 300,
        timingFunction: "ease",
        delay: 0
      });
      a.translateY(e).step(), this.setData({
        animationData: a.export()
      })
    },
    open: function(e) {
      this.setAnimation(0), this.setData({
        isOpened: !0
      })
    },
    close: function() {
      this.setAnimation("100%"), this.setData({
        isOpened: !1,
        clickSelect: !1
      })
    }
  }
});