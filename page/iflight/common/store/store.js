var t = {},
  e = {
    getStore: function(e) {
      return t[e]
    },
    setStore: function(e, r) {
      e && (t[e] = r)
    },
    clearStore: function(e) {
      e ? t[e] && delete t[e] : t = {}
    }
  };
module.exports = {
  iflightStore: e
};