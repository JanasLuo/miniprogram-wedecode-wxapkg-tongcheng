var e = require("../../../../util/common.js"),
  t = require("../../../../util/util.js"),
  r = require("./pages"),
  o = {
    collectPoint: function(o, l) {
      o.value && "[object object]" == Object.prototype.toString.call(o.value).toLowerCase() && (o.value = JSON.stringify(o.value)), e.ev(o.pagename || r.getCurrPageUrl(), "2016", o.label || "click", o.value || "", o.category || "Category", o.action, "", "", "", t.format(new Date, "yyyy-MM-dd hh:mm:ss"), "", o.eventId || "", r.getPrevPageUrl(), o.immediately)
    },
    pushEvent: function(o, l, a, i, u, c) {
      l && "[object object]" == Object.prototype.toString.call(l).toLowerCase() && (l = JSON.stringify(l)), e.ev(r.getCurrPageUrl(), "2016", a || "click", l || "", i || "Category", o, "", "", "", t.format(new Date, "yyyy-MM-dd hh:mm:ss"), "", u, r.getPrevPageUrl(), c)
    },
    PEVT: function(e, t, r, l) {
      o.pushEvent(t, r, null, null, e, l)
    }
  };
module.exports = o;