var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");
require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");
var t, i = require("../../../../../../utils/proxy"),
  n = require("../../../../../../utils/scroll"),
  r = require("../../../../../../stores/index"),
  s = require("../../../utils"),
  a = require("../../../../../../utils/System"),
  l = (t = a) && t.__esModule ? t : {
    default: t
  },
  u = require("../../../../../../utils/enum");
(0, i.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    isSticky: {
      type: Boolean,
      value: !1
    },
    tabIndex: {
      type: Number,
      value: 0
    },
    active: {
      type: Boolean,
      value: !1,
      observer: function(e) {
        e || this.closeMenu()
      }
    }
  },
  data: {
    activeMenuIndex: -1,
    filters: [],
    fastFilters: [],
    skeletonVisible: !0,
    errorVisible: !1,
    scrollLeft: 0,
    _windowWidth: 400,
    _oldSelectFilterItemsLength: 0
  },
  lifetimes: {
    attached: function() {
      var e = (0, r.getListStore)();
      this.storeBindings = (0, r.createStoreBindings)(this, {
        store: e,
        fields: {
          _tabData: function() {
            return this.updateTabData(e.tabDataList[this.data.tabIndex]), null
          },
          selectFilterItems: function() {
            var t = e.tabDataList[this.data.tabIndex];
            return t ? t.selectFilterItems : []
          }
        }
      });
      var t = l.default.getInfo();
      t && this.setData({
        _windowWidth: t.windowWidth
      })
    },
    detached: function() {
      this.storeBindings && (this.storeBindings.destroyStoreBindings(), this.storeBindings = null)
    }
  },
  observers: {
    active: function(e) {
      !e && this.data.activeMenuIndex > -1 && this.closeMenu()
    },
    selectFilterItems: function(e) {
      var t = e ? e.length : 0;
      if (0 !== t || 0 !== this.data._oldSelectFilterItemsLength) {
        var i = this.data,
          n = i.filters,
          r = i.fastFilters;
        this.setFiltersSelectInfo(e, n, r), this.setData({
          filters: n,
          fastFilters: r,
          _oldSelectFilterItemsLength: t
        })
      }
    }
  },
  methods: {
    updateTabData: function(e) {
      if (e) {
        var t = this.data,
          i = t.filters,
          n = t.fastFilters,
          r = t.skeletonVisible;
        if (!e.searchResult) return void this.setData({
          errorVisible: r && !e.loading && e.inited && e.requestStatus !== u.ApiRequestStatus.DEFAULT
        });
        if (r && !i.length && !n.length) {
          var a = e.selectFilterItems,
            l = e.inited,
            o = e.searchResult,
            c = o.filters,
            d = o.fastFilters;
          c = c || [], d = d || [];
          var f = !l;
          r && f || (c.length && d.length && (0, s.initFilters)(c, d), a && a.length && this.setFiltersSelectInfo(a, c, d), this.setData({
            filters: c,
            fastFilters: d,
            skeletonVisible: f,
            errorVisible: !1
          }))
        }
      }
    },
    setFiltersSelectInfo: function(e, t, i) {
      var n = this;
      t.forEach((function(t, i) {
        var s = e.filter((function(e) {
          return e.menuIndex === i
        }));
        [r.ListFilterItemType.ALL_TAB_FILTER, r.ListFilterItemType.SCENERY_FILTER, r.ListFilterItemType.DAY_TRAVEL_FILTER].includes(t.type) ? t.selectCount = s.length : t.title = n.formatMenuTitle(s.map((function(e) {
          return e.name
        })).join("，")), t.selected = s.length > 0 ? 1 : 0
      })), i.forEach((function(t) {
        t.selected = e.some((function(e) {
          return e.type === t.type && e.value === t.value
        })) ? 1 : 0
      }))
    },
    formatMenuTitle: function(e) {
      return e && e.length > 6 ? e.slice(0, 6) + "..." : e
    },
    selectFastTag: function(e) {
      var t = e.currentTarget,
        i = t.id,
        n = t.dataset.index,
        s = this.data,
        a = s.selectFilterItems,
        l = s.fastFilters,
        u = s.tabIndex,
        o = l[n],
        c = [].concat(function(e) {
          if (Array.isArray(e)) {
            for (var t = 0, i = Array(e.length); t < e.length; t++) i[t] = e[t];
            return i
          }
          return Array.from(e)
        }(a));
      o.selected ? (c = c.filter((function(e) {
        return e.type !== o.type || e.value !== o.value
      })), (0, r.getListStore)().setTabSelectFilterItems(u, c)) : (c.push({
        menuIndex: o.menuIndex,
        sectionIndex: o.sectionIndex,
        itemIndex: o.itemIndex,
        type: o.type,
        value: o.value,
        name: o.name
      }), (0, r.getListStore)().setTabSelectFilterItems(u, c), this.setItemCenter(i)), this.closeMenu()
    },
    closeMenu: function() {
      this.setData({
        activeMenuIndex: -1
      })
    },
    toggleMenu: function(e) {
      var t = this.data,
        i = t.activeMenuIndex,
        n = t.isSticky; - 1 !== i || n || (0, r.getListStore)().setPageScroll(1);
      var s = e.currentTarget.dataset.index;
      this.setData({
        activeMenuIndex: this.data.activeMenuIndex === s ? -1 : s
      })
    },
    setItemCenter: function(t) {
      var i = this;
      wx.nextTick(function(e) {
        return function() {
          var t = e.apply(this, arguments);
          return new Promise((function(e, i) {
            return function n(r, s) {
              try {
                var a = t[r](s),
                  l = a.value
              } catch (e) {
                return void i(e)
              }
              return a.done ? void e(l) : Promise.resolve(l).then((function(e) {
                n("next", e)
              }), (function(e) {
                n("throw", e)
              }))
            }("next")
          }))
        }
      }(e().mark((function r() {
        var s, a, l, u, o, c;
        return e().wrap((function(e) {
          for (;;) switch (e.prev = e.next) {
            case 0:
              return s = "#" + t, a = i.data, l = a.tabIndex, u = a._windowWidth, e.next = 4, (0, n.getNodeRect)(i, s);
            case 4:
              (o = e.sent) && (c = "#filter_scroll_view_" + l, i.createSelectorQuery().select(c).scrollOffset((function(e) {
                var t = Math.min(o.left - u / 2 + o.width / 2 + e.scrollLeft, e.scrollWidth - u);
                i.setData({
                  scrollLeft: t
                })
              })).exec());
            case 6:
            case "end":
              return e.stop()
          }
        }), r, i)
      }))))
    }
  }
});