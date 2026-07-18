var t = function(t) {
  function e() {
    var e = t.call(this) || this;
    return e.business = "hotel", e.data = {
      showFullImg: !1
    }, e.properties = {
      outerStyle: {
        type: String,
        value: ""
      },
      imageStyle: {
        type: String,
        value: ""
      },
      src: {
        type: String
      },
      previewSrc: {
        type: String
      },
      mode: {
        type: String
      },
      lazyLoad: {
        type: Boolean,
        value: !0
      },
      webp: {
        type: Boolean
      },
      isLastOne: {
        type: Boolean
      },
      enterPicText: {
        type: String
      }
    }, e
  }
  return function() {
    wx.tn.tsCommon.__extends.apply("", arguments)
  }(e, t), e.prototype.imgLoaded = function(t) {
    var e = this.$utils.get(t, "currentTarget.dataset.type");
    2 == +e && this.data.src && this.data.previewSrc && (this.setData({
      showFullImg: !0
    }), this.triggerEvent("bigImgLoadHandle", t.detail)), 1 == +e && this.triggerEvent("imgLoadHandle", t.detail)
  }, e
}(wx.tn.BaseComponent);
wx.tn.Component(new t);