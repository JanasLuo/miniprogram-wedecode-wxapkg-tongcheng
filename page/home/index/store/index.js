Object.defineProperty(exports, "__esModule", {
  value: !0
}), Object.defineProperty(exports, "_wx", {
  enumerable: !0,
  get: function() {
    return e._wx
  }
}), Object.defineProperty(exports, "busVm", {
  enumerable: !0,
  get: function() {
    return i.vm
  }
}), Object.defineProperty(exports, "commonVm", {
  enumerable: !0,
  get: function() {
    return a.vm
  }
}), Object.defineProperty(exports, "flightVm", {
  enumerable: !0,
  get: function() {
    return n.vm
  }
}), Object.defineProperty(exports, "hotelVm", {
  enumerable: !0,
  get: function() {
    return m.vm
  }
}), Object.defineProperty(exports, "mFlightVm", {
  enumerable: !0,
  get: function() {
    return t.vm
  }
}), Object.defineProperty(exports, "shipVm", {
  enumerable: !0,
  get: function() {
    return u.vm
  }
}), Object.defineProperty(exports, "trainVm", {
  enumerable: !0,
  get: function() {
    return r.vm
  }
}), Object.defineProperty(exports, "travelVm", {
  enumerable: !0,
  get: function() {
    return s.vm
  }
}), Object.defineProperty(exports, "usecarVm", {
  enumerable: !0,
  get: function() {
    return o.vm
  }
});
var e = require("../util/index"),
  r = (require("./storage"), require("./train.js")),
  t = require("./mFlight.js"),
  n = require("./flight.js"),
  m = require("./hotel.js"),
  u = require("./ship.js"),
  i = require("./bus.js"),
  o = require("./usecar.js"),
  s = require("./travel.js"),
  a = require("./common.js"),
  c = a.vm.navigateTo,
  g = a.vm.getOrdersummary,
  v = a.vm.hasOrdersummary,
  l = e._wx.getStorageSync,
  f = e._wx.setStorageSync;
wx.homeUtil = {
  trainVm: r.vm,
  mFlightVm: t.vm,
  flightVm: n.vm,
  hotelVm: m.vm,
  shipVm: u.vm,
  busVm: i.vm,
  usecarVm: o.vm,
  travelVm: s.vm,
  commonVm: a.vm,
  navigateTo: c,
  getOrdersummary: g,
  hasOrdersummary: v,
  getParent: function() {
    return a.vm.getParent()
  },
  getStorageSync: l,
  setStorageSync: f
};