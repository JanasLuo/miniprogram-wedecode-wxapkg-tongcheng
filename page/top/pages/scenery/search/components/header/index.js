var e = require("../../../../../utils/proxy"),
  t = require("../../../../../stores/index");
(0, e.$Component)({
  searchStore: null,
  properties: {},
  data: {
    isFocus: !1
  },
  lifetimes: {
    attached: function() {
      var e = (0, t.getSearchStore)();
      this.searchStore = e, this.storeBindings = (0, t.createStoreBindings)(this, {
        store: this.searchStore,
        fields: {
          keyword: "keyword",
          isCitySelect: "isCitySelect",
          hotSearchWord: "hotSearchWord",
          placeholder: function() {
            var e = this.searchStore,
              t = e.hotSearchWord,
              r = e.oldHotSearchWord,
              i = e.isOldList ? r : t;
            return i && i.title || "景点/线路/目的地"
          }
        }
      })
    },
    ready: function() {
      this.searchStore.isCitySelect || this.setData({
        isFocus: !0
      })
    }
  },
  methods: {
    onInput: function(e) {
      var t = e.detail.value;
      this.searchStore.setKeyword(t)
    },
    search: function() {
      if (!this.searchStore.isCitySelect) {
        var e = this.searchStore,
          t = e.keyword,
          r = e.hotSearchWord,
          i = e.oldHotSearchWord;
        if (t) this.goList(t);
        else if (this.searchStore.isOldList && i) {
          var s = i.title,
            o = i.appUrl;
          if (2 == i.linkType) {
            var a = "/page/top/pages/scenery/detail/detail?sid=" + o + "&fromRoute=search";
            this.triggerEvent("navigateToResource", {
              type: "url",
              url: a,
              title: s
            })
          } else this.goList(s)
        } else if (r && r.title) {
          var c = r.title,
            h = r.jumpUrl,
            l = r.preTypeId;
          r.jumpUrl && 82 != l ? this.triggerEvent("navigateToResource", {
            type: "url",
            url: h,
            title: c
          }) : this.goList(c)
        } else this.goList("")
      }
    },
    clear: function() {
      this.searchStore.setKeyword("")
    },
    goList: function(e) {
      var t = this.searchStore,
        r = t.cityId,
        i = t.cityName;
      this.triggerEvent("navigateToResource", {
        type: "list",
        cityId: r,
        cityName: i,
        keyword: e,
        title: e,
        pureKeyword: !0
      })
    },
    onClick: function() {}
  }
});