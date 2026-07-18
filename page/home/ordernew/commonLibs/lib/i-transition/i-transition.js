Component({
  externalClasses: ["custom-class"],
  options: {
    virtualHost: !0
  },
  properties: {
    customStyle: String,
    show: {
      type: Boolean,
      default: !1,
      observer: function(t) {
        t ? this.fadeEnter() : this.fadeLeave()
      }
    },
    type: String,
    transitionProperty: String,
    duration: {
      type: Number,
      default: 300
    },
    zIndex: Number
  },
  data: {
    displayStyle: "",
    transitionClass: ""
  },
  lifetimes: {
    attached: function() {
      this.initClass()
    }
  },
  methods: {
    initClass: function() {
      this.setData({
        transitionClass: "".concat(this.data.type, "-from"),
        displayStyle: "display: none"
      })
    },
    fadeEnter: function() {
      var t = this;
      "fade" === this.data.type ? (this.setData({
        displayStyle: "display: block",
        innerIndex: this.properties.zIndex
      }), setTimeout((function() {
        t.setData({
          transitionClass: "".concat(t.data.type, "-active")
        })
      }), 0)) : (this.setData({
        displayStyle: null
      }), setTimeout((function() {
        t.setData({
          transitionClass: "".concat(t.data.type, "-active"),
          innerIndex: t.properties.zIndex
        })
      }), 0))
    },
    fadeLeave: function() {
      var t = this,
        a = this.data.type;
      "fade" === a ? (this.setData({
        transitionClass: "".concat(this.data.type, "-leave")
      }), setTimeout((function() {
        t.setData({
          displayStyle: "display: none",
          innerIndex: 0
        })
      }), this.data.duration)) : this.setData({
        transitionClass: "".concat(a, "-leave")
      })
    }
  }
});