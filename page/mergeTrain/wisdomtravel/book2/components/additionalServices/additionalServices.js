Component({
  properties: {
    transferType: {
      type: String,
      value: ""
    },
    showBtn: {
      type: Boolean,
      value: !0
    }
  },
  data: {
    currentData: {},
    switchVipNavIndex: 0,
    checked: 0,
    list: [2, 4],
    taxiList: [1],
    hotelList: [1, 3],
    foodList: [2, 3],
    anjianList: [2, 3],
    showDetail: !1,
    resurantList: [1, 2, 3],
    selectedServiceBtn: [],
    products: [],
    productDetail: {},
    passengersLength: 0,
    position: ""
  },
  attached: function() {
    this.setData({
      currentResurantList: this.data.resurantList.slice(0, 1)
    })
  },
  methods: {
    additionalServices: function(t) {
      var e = t.selectedServiceItem,
        a = t.productDetailList,
        i = t.passengersLength,
        s = t.position;
      this.setData({
        name: e.categoryType,
        shelfCode: e.shelfCode
      });
      var c = e.products,
        n = this.selectComponent("#additionalServices");
      n && n.setConfig({
        title: c.length > 1 ? "" : e.productName,
        zIndex: 100,
        exeCloseFn: !0
      }), n.showPopMasker();
      var r = c && c[0];
      this.productDetailList = a, this.setData({
        products: c,
        currentData: r,
        productDetail: a[0],
        passengersLength: i,
        switchVipNavIndex: 0,
        isShowTab: c.length > 1,
        position: s
      })
    },
    switchVipNav: function(t) {
      var e = t.currentTarget.dataset.switchindex,
        a = this.data.products && this.data.products[e];
      this.setData({
        switchVipNavIndex: e,
        currentData: a,
        productDetail: this.productDetailList[e]
      })
    },
    selectAdditional: function(t) {
      var e = this.data.products && this.data.products[this.data.switchVipNavIndex];
      e && "0" == e.checked ? (e.checked = "1", this.data.products[this.data.switchVipNavIndex].checked = "1") : (e.checked = "0", this.data.products[this.data.switchVipNavIndex].checked = "0");
      var a = t.currentTarget.dataset,
        i = a.checked,
        s = a.catetype;
      this.setData({
        checked: i,
        currentData: e,
        catetype: s
      }), this.triggerEvent("change", {
        choosedP: this.data.products,
        catetype: s
      }), this.selectComponent("#additionalServices").hide()
    },
    toggleInfo: function() {
      var t = this.data.showDetail ? this.data.resurantList.slice(0, 1) : this.data.resurantList;
      this.setData({
        currentResurantList: t,
        showDetail: !this.data.showDetail
      })
    },
    hide: function() {
      this.selectComponent("#additionalServices").hide()
    },
    handleCancel: function() {
      this.triggerEvent("cancel")
    },
    handleConfirm: function() {
      this.triggerEvent("confirm")
    }
  }
});