(0, require("../../../../utils/proxy").$Component)({
  properties: {
    visiableEarlyPopup: {
      type: Boolean,
      value: !1
    },
    earlyBookDes: {
      type: String,
      value: "支持0元下单，先订后付，确认出游前再付款。若想取消出游，无需付款。"
    },
    title: {
      type: String,
      value: "先订后付"
    }
  },
  data: {},
  methods: {
    closeEarlyPopup: function(e) {
      var t = e.currentTarget.dataset.type,
        r = void 0 === t ? "" : t,
        p = this.properties.title;
      this.triggerEvent("openEarlyPopup", {
        flag: !1,
        type: r,
        title: p
      })
    }
  }
});