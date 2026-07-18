Component({
  externalClasses: ["imgclass", "imgboxclass"],
  properties: {
    src: {
      type: String,
      value: "",
      observer: function(e, s) {
        var t = this;
        "skyline" != this.renderer ? (this.setData({
          loadClass: ""
        }), setTimeout((function() {
          t.setData({
            loadClass: "img_1"
          })
        }))) : this.setData({
          loadClass: "img_2"
        })
      }
    },
    mode: {
      type: String,
      value: ""
    },
    imgstyle: {
      type: String,
      value: ""
    },
    transbg: {
      type: Boolean,
      value: !1
    },
    showMenuByLongpress: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    loadClass: ""
  },
  methods: {
    onImgLoad: function(e) {
      var s = this;
      "skyline" != this.renderer && setTimeout((function() {
        s.setData({
          loadClass: "img_1 img_2"
        })
      }))
    }
  }
});