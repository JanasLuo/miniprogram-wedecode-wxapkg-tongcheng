Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = function(e) {
  function t(t, u, a) {
    var r = e[t];
    return r || (r = e[t] = {
      status: 0,
      data: void 0,
      queue: []
    }), r.queue.push(u), a && r.status && u(r.data), n
  }

  function u(t, u) {
    var a = e[t];
    if (a)
      if (u) {
        var r = a.queue.indexOf(u);
        r >= 0 && a.queue.splice(r, 1)
      } else delete e[t];
    return n
  }
  var n = {
    all: e = e || {},
    on: t,
    once: function(e, a, r) {
      return t(e, (function t() {
        u(e, t), a.apply(a, arguments)
      }), r), n
    },
    off: u,
    emit: function(t, u) {
      var a = e[t];
      return a ? (a.status = 1, a.data = u, a.queue.slice().map((function(e) {
        e(u)
      }))) : e[t] = {
        status: 1,
        data: u,
        queue: []
      }, n
    }
  };
  return n
};