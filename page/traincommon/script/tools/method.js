var n = {
  jsonToQueryString: function(n) {
    return "?" + Object.keys(n).map((function(t) {
      return encodeURIComponent(t) + "=" + encodeURIComponent(n[t])
    })).join("&")
  },
  queryStringToJson: function(n) {
    for (var t = {}, e = n.split("?")[1].split("&"), o = 0; o < e.length; o++) {
      var r = e[o].split("=");
      t[r[0]] = r[1]
    }
    return t
  }
};
module.exports = n;