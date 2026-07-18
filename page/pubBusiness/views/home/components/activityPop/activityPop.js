var t = require("../../../../util/storage"),
  e = require("../../../../util/tool"),
  i = require("../../../../util/wrapConfig"),
  a = require("../util");
Component((0, i.wrapComponentConfig)({
  properties: {},
  data: {
    imgAniClass: "",
    isShow: !1
  },
  timer: null,
  lifetimes: {
    attached: function() {
      var e = this;
      this.setData({
        imgAniClass: "expand",
        isShow: !0
      }), this.timer = setTimeout((function() {
        e.close()
      }), 5e3), (0, a.track)({
        action: "view",
        label: "弹屏",
        value: {
          activityname: "省钱任务入口"
        }
      }), (0, t.setStorageSync)("hotelTaskActivityPop", !0, 6048e5)
    }
  },
  methods: {
    moveEnd: function() {
      "reduce" == this.data.imgAniClass && this.setData({
        isShow: !1
      })
    },
    close: function() {
      this.setData({
        imgAniClass: "reduce"
      }), clearTimeout(this.timer)
    },
    jump: function() {
      (0, a.track)({
        label: "弹屏",
        value: {
          activityname: "省钱任务入口"
        }
      }), (0, e.openUrl)("https://wx.17u.cn/actgateway/act_csr/41ac7b5fe5abf5764fc4199b125d00da?refid=2000460161&prmid=pkBTaQahc")
    }
  }
}));