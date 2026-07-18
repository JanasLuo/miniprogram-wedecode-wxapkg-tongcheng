var t = require("../../../../util/wrapConfig"),
  a = getApp(),
  e = a.globalData.statusBarHeightNew,
  o = a.globalData.totalNavHeightNew - e;
Component((0, t.wrapComponentConfig)({
  properties: {
    moduleName: {
      type: String,
      value: ""
    },
    isTabbarPage: {
      type: Boolean,
      value: !1
    }
  },
  data: {
    statusBarHeight: e,
    titleHeight: o
  },
  attached: function() {},
  methods: {}
}));