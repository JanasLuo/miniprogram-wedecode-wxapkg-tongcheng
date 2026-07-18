var e, t = require("../new/script/reqService"),
  r = (e = t) && e.__esModule ? e : {
    default: e
  },
  i = require("../new/script/api");
module.exports = {
  newUnionidAbFn: function(e, t) {
    var n = {
      url: i.apiList.getUnionIdAbTest,
      params: {
        keyNames: e
      },
      type: "GET"
    };
    r.default.tRequest(n).then((function(r) {
      var i = r[e];
      t && t(!!i)
    }))
  }
};