var e = require("../../utils/index"),
  t = require("../../utils/enums.js");
(0, e.createComponent)({
  properties: {
    voucherPopData: {
      type: Object,
      value: {
        voucherList: [],
        currentVoucherCode: -2
      }
    }
  },
  data: {
    emptyStateImageUrl: t.VOUCHER_EMPTY_STATE_IMAGE_URL
  },
  methods: {
    getPopMask: function() {
      return this.selectComponent("#voucherPopMaskInner")
    },
    onSelectNoneTap: function() {
      this.triggerEvent("selectnone", {})
    },
    onCheckItemTap: function(e) {
      var t = e.currentTarget.dataset.index;
      this.triggerEvent("checkitem", {
        index: t
      })
    }
  }
});