Object.defineProperty(exports, "__esModule", {
  value: !0
});
var n = function() {
    function n(n, e) {
      for (var t = 0; t < e.length; t++) {
        var i = e[t];
        i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(n, i.key, i)
      }
    }
    return function(e, t, i) {
      return t && n(e.prototype, t), i && n(e, i), e
    }
  }(),
  e = require("./tools"),
  t = function() {
    function t(n) {
      var i = this;
      (function(n, e) {
        if (!(n instanceof e)) throw new TypeError("Cannot call a class as a function")
      })(this, t), this.isSaveIng = !1, this.opt = {
        img: "",
        failFn: function() {},
        successFn: function() {},
        completeFn: function() {}
      }, Object.assign(this.opt, n), (0, e.privacyAuthorize)({
        needAuthorize: !0
      }).then((function(n) {
        n.agree && i.init()
      }), (function(n) {}))
    }
    return n(t, [{
      key: "getImageInfo",
      value: function(n) {
        return new Promise((function(e, t) {
          return "" != n && n ? void wx.getImageInfo({
            src: n,
            success: function(n) {
              e(n.path)
            },
            fail: function(n) {
              t(n)
            }
          }) : void t("")
        }))
      }
    }, {
      key: "saveImg",
      value: function(n) {
        var e = this;
        wx.saveImageToPhotosAlbum({
          filePath: n,
          success: function(n) {
            e.opt.successFn()
          },
          fail: function(n) {
            e.opt.failFn()
          },
          complete: function(n) {
            e.isSaveIng = !1, e.opt.completeFn()
          }
        })
      }
    }, {
      key: "init",
      value: function() {
        var n = this;
        this.isSaveIng || (this.isSaveIng = !0, this.getImageInfo(this.opt.img).then((function(e) {
          n.saveImg(e)
        }), (function(e) {
          n.opt.failFn(), n.isSaveIng = !1
        })))
      }
    }]), t
  }();
exports.default = function(n) {
  return new t(n)
};