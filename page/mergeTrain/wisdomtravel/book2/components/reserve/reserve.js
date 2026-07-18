require("../../../../../mergeTraincommon/script/tUtil");
Component({
  data: {
    mask: {
      visible: !1,
      title: "",
      content: ""
    },
    checked: !1
  },
  properties: {
    passengersLength: {
      type: Number,
      default: 0
    },
    products: {
      type: Array,
      default: []
    },
    pushActivePoint: {
      type: Object,
      value: {}
    },
    showFtYdxTitle: {
      type: String,
      value: ""
    },
    transferType: {
      type: String,
      value: ""
    },
    showBindingShelfs: {
      type: Array,
      default: []
    },
    tfTransferVip: {
      type: Boolean,
      value: !1
    },
    enjoyListName: {
      type: String,
      value: ""
    },
    enjoyList: {
      type: Array,
      value: []
    }
  },
  methods: {
    handleInfo: function() {
      this.handleShowProductsInfo()
    },
    expandDesc: function(e) {
      var t = e.currentTarget.dataset,
        n = t.index,
        i = t.id;
      this.triggerEvent("expandDesc", {
        index: n,
        id: i,
        type: "TF"
      })
    },
    expandBindingDesc: function(e) {
      var t = e.currentTarget.dataset,
        n = t.index,
        i = t.id;
      this.triggerEvent("expandBindingDesc", {
        index: n,
        id: i,
        type: "TF"
      })
    },
    expandProductDesc: function(e) {
      var t = e.currentTarget.dataset.serviceid;
      this.triggerEvent("expandProductDesc", {
        serviceid: t
      })
    },
    handleShowProductsInfo: function(e) {
      var t = this.data,
        n = t.passengersLength,
        i = t.products;
      if (n && i.length) {
        var r = this.selectComponent("#flightProductMask");
        r && r.setConfig({
          zIndex: 100,
          closeTouch: !0,
          isCardLayout: !0,
          boxStyle: "z-index:110;height: calc(100vh - 160px);"
        }).show()
      }
    },
    bookEnjoyTap: function(e) {
      var t = e.currentTarget.dataset.id;
      this.triggerEvent("bookEnjoyTap", t, {
        bubbles: !0,
        composed: !0
      })
    }
  }
});