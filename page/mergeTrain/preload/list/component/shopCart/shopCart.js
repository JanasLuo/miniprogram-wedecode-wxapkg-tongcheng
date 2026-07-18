var t = require("../../../../../mergeTraincommon/new/script/api"),
  a = require("../../../../../mergeTraincommon/script/tUtil.js");
Component({
  data: {
    shopCartNum: 0,
    showCartToast: !1,
    scrolling: !1
  },
  lifetimes: {
    detached: function() {
      this._clearCartToastTimer(), this._clearScrollingTimer()
    }
  },
  methods: {
    setNum: function(t) {
      this._realNum = t, this.setData({
        shopCartNum: t
      })
    },
    onCollectChange: function(t) {
      var a = this,
        i = null != this._realNum ? this._realNum : this.data.shopCartNum || 0,
        r = Math.max(0, i + (t.collected ? 1 : -1));
      return this._realNum = r, t.collected ? this.data.scrolling ? void this.setData({
        shopCartNum: r
      }) : (this._clearCartToastTimer(), this.setData({
        shopCartNum: r,
        showCartToast: !0
      }), void(this._cartToastTimer = setTimeout((function() {
        a._cartToastTimer = null, a.setData({
          showCartToast: !1
        })
      }), 2e3))) : (this._clearCartToastTimer(), void this.setData({
        shopCartNum: r,
        showCartToast: !1
      }))
    },
    _clearCartToastTimer: function() {
      this._cartToastTimer && (clearTimeout(this._cartToastTimer), this._cartToastTimer = null)
    },
    _showCartToast: function() {
      var t = this;
      this.data.scrolling || (this._clearCartToastTimer(), this.setData({
        showCartToast: !0
      }), this._cartToastTimer = setTimeout((function() {
        t._cartToastTimer = null, t.setData({
          showCartToast: !1
        })
      }), 2e3))
    },
    _hideCartToast: function() {
      this._clearCartToastTimer(), this.data.showCartToast && this.setData({
        showCartToast: !1
      })
    },
    onScroll: function() {
      var t = this;
      this._clearScrollingTimer(), this._applyScrollingState(!0), this._scrollingTimer = setTimeout((function() {
        t._scrollingTimer = null, t._applyScrollingState(!1)
      }), 600)
    },
    _applyScrollingState: function(t) {
      this.data.scrolling !== t && (t && this._hideCartToast(), this.setData({
        scrolling: t
      }))
    },
    _clearScrollingTimer: function() {
      this._scrollingTimer && (clearTimeout(this._scrollingTimer), this._scrollingTimer = null)
    },
    goShoppingCart: function() {
      a.pushEvent("listCart-click", {
        count: this._realNum
      });
      var i = t.webList.utilsPrefix + "myShoppingCart";
      wx.navigateTo({
        url: '/page/home/webview/webview?needwrap=1&navBg={"frontColor":"#000000", "backgroundColor":"#E5F6F1"}&src=' + encodeURIComponent(i)
      })
    }
  }
});