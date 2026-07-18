var e = require("../../../../../../../../@babel/runtime/helpers/regeneratorRuntime");

function t(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}

function n(e) {
  if (Array.isArray(e)) {
    for (var t = 0, n = Array(e.length); t < e.length; t++) n[t] = e[t];
    return n
  }
  return Array.from(e)
}
require("../../../../../../../../@babel/runtime/helpers/Arrayincludes");
var i = require("../../../../../../utils/proxy"),
  r = t(require("../../../../../../utils/api.js")),
  s = require("../../../../../../stores/index"),
  c = require("../../../../../../utils/promise"),
  a = t(require("../../../../../../utils/System"));
wx.tn.regeneratorRuntime;
(0, i.$Component)({
  options: {
    pureDataPattern: /^_/
  },
  properties: {
    menuIndex: {
      type: Number,
      value: -1,
      observer: function(e) {
        e > -1 && this.initData()
      }
    },
    _filters: {
      type: Object,
      value: {}
    },
    _tabIndex: {
      type: Number,
      value: -1
    }
  },
  data: {
    _tmpSearchRequest: null,
    _defaultSelectItems: [],
    _windowHeight: 0,
    menuHeight: 0,
    currentSelectItems: [],
    tmpTotal: 0,
    type: "",
    sections: [],
    activeSectionIndex: 0,
    footerVisible: !1,
    sidebarVisible: !1,
    isFilter: !1,
    selectListScrollIntoView: "",
    sectionScrollIntoView: "",
    filterTitle: ""
  },
  methods: {
    initData: function() {
      var e = this,
        t = this.data,
        i = t.menuIndex,
        r = t._filters,
        c = t._tabIndex,
        a = JSON.parse(JSON.stringify(r[i])),
        l = a.type,
        u = a.children,
        o = a.name,
        d = this.getDefaultSelectItems(),
        h = this.formatSections(l, u, d),
        f = [s.ListFilterItemType.ALL_TAB_FILTER, s.ListFilterItemType.SCENERY_FILTER, s.ListFilterItemType.DAY_TRAVEL_FILTER].includes(l);
      this.data._tmpSearchRequest && this.data._tmpSearchRequest.cancel();
      var m = h.findIndex((function(e) {
        return e.selected
      })) || 0;
      this.setData({
        _tmpSearchRequest: null,
        tmpTotal: (0, s.getListStore)().tabDataList[c].searchResult.total || 0,
        type: l,
        sections: h,
        activeSectionIndex: 0,
        footerVisible: l !== s.ListFilterItemType.SORT,
        sidebarVisible: !f && h.length > 1,
        _defaultSelectItems: [].concat(n(d)),
        currentSelectItems: [].concat(n(d)),
        filterTitle: o
      }, (function() {
        e.setData({
          sectionScrollIntoView: "section_" + m
        }), e.setMenuHeight()
      }))
    },
    setMenuHeight: function() {
      var e = this,
        t = this.data._windowHeight;
      t || (t = a.default.getInfo().windowHeight || 800), this.createSelectorQuery().selectAll(".menu-sidebar-content, .menu-right-content").boundingClientRect((function(n) {
        var i = 0;
        n.forEach((function(e) {
          i = Math.max(i, e.height)
        })), e.setData({
          menuHeight: Math.min(i, .52 * t)
        })
      })).exec()
    },
    getDefaultSelectItems: function() {
      var e = this.data,
        t = e._tabIndex,
        n = e.menuIndex;
      return (0, s.getListStore)().tabDataList[t].selectFilterItems.filter((function(e) {
        return e.menuIndex === n
      }))
    },
    formatSections: function(e, t, n) {
      var i = this;
      return e === s.ListFilterItemType.SORT ? (n.length && this.setChildrenSelected(t, n), [{
        type: e,
        children: t
      }]) : (n.length && t.forEach((function(e) {
        e.selected = i.setChildrenSelected(e.children, n)
      })), t)
    },
    setChildrenSelected: function(e, t) {
      var n = 0;
      return e && e.length ? (e.forEach((function(e) {
        t.some((function(t) {
          return t.type === e.type && t.value === e.value
        })) ? (n = 1, e.selected = 1) : e.selected = 0
      })), n) : n
    },
    changeSectionIndex: function(e) {
      var t = e.currentTarget.dataset.index;
      this.setData({
        activeSectionIndex: t,
        sectionScrollIntoView: "section_" + t
      })
    },
    selectSingleItem: function(e) {
      var t = this,
        n = e.currentTarget.dataset,
        i = n.sectionIndex,
        r = n.index,
        c = this.data,
        a = c.type,
        l = c.sections,
        u = l[i],
        o = !1,
        d = u.children[r];
      "DISTANCE" === d.type && "nearby_default" === d.value && (o = !0), u.children.forEach((function(e, t) {
        e.selected = t !== r || o ? 0 : 1
      })), u.selected = o ? 0 : 1, this.setData({
        sections: l,
        currentSelectItems: this.getCurrentSelectItems(l)
      }, (function() {
        a === s.ListFilterItemType.SORT ? t.confirm() : t.searchTmp()
      }))
    },
    selectMultiItem: function(e) {
      var t = this,
        n = e.detail,
        i = n.sectionIndex,
        r = n.index,
        s = this.data,
        c = s.sections,
        a = s.currentSelectItems,
        l = c[i],
        u = !1;
      if (1 === l.isAll) {
        if (!a.length) return;
        this.resetSections(c)
      } else {
        var o = l.children[r];
        if (1 === o.selected) o.selected = 0, l.selected = l.children && l.children.some((function(e) {
          return 1 === e.selected
        })) ? 1 : 0;
        else {
          if (1 === o.isAll) l.children.forEach((function(e) {
            e.selected = 0
          })), o.selected = 1;
          else {
            o.selected = 1;
            var d = l.children.find((function(e) {
              return 1 === e.isAll
            }));
            d && (d.selected = 0)
          }
          l.selected = 1, u = !0
        }
      }
      var h = this.getCurrentSelectItems(c);
      this.setData({
        sections: c,
        currentSelectItems: h
      }, (function() {
        t.setData({
          selectListScrollIntoView: u ? "select_item_" + (h.length - 1) : ""
        }), t.searchTmp()
      }))
    },
    resetSections: function(e) {
      e.forEach((function(e) {
        e.children && e.children.forEach((function(e) {
          e.selected = 0
        })), e.selected = 0
      }))
    },
    getCurrentSelectItems: function(e) {
      var t = this.data,
        n = t.currentSelectItems,
        i = t.menuIndex,
        r = [];
      e.forEach((function(e, t) {
        1 === e.selected && e.children && e.children.forEach((function(n, s) {
          1 === n.selected && r.push({
            menuIndex: i,
            sectionIndex: t,
            itemIndex: s,
            type: n.type,
            value: n.value,
            name: n.isAll ? "" + n.name + e.name : n.name
          })
        }))
      }));
      var s = n.filter((function(e) {
          return r.some((function(t) {
            return t.type === e.type && t.value === e.value
          }))
        })),
        c = r.filter((function(e) {
          return !s.some((function(t) {
            return t.type === e.type && t.value === e.value
          }))
        }));
      return s.concat(c)
    },
    removeSelectItem: function(e) {
      var t = this,
        n = e.currentTarget.dataset.item,
        i = n.sectionIndex,
        r = n.itemIndex,
        s = this.data,
        c = s.sections,
        a = s.currentSelectItems,
        l = c[i];
      l.children[r].selected = 0, l.selected = l.children.some((function(e) {
        return 1 === e.selected
      })) ? 1 : 0, a = a.filter((function(e) {
        return e.sectionIndex !== i || e.itemIndex !== r
      })), this.setData({
        sections: c,
        currentSelectItems: a
      }, (function() {
        t.searchTmp()
      }))
    },
    clear: function() {
      var e = this,
        t = this.data.sections;
      this.resetSections(t), this.setData({
        sections: t,
        currentSelectItems: []
      }, (function() {
        e.searchTmp()
      }))
    },
    confirm: function() {
      var e = this.data,
        t = e._defaultSelectItems,
        n = e.currentSelectItems;
      (t.length !== n.length || n.some((function(e) {
        return !t.find((function(t) {
          return t.type === e.type && t.value === e.value
        }))
      }))) && (0, s.getListStore)().setTabSelectFilterMenuItems(this.data._tabIndex, this.data.menuIndex, n), this.close()
    },
    close: function() {
      this.triggerEvent("close")
    },
    searchTmp: wx.tcUtil.debounce(function(e) {
      return function() {
        var t = e.apply(this, arguments);
        return new Promise((function(e, n) {
          return function i(r, s) {
            try {
              var c = t[r](s),
                a = c.value
            } catch (e) {
              return void n(e)
            }
            return c.done ? void e(a) : Promise.resolve(a).then((function(e) {
              i("next", e)
            }), (function(e) {
              i("throw", e)
            }))
          }("next")
        }))
      }
    }(e().mark((function t() {
      var n, i, a, l, u, o, d, h, f, m;
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            return e.prev = 0, n = this.data, i = n._tmpSearchRequest, a = n._tabIndex, l = n.menuIndex, u = n.currentSelectItems, i && i.cancel(), o = (0, s.getListStore)(), d = o.tabDataList[a].selectFilterItems.filter((function(e) {
              return e.menuIndex !== l
            })).concat(u), h = o.getSearchParams(1, a, d), f = r.default.searchList({
              params: h
            }), i = (0, c.createCancelablePromise)(f), this.setData({
              _tmpSearchRequest: i
            }), e.next = 11, i;
          case 11:
            m = e.sent, this.setData({
              tmpTotal: m && m.Body && m.Body.total || 0
            });
          case 13:
            return e.prev = 13, this.setData({
              _tmpSearchRequest: null
            }), e.finish(13);
          case 16:
          case "end":
            return e.stop()
        }
      }), t, this, [
        [0, , 13, 16]
      ])
    }))), 200, !0)
  }
});