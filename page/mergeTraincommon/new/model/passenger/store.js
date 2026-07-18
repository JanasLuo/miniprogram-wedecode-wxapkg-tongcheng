function e(e, t) {
  if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function")
}
Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.passStore = void 0;
var t = function() {
    function e(e, t) {
      for (var n = 0; n < t.length; n++) {
        var r = t[n];
        r.enumerable = r.enumerable || !1, r.configurable = !0, "value" in r && (r.writable = !0), Object.defineProperty(e, r.key, r)
      }
    }
    return function(t, n, r) {
      return n && e(t.prototype, n), r && e(t, r), t
    }
  }(),
  n = require("./../../store/storage"),
  r = function() {
    function n(t, r) {
      e(this, n), this.type = t, this._fn = r
    }
    return t(n, [{
      key: "getStoreKey",
      value: function() {
        var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this._fn(e)
      }
    }]), n
  }(),
  s = {
    all: new r("all", (function(e) {
      return "train.all.passengerNew.list." + e
    })),
    checked: new r("checked", (function(e) {
      return "train.selectPassengerListNew_" + e
    })),
    allAssignees: new r("allAssignees", (function(e) {
      return "train.all.passengerNew.list." + e + "_Assignees"
    })),
    checkedAssignees: new r("checkedAssignees", (function(e) {
      return "train.selectPassengerListNew_" + e + "_Assignees"
    })),
    tcCheckedCopy: new r("tcCheckedCopy", (function() {
      return "train.selectPassengerListNew_TC_Copy"
    })),
    wXFriends: new r("wXFriends", (function() {
      return "train.selectPassengerListNew_WX_Friends"
    }))
  },
  i = function() {
    function r(t) {
      var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      e(this, r), this.storeType = t, this.accountName = n, this.storeKey = t.getStoreKey(n)
    }
    return t(r, [{
      key: "get",
      value: function() {
        return n.storage.get(this.storeKey) || []
      }
    }, {
      key: "set",
      value: function(e) {
        n.storage.set(this.storeKey, e)
      }
    }, {
      key: "modifySingleItem",
      value: function(e) {
        for (var t = this.get(), n = 0, r = t.length; r > n; n++)
          if (e(t[n], n)) return this.set(t), !0;
        return !1
      }
    }, {
      key: "modifyItems",
      value: function(e) {
        for (var t = 0, n = this.get(), r = 0, s = n.length; s > r; r++) e(n[r], r) && t++;
        return t > 0 && this.set(n), t
      }
    }, {
      key: "removeSingleItem",
      value: function(e) {
        var t = this.get(),
          n = e(t);
        return n > -1 && (t.splice(n, 1), this.set(t), !0)
      }
    }, {
      key: "removeItems",
      value: function(e) {
        for (var t = 0, n = this.get(), r = n.length - 1; r >= 0; r--) e(n[r]) && (t++, n.splice(r, 1));
        return t > 0 && this.set(n), t
      }
    }, {
      key: "remove",
      value: function() {
        n.storage.remove(this.storeKey)
      }
    }]), r
  }();
exports.passStore = {
  getAllHandler: function(e) {
    return new i(s.all, e)
  },
  getCheckedHandler: function(e) {
    return new i(s.checked, e)
  },
  getAllAssigneesHandler: function(e) {
    return new i(s.allAssignees, e)
  },
  getCheckedAssigneesHandler: function(e) {
    return new i(s.checkedAssignees, e)
  },
  getTcCheckedCopyHandler: function() {
    return new i(s.tcCheckedCopy)
  },
  getWXFriendsHandler: function() {
    return new i(s.wXFriends)
  }
};