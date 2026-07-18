var a, e = require("../scripts/state"),
  t = (a = e) && a.__esModule ? a : {
    default: a
  };
module.exports = Behavior({
  data: {
    careModeFlag: t.default.careModeFlag
  },
  attached: function() {
    this.setCareModeFlagData()
  },
  ready: function() {
    this.setCareModeFlagData()
  },
  methods: {
    setCareModeFlagData: function() {
      this.setData({
        careModeFlag: t.default.careModeFlag
      })
    }
  }
});