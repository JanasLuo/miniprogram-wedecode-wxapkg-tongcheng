require("../../../../@babel/runtime/helpers/Arrayincludes"), Component({
  options: {
    virtualHost: !0
  },
  properties: {
    key: String
  },
  data: {
    visible: 1
  },
  lifetimes: {
    attached: function() {
      this.checkRender()
    },
    ready: function() {
      this.checkRender()
    }
  },
  methods: {
    checkRender: function() {
      var e = this.data,
        i = e.key,
        t = e.visible,
        r = wx.elong_api;
      if (i && t && r) {
        var n = r.getCache("el-render-control");
        Array.isArray(n) && n.includes(i) && this.setData({
          visible: 0
        })
      }
    }
  }
});