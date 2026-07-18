function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
var e = Object.assign || function(t) {
    for (var e = 1; e < arguments.length; e++) {
      var r = arguments[e];
      for (var i in r) Object.prototype.hasOwnProperty.call(r, i) && (t[i] = r[i])
    }
    return t
  },
  r = require("../../../../fcommon/scripts/storage"),
  i = t(require("../../../../fcommon/scripts/state")),
  a = t(require("../../book1Common")),
  s = {
    1: "出发时间",
    2: "航空公司",
    3: "舱位",
    4: "出发机场",
    5: "到达机场",
    6: "中转城市",
    7: "航班偏好",
    8: "常用筛选",
    9: "出发车站",
    10: "到达车站",
    11: "分时段占用"
  };
module.exports = {
  tabAction: function(t) {
    var e = t.currentTarget.dataset,
      r = e.type,
      i = e.order,
      a = e.checked;
    if ("intelligence" === r && a) return !1;
    switch (r) {
      case "filter":
        this.showFilter();
        break;
      case "price":
      case "time":
      case "intelligence":
        this.processSort(r, i);
        break;
      case "reserve":
        this.jumpReserve();
        break;
      case "train":
        this.showTrainBox()
    }
  },
  showFilter: function() {
    var t = this.data,
      e = t.bottomFilter,
      r = t.searchParams,
      i = t.justDirect,
      a = t.noSharing,
      s = t.logoV;
    this.$setData({
      actionSheet: {
        show: !0,
        name: "slot",
        contentStyle: ";padding:0;",
        tName: "filterLayer",
        tData: {
          bottomFilter: e,
          searchParams: r,
          justDirect: i,
          noSharing: a,
          logoV: s,
          noDirectKkToDirect: this.data.noDirectKkToDirect
        }
      }
    }), this.onClickFilterBtn()
  },
  processSort: function(t, e) {
    var i = this.data.sortParams;
    i.type == t ? i.order = e || ("asc" === i.order ? "desc" : "asc") : i.order = e || "asc";
    var a = {
      type: t,
      order: i.order,
      hasFilter: i.hasFilter,
      reserved: i.reserved,
      def: i.def
    };
    i.trainFlight && (a.trainFlight = i.trainFlight), this.$setData({
      sortParams: a
    });
    try {
      wx.tcfw.setStorageSync(r.STORAGE_KEY.tc_flight_ptime_sort, JSON.stringify(a))
    } catch (t) {}
    this.renderFilterAndSort({
      isSort: !0
    }), this.htTrackB1(24, {
      sortParams: i,
      params: a,
      flightNum: this.data.flightNum
    })
  },
  jumpReserve: function() {
    var t = this.data,
      e = t.sortParams.reserved,
      r = void 0 !== e && e,
      i = t.searchParams,
      a = i.fromCity,
      s = i.date,
      o = i.toCity,
      c = i.fromCode,
      n = i.toCode,
      h = i.fromcitycode,
      l = i.tocitycode,
      d = "https://wx.17u.cn/reservation/" + (r ? "list" : ""),
      f = r ? {} : {
        ocn: a,
        occ: c || h,
        oac: c || h,
        oct: 0,
        dcn: o,
        dcc: n || l,
        dac: n || l,
        dct: 0,
        fromdate: s,
        enddate: ""
      };
    this.backPage = "reservePage", this.jump.jumpH5Page(d, f), this.htTrackB1(27, {
      reserved: r
    }), this.htTrackB1wb(325)
  },
  showTrainBox: function() {
    var t = this.data,
      r = t.searchParams,
      i = t.nearData,
      a = void 0 === i ? {} : i,
      s = r.nearType,
      o = r.nearCity,
      c = r.date,
      n = r.dcn,
      h = r.acn,
      l = "" + ("NO" == s ? o + "-" + n : h + "-" + o) + wx.tcDate(c).format("MM月DD日") + "车次信息",
      d = "数据更新于" + wx.tcDate().format("YYYY-MM-DD HH:mm:ss");
    this.$setData({
      actionSheet: {
        show: !0,
        name: "slot",
        tName: "nearTrainNotice",
        tData: e({
          title: l,
          subTitle: d,
          checkIndex: 0
        }, a)
      }
    })
  },
  filterLoadTrack: function() {
    this.htTrackB1(97, this.getCheckFilter(1))
  },
  onHideFilter: function() {
    this.closeAs(), this.filterOpeTrack(!1)
  },
  onSaveFilter: function(t) {
    this.getFilterData(t), this.closeAs(1), this.filterOpeTrack(!0)
  },
  filterOpeTrack: function(t) {
    this.htTrackB1wb(98, {
      initFilterInfo: this.initFilterInfo,
      currentFilter: this.getCheckFilter(),
      check: t
    })
  },
  onClickFilterBtn: function() {
    this.htTrackB1(99)
  },
  clickJustDirect: function(t) {
    var e = t.currentTarget.dataset.checked;
    this.htTrackB1(100, {
      checked: e
    })
  },
  onClearFilter: function() {
    this.htTrackB1(101)
  },
  getCheckFilter: function(t) {
    var e = this.data,
      r = e.bottomFilter.checks,
      i = e.listModel.filterNum,
      a = r.map((function(t) {
        return s[t.ft] + "_" + t.fd
      })).join(",");
    return t && (this.initFilterInfo = a), a + "^航班数:[" + i + "]"
  },
  bubbleClick: function(t) {
    "filter" === t.currentTarget.dataset.type && (i.default.showFilterBubble = !1, this.$setData({
      "footerExtra.showFilterBubbleAnimation": !0,
      "footerExtra.showFilterBubble": !1
    }))
  },
  emptyFnCall: function() {},
  onDirectClick: function() {
    var t = this.data,
      e = t.justDirect,
      r = t.bottomFilter,
      i = e,
      s = {
        bottomFilter: r = a.default.linkageOther({
          bottomFilter: r,
          ft: 7,
          fc: 5,
          name: "flightPrefer",
          itemChecked: !i
        })
      };
    s.justDirect = !i, this.$setData(s), this.getFilterToast({
      detail: {
        bottomFilter: r
      }
    }), this.getFilterData({
      detail: {
        bottomFilter: r
      }
    }), this.clickJustDirect({
      currentTarget: {
        dataset: {
          checked: e
        }
      }
    })
  }
};