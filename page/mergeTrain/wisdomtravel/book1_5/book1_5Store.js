var t = {
  abTests: {}
};
module.exports = {
  getB15Data: function(e, a) {
    return t[e] || a
  },
  setB15Data: function(e, a) {
    return "abTests" === e ? (t[e] = t[e] || {}, void(t[e][a.key] = a.value)) : void(t[e] = a)
  }
};