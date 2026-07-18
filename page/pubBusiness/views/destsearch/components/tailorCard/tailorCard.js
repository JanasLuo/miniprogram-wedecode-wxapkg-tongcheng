var i = require("../../../../util/tool"),
  t = require("../../../../util/wrapConfig"),
  o = require("../util.js");
Component((0, t.wrapComponentConfig)({
  properties: {
    dest: {
      type: String,
      value: ""
    }
  },
  data: {
    icons: [{
      icon: "https://pic5.40017.cn/i/ori/1DGOa5f1vnG.png",
      text: "提交需求"
    }, {
      icon: "https://pic5.40017.cn/i/ori/1DGObLct1Go.png",
      text: "获取行程"
    }, {
      icon: "https://pic5.40017.cn/i/ori/1DGOcPhAViM.png",
      text: "签约付款"
    }, {
      icon: "https://pic5.40017.cn/i/ori/1DGOdOVXgBi.png",
      text: "轻松出游"
    }]
  },
  lifetimes: {
    attached: function() {
      (0, o.track)({
        action: "view",
        label: "搜索空态_定制"
      })
    }
  },
  methods: {
    toTailor: function() {
      (0, o.track)({
        label: "搜索空态_定制"
      }), (0, i.openUrl)("/tourism/tailor?refid=2000118799&modid=mhJeAsjiM")
    }
  }
}));