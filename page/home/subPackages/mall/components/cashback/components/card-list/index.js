var e = require("../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,
  t = require("../../../../../../index/store/index"),
  a = e(require("../../utils/index"));
Component({
  properties: {
    cardInfo: {
      type: Object,
      value: {}
    },
    xObj: {
      type: Object,
      value: {}
    }
  },
  data: {},
  attached: function() {
    a.default.ubtEvent("", "显示", "^代金券模块^", "")
  },
  methods: {
    toList: function() {
      var e = "https://m.17u.cn/activity/sspa/weixinPub/myCard";
      t.commonVm.navigateTo({
        url: e
      }), a.default.ubtEvent("", "", "^查看优惠券^", "^链接入口:".concat(e, "^"))
    }
  }
});