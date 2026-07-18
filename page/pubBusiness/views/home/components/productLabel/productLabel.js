function i(i) {
  if (Array.isArray(i)) {
    for (var n = 0, t = Array(i.length); n < i.length; n++) t[n] = i[n];
    return t
  }
  return Array.from(i)
}
require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var n = require("../../../../util/wrapConfig");
Component((0, n.wrapComponentConfig)({
  properties: {
    brandConfig: {
      type: Object,
      default: {}
    },
    labelList: {
      type: Array,
      default: []
    }
  },
  data: {
    LABEL_TOTAL_COUNT: 5,
    EXCLUDE_PA_NAME: "产品类型",
    EXCLUDE_LABEL_IDS: ["807691", "1714", "103423", "149504", "803442"],
    EXCLUDE_LABEL_NAMES: ["百旅会", "酒景玩乐", "目的地参团"]
  },
  ready: function() {
    this.init()
  },
  methods: {
    init: function() {
      var n = this.data,
        t = n.EXCLUDE_PA_NAME,
        r = n.EXCLUDE_LABEL_IDS,
        e = n.EXCLUDE_LABEL_NAMES,
        a = n.LABEL_TOTAL_COUNT,
        u = n.labelList,
        l = n.brandConfig,
        s = [l.isTCFF, l.isTCYX, l.isTCZX, l.isTCZY, l.isANXINXUAN].filter(Boolean).length,
        f = u.filter((function(i) {
          return i.PaName !== t
        })).map((function(i) {
          return i.lbList
        })).flat().filter((function(i) {
          return !r.includes(i.id) && !e.includes(i.name)
        })).slice(0, a - s),
        o = ["108760"],
        L = f.filter((function(i) {
          return o.includes(i.id)
        })),
        A = f.filter((function(i) {
          return !o.includes(i.id)
        }));
      this.setData({
        tags: [].concat(i(L), i(A)).map((function(i) {
          return {
            id: i.id,
            name: i.name,
            isHL: o.includes(i.id)
          }
        }))
      })
    }
  }
}));