exports.__esModule = !0, exports.default = function() {
  var t = this,
    e = this.$utils.get(__wxConfig, "envVersion");
  ("develop" === e || "trial" === e) && (this.cheatsCount++, this.cheatsTimer = setTimeout((function() {
    t.cheatsCount = 0
  }), 5e3), this.cheatsCount >= 10 && (setTimeout((function() {
    t.$router.push({
      name: "devtools"
    })
  }), 1500), this.cheatsCount = 0))
};