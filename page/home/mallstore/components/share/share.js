var e = require("../../util/util.js");
Component({
  properties: {
    banners: {
      type: Array,
      value: [],
      observer: function(e, t) {
        e && e.length && this.NewBanner(e)
      }
    }
  },
  data: {
    HImgIdx: 1,
    defualtImg: ""
  },
  lifetimes: {
    attached: function() {
      this.setData({
        defualtImg: e.mallShareKey.imageUrl
      })
    }
  },
  methods: {
    NewBanner: function(e) {
      this.setData({
        defualtImg: e[0].imgUrl,
        newBanners: e.slice(1)
      })
    },
    changeheader: function(e) {
      this.setData({
        HImgIdx: e.detail.current + 1
      })
    },
    previewheaderImg: function(e) {
      var t = e.currentTarget.dataset.curr,
        a = this.data.banners,
        r = [];
      a.forEach((function(e) {
        r.push(e.imgUrl)
      })), wx.previewImage({
        current: a[t].imgUrl,
        urls: r
      })
    }
  }
});