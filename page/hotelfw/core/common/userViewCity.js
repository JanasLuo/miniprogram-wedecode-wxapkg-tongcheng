module.exports = {
  setUserViewCity: function(e) {
    return void 0 === e && (e = ""), e ? this.$api.setCache("__userViewCity__", e) : void 0
  },
  getUserViewCity: function() {
    return this.$api.getCache("__userViewCity__") || ""
  },
  removeUserViewCity: function() {
    return this.$api.removeCache("__userViewCity__")
  }
};