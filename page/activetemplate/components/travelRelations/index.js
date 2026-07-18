var t = require("../../../../util/common.js");
Component({
  options: {
    multipleSlots: !0
  },
  properties: {
    show: {
      value: !1,
      type: Boolean,
      observer: function(t) {
        t && this.open()
      }
    },
    authorize: {
      value: !1,
      type: Boolean
    },
    linkerName: {
      value: "",
      type: String
    }
  },
  data: {
    popShow: !1,
    isAnimate: !1,
    isAuthorize: !0,
    selectId: 0,
    selectIndex: 0,
    relationArr: [{
      id: 2,
      name: "伴侣"
    }, {
      id: 3,
      name: "子女"
    }, {
      id: 4,
      name: "父母"
    }, {
      id: 5,
      name: "兄弟"
    }, {
      id: 6,
      name: "姐妹"
    }, {
      id: 10,
      name: "其他"
    }]
  },
  lifetimes: {
    ready: function() {}
  },
  ready: function() {},
  methods: {
    open: function() {
      var t = this;
      this.setData({
        popShow: !0,
        selectId: 0,
        selectIndex: 0
      }), setTimeout((function() {
        t.setData({
          isAnimate: !0
        })
      }), 50)
    },
    close: function() {
      var t = this;
      this.setData({
        isAnimate: !1
      }), setTimeout((function() {
        t.setData({
          popShow: !1
        })
      }), 300), this.triggerEvent("close", {})
    },
    select: function(t) {
      var e = t.currentTarget.dataset.id,
        i = t.currentTarget.dataset.index;
      this.setData({
        selectId: this.data.selectId == e ? 0 : e,
        selectIndex: this.data.selectId == e ? 0 : Number(i) + 1
      })
    },
    submit: function() {
      this.triggerEvent("submit", {
        selectId: this.data.selectId,
        selectIndex: this.data.selectIndex,
        isAuthorize: !this.data.authorize && this.data.isAuthorize
      }), this.close()
    },
    authorize: function() {
      this.setData({
        isAuthorize: !this.data.isAuthorize
      }), t.ev("page/activetemplate/commonIndex/commonIndex", 2e3, "常用旅客", "^".concat(this.data.isAuthorize ? "" : "不", "勾选授权^"), "微信同程入口-我的-小程序", "点击")
    },
    jumpFamilyRights: function() {
      this.triggerEvent("jumpFamilyRights")
    },
    a: function() {}
  }
});