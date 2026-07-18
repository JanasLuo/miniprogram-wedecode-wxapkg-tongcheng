var t = Object.assign || function(t) {
  for (var e = 1; e < arguments.length; e++) {
    var o = arguments[e];
    for (var a in o) Object.prototype.hasOwnProperty.call(o, a) && (t[a] = o[a])
  }
  return t
};
Component({
  properties: {
    pageOptions: {
      type: Object,
      value: {
        options: {},
        pageFn: {}
      }
    }
  },
  data: {
    componentName: "",
    destPageOptions: {}
  },
  attached: function() {
    var e = {
        A: "customizer",
        B: "dujia"
      } [(wx.getExptInfoSync(["expt_1755570472"]) || {}).expt_1755570472] || "dujia",
      o = this.data.pageOptions.options;
    this.setData({
      componentName: e,
      destPageOptions: {
        options: t({}, o, {
          refer: "travel",
          refid: "2000434943",
          qdid: "qQOwhG7rv"
        })
      },
      dujiaPageOptions: {
        options: t({}, o, {
          refer: "travel",
          refid: "2000490328",
          modid: "mQu7QYGhQ"
        })
      },
      customizerPageOptions: {
        options: t({}, o, {
          refer: "customizer",
          refid: "2000510752",
          modid: "qYYArZ6a5"
        })
      }
    })
  },
  ready: function() {},
  methods: {}
});