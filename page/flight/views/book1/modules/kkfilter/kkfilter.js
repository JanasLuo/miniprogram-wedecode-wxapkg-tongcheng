function t(t) {
  return t && t.__esModule ? t : {
    default: t
  }
}
Object.defineProperty(exports, "__esModule", {
  value: !0
});
var e = t(require("../../../../fcommon/scripts/utils")),
  r = t(require("../../book1Common"));
exports.default = Behavior({
  data: {
    transferFilters: []
  },
  methods: {
    transferFilterClick: function(t) {
      var a = t.detail.dataset || t.currentTarget.dataset,
        i = a.fc,
        s = a.index;
      if (wx.tcUtil.get(this.data, "transferFilters[" + s + "]")) {
        this.data.transferFilters[s].checked = !this.data.transferFilters[s].checked;
        var l = e.default.clone(this.data.bottomFilter);
        l = r.default.linkageOther({
          bottomFilter: l,
          ft: 6,
          fc: i,
          name: "transCitys",
          itemChecked: this.data.transferFilters[s].checked
        }), this.getFilterData({
          detail: {
            bottomFilter: l,
            from: "transferFilterClick"
          }
        }), this.htTrackB1wb(35, {
          kkFilters: this.data.kkNewSerFilter.kkFilters,
          isNew: "1",
          ac: 4,
          transferCities: this.data.transferFilters
        })
      }
    },
    bottomLinkTransferFilter: function(t) {
      var e = t || this.data.transferFilters || [],
        r = wx.tcUtil.get(this.data, "bottomFilter.checks", []);
      e.length && e.forEach((function(t) {
        t.checked = r.find((function(e) {
          return 6 == e.ft && e.fc == t.fc
        }))
      })), this.$setData({
        transferFilters: e
      })
    }
  }
});