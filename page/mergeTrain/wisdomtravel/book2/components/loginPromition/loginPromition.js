require("../../../../../../util/regenerator-runtime.js");
var e = require("../../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    usedMiles: {
      type: Object,
      value: {}
    },
    priceData: {
      type: Array,
      value: []
    },
    routeData: {
      type: Array,
      value: []
    },
    bookType: {
      type: String,
      value: ""
    },
    isPassengerChange: {
      type: Boolean,
      value: !1
    },
    passengers: {
      type: Array,
      value: []
    },
    routeIndex: {
      type: Number,
      value: 0
    },
    loginPromition: {
      type: Object,
      value: null
    }
  },
  data: {
    isIphoneX: wx.tcValidate.isIPhoneX(),
    maxIsChecked: !1,
    vipMilePromotions: null,
    remark: ""
  },
  methods: {
    onCheck: function() {
      this.setData({
        maxIsChecked: !this.data.maxIsChecked
      }), this.data.maxIsChecked && e.pushEvent("hxbook2-denglulicheng-click", {}), this.triggerEvent("check", {
        isChecked: this.data.maxIsChecked
      })
    },
    onCancel: function() {
      this.setData({
        maxIsChecked: !1
      }), this.triggerEvent("check", {
        isChecked: !1
      })
    }
  }
});