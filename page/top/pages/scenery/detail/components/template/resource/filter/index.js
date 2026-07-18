require("../../../../../../../../../@babel/runtime/helpers/Arrayincludes"), Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e, t = Object.assign || function(e) {
    for (var t = 1; t < arguments.length; t++) {
      var i = arguments[t];
      for (var r in i) Object.prototype.hasOwnProperty.call(i, r) && (e[r] = i[r])
    }
    return e
  },
  i = require("../../../../../../../utils/util"),
  r = (e = i) && e.__esModule ? e : {
    default: e
  };
exports.default = {
  handleFilterDay: function(e) {
    var i = this;
    if (!this.priceListLoading) {
      var l = e.currentTarget.dataset,
        s = l.item,
        a = l.index,
        n = this.data,
        o = n.beginDay,
        d = n.endDay,
        c = "",
        f = "";
      (s.beginDay !== o || s.endDay !== d) && (c = s.beginDay, f = s.endDay);
      var h = c || r.default.formatDate(new Date),
        u = f && f !== c ? f : r.default.addDate(h, 1),
        b = this.setHotelBeginEndDate(h, u);
      this.stickyTabHeight ? (new Promise((function() {
        i.setData(t({
          beginDay: c,
          endDay: f,
          showPriceListSkeleton: !0,
          isSelectNotFilterDay: !1,
          filterCrowdIds: [],
          filterLabelIds: [],
          filterBenefitIds: [],
          selectedSideBarIndex: 0,
          sideBarScrollHeight: 0,
          tabIndex: 0,
          scrollTop: i.stickyTabHeight,
          activeTabIndex: 0
        }, b), (function() {
          wx.nextTick((function() {
            i.scrollFilterToCenter(a)
          }))
        }))
      })), new Promise((function() {
        i.initDetailPriceList(c, f)
      }))) : Promise.all([new Promise((function() {
        i.setData(t({
          beginDay: c,
          endDay: f,
          showPriceListSkeleton: !0,
          isSelectNotFilterDay: !1,
          filterCrowdIds: [],
          filterLabelIds: [],
          filterBenefitIds: [],
          selectedSideBarIndex: 0,
          sideBarScrollHeight: 0,
          tabIndex: 0,
          activeTabIndex: 0
        }, b), (function() {
          wx.nextTick((function() {
            i.scrollFilterToCenter(a)
          }))
        }))
      })), new Promise((function() {
        i.scrollPriceListToTop(), i.initDetailPriceList(c, f)
      }))])
    }
  },
  handleFilterBenefit: function(e) {
    var t = this;
    if (!this.priceListLoading) {
      var i = e.currentTarget.dataset,
        r = i.item,
        l = i.index,
        s = this.data,
        a = s.filterBenefitIds,
        n = s.filterInfo,
        o = s.bookDayInfo,
        d = a.slice();
      if (d.includes(r.id)) d = d.filter((function(e) {
        return e !== r.id
      }));
      else {
        d.push(r.id), wx.showToast({
          title: "不符合条件的商品已隐藏",
          icon: "none",
          duration: 2e3
        });
        var c = (n.filterDays && n.filterDays.length || 0) + (o.bookDays && o.bookDays.length ? 1 : 0) + l;
        this.scrollFilterToCenter(c)
      }
      this.stickyTabHeight ? this.setData({
        filterBenefitIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0,
        scrollTop: this.stickyTabHeight
      }, (function() {
        t.renderFilterAllPriceList()
      })) : (this.scrollPriceListToTop(), this.setData({
        filterBenefitIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0
      }, (function() {
        t.renderFilterAllPriceList()
      })))
    }
  },
  handleFilterCrowd: function(e) {
    var t = this;
    if (!this.priceListLoading) {
      var i = e.currentTarget.dataset,
        r = i.item,
        l = i.index,
        s = this.data,
        a = s.filterCrowdIds,
        n = s.filterInfo,
        o = s.bookDayInfo,
        d = a.slice();
      if (d.includes(r.crowdId)) d = d.filter((function(e) {
        return e !== r.crowdId
      }));
      else {
        d.push(r.crowdId), wx.showToast({
          title: "不符合条件的商品已隐藏",
          icon: "none",
          duration: 2e3
        });
        var c = (n.filterDays && n.filterDays.length || 0) + (o.bookDays && o.bookDays.length ? 1 : 0) + (n.filterBenefitLabels && n.filterBenefitLabels.length || 0) + l;
        this.scrollFilterToCenter(c)
      }
      this.stickyTabHeight ? this.setData({
        filterCrowdIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0,
        scrollTop: this.stickyTabHeight
      }, (function() {
        t.renderFilterAllPriceList()
      })) : (this.scrollPriceListToTop(), this.setData({
        filterCrowdIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0
      }, (function() {
        t.renderFilterAllPriceList()
      })))
    }
  },
  handleFilterLabel: function(e) {
    var t = this;
    if (!this.priceListLoading) {
      var i = e.currentTarget.dataset,
        r = i.item,
        l = i.index,
        s = this.data,
        a = s.filterLabelIds,
        n = s.filterInfo,
        o = s.bookDayInfo,
        d = a.slice();
      if (d.includes(r.labelId)) d = d.filter((function(e) {
        return e !== r.labelId
      }));
      else {
        d.push(r.labelId), wx.showToast({
          title: "不符合条件的商品已隐藏",
          icon: "none",
          duration: 2e3
        });
        var c = (n.filterDays && n.filterDays.length || 0) + (o.bookDays && o.bookDays.length ? 1 : 0) + (n.filterBenefitLabels && n.filterBenefitLabels.length || 0) + (n.filterCrowds && n.filterCrowds.length || 0) + l;
        this.scrollFilterToCenter(c)
      }
      this.stickyTabHeight ? this.setData({
        filterLabelIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0,
        scrollTop: this.stickyTabHeight
      }, (function() {
        t.renderFilterAllPriceList()
      })) : (this.scrollPriceListToTop(), this.setData({
        filterLabelIds: d,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0
      }, (function() {
        t.renderFilterAllPriceList()
      })))
    }
  },
  scrollFilterToCenter: function(e) {
    var t = this,
      i = this.data.rpx2px;
    wx.createSelectorQuery().selectAll("#resource-filter-item").boundingClientRect((function(r) {
      r && r.length && r[0].left && t.setData({
        filterScrollLeft: r[e].left - r[0].left - 375 * i + r[e].width / 2
      })
    })).exec()
  },
  clearFilter: function() {
    var e = this;
    "" !== this.data.beginDay ? Promise.all([new Promise((function() {
      var i = r.default.formatDate(new Date),
        l = r.default.addDate(i, 1),
        s = e.setHotelBeginEndDate(i, l);
      e.setData(t({
        beginDay: "",
        endDay: "",
        dateSelected: "",
        filterCrowdIds: [],
        filterLabelIds: [],
        filterBenefitIds: [],
        isSelectNotFilterDay: !1,
        selectedSideBarIndex: 0,
        sideBarScrollHeight: 0,
        tabIndex: 0,
        scrollTop: e.stickyTabHeight
      }, s), (function() {
        e.scrollFilterToCenter(0)
      }))
    })), new Promise((function() {
      e.initDetailPriceList()
    }))]) : (this.setData({
      filterCrowdIds: [],
      filterLabelIds: [],
      filterBenefitIds: [],
      selectedSideBarIndex: 0,
      sideBarScrollHeight: 0,
      tabIndex: 0,
      scrollTop: this.stickyTabHeight
    }, (function() {
      e.scrollFilterToCenter(0)
    })), this.renderFilterAllPriceList())
  }
};