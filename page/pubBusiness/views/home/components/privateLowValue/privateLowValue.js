var t = require("../../../../util/wrapConfig");
Component((0, t.wrapComponentConfig)({
  properties: {
    privateStrategy: {
      type: Object,
      value: {}
    }
  },
  data: {
    DESC: [{
      img: "https://pic5.40017.cn/i/ori/1GohUsBFCus.png",
      title: "一对一服务",
      desc: "规划路线"
    }, {
      img: "https://pic5.40017.cn/i/ori/1GohVZrGy40.png",
      title: "专属权益",
      desc: "千元出游红包"
    }, {
      img: "https://pic5.40017.cn/i/ori/1GohWO7Ex6o.png",
      title: "限时福利",
      desc: "单单返现"
    }]
  },
  methods: {
    getInfo: function(t) {
      var i = t.detail;
      this.setData(i)
    }
  }
}));