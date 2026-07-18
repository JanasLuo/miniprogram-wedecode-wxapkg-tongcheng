var e, t = require("../../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  r = require("../../../util/index");
Component({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    outStyle: {
      type: String,
      value: ""
    },
    recommendList: {
      type: Array,
      value: []
    }
  },
  observers: {
    "recommendList.**": function(e, a) {
      if (console.log("recommendList changed:", e), Array.isArray(e) && e.length) {
        var n, i = t(e);
        try {
          for (i.s(); !(n = i.n()).done;) {
            var o = n.value;
            r.vmV2.evEPV2("猜你喜欢", "资源项目[".concat(o.project, "] ^资源名称[").concat(6 == o.bizType || 7 == o.bizType ? o.startCityName + "-" + o.endCityName : o.name, "]"), "曝光")
          }
        } catch (e) {
          i.e(e)
        } finally {
          i.f()
        }
      }
    }
  },
  data: {},
  methods: {
    onProjectDetail: function(t) {
      var a = t.currentTarget.dataset.index,
        n = this.data.recommendList[a];
      null != n && n.redirectUrl && (e = e || require("../../../../../home/index/store/index").commonVm).navigateTo(n.redirectUrl), r.vmV2.evEPV2("猜你喜欢", "资源项目[".concat(n.project, "] ^资源名称[").concat(6 == n.bizType || 7 == n.bizType ? n.startCityName + "-" + n.endCityName : n.name, "]"), "点击")
    }
  }
});