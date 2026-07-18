require("../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../util/request"),
  t = require("../../components/business/script/api.js");
Component({
  properties: {
    show: {
      type: Boolean,
      value: !1
    },
    zIndex: {
      type: Number,
      value: 20100
    },
    ruleType: {
      type: String,
      value: "",
      observer: function(e) {
        this.setData({
          stretch: ["verifiedFamilyImg", "unverifiedFamilyImg"].includes(e)
        })
      }
    },
    title: {
      type: String,
      value: ""
    }
  },
  data: {
    config: null,
    popTitle: "跟着课本0元游",
    stretch: !1
  },
  attached: function() {
    this.configurationQuery(), this.data.ruleType && this.setData({
      popTitle: this.data.title || ""
    })
  },
  methods: {
    configurationQuery: function() {
      var i = this,
        n = ["PassengerEduConfig"];
      return new Promise((function(r) {
        (0, e.request)({
          url: t.passengerSwitchQuery,
          method: "POST",
          data: {
            key: n
          },
          header: {
            "Content-Type": "application/json"
          },
          success: function(e) {
            var t = e && e.data,
              n = t && t.PassengerEduConfig;
            i.setData({
              config: n
            }), r()
          },
          fail: function(e) {
            r()
          }
        })
      }))
    },
    close: function(e) {
      this.triggerEvent("close")
    }
  }
});