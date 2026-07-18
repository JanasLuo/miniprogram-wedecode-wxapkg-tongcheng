Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = require("../../../../../track/eventTrack");
exports.default = {
  afterleaveExplainPop: function() {
    this.daytripExplainPopClose || this.hideDaytripExplainPop(), this.daytripExplainPopClose = !1
  },
  hideDaytripExplainPop: function(a) {
    var t = this,
      i = (a && a.currentTarget && a.currentTarget.dataset || {}).type,
      n = this.data,
      p = n.explainSelectPackageIndex,
      l = n.explainSelectProductIndex,
      s = n.daytripExplainList,
      r = n.cacheExplainSelectPackageIndex,
      d = n.showExplainBookNotesIndex,
      c = n.basicInfo,
      o = n.isHasCart,
      x = n.isAddCart;
    if (r !== p) {
      var u = s[l].packageList[this.data.cacheExplainSelectPackageIndex].packageCode;
      this.setData({
        daytripExplainPopVisible: !1,
        selectedExplainTab: "journey",
        explainCostExpand: !0,
        explainRefundExpand: !1,
        explainUseExpand: !1,
        peopleTypeIndex: 0,
        explainSelectPackageIndex: r,
        explainSelectPackageCode: u
      }, (function() {
        t.getExplainPopInfo()
      }))
    } else this.setData({
      daytripExplainPopVisible: !1,
      selectedExplainTab: "journey",
      explainCostExpand: !0,
      explainRefundExpand: !1,
      explainUseExpand: !1,
      peopleTypeIndex: 0
    });
    this.daytripExplainPopClose = !0, "mask" === i && e.EventTrack.track(100657, {
      sceneryName: c.resourceName,
      isHasCart: o,
      isAddCart: x,
      type: s[d].packageIconType,
      id: s[d].productCode,
      price: s[d].packageList[p].packageTotalPrice,
      action: "空白区域点击关闭"
    })
  },
  handleTabSelect: function(e) {
    var a = e.currentTarget.dataset.tab;
    this.data.selectedExplainTab !== a && this.setData({
      selectedExplainTab: a
    })
  },
  handleOtherExpandClick: function(e) {
    var a = e.currentTarget.dataset.type;
    this.setData(function(e, a, t) {
      return a in e ? Object.defineProperty(e, a, {
        value: t,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : e[a] = t, e
    }({}, a, !this.data[a]), (function() {}))
  },
  changePeopleTypeTab: function(e) {
    var a = e.currentTarget.dataset.index;
    this.setData({
      peopleTypeIndex: a
    })
  },
  showDetailInfoSceneryListFn: function(e) {
    var a = e.currentTarget.dataset.index,
      t = this.data.explainDetail,
      i = t.details;
    i[a].detailsInfoListOpen = !i[a].detailsInfoListOpen, this.setData({
      explainDetail: t
    })
  }
};