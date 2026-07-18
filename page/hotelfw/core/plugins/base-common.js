function e() {
  var e;
  (e = wx.tn.AsyncModWrap).invokeMethodAsync.apply(e, arguments)
}

function t(e, t) {
  Object.defineProperties(e, t)
}
wx.tcfw.registerPlugin("$hotel.baseCommon", (function(n) {
  return {
    created: function() {
      t(n, {
        __page__: {
          get: function() {
            return function(e) {
              return e.getCurrentPage() || {}
            }(n)
          }
        },
        __pagePath__: {
          get: function() {
            return this.$route.path
          }
        },
        __pageIndex__: {
          get: function() {
            var e = this;
            return (getCurrentPages() || []).findIndex((function(t) {
              return t === e.__page__
            }))
          }
        }
      }), "component" === this.type && t(n, {
        __pvid__: {
          get: function() {
            return this.$route.pvid
          }
        },
        __componentIndex__: {
          get: function() {
            return ((this.__page__ || {}).__components__ || []).indexOf(n)
          }
        }
      }), e("initSocket", n), e("initUpdatePerformanceListener", this)
    },
    attached: function() {
      "page" === n.type ? n.__components__ = [] : (this.__page__.__components__ || []).push(n)
    },
    detached: function() {
      if ("component" === n.type) {
        var t = this.__page__.__components__ || [],
          _ = t.indexOf(n);
        _ > -1 && t.splice(_, 1)
      }
      e("destroySocket", n), e("destroyUpdatePerformanceListener", n)
    }
  }
}));