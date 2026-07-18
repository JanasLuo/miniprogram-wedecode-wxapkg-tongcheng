Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.default = {
  openNoticeAndWarnTips: function(t) {
    this.$setData({
      haveStrongWarn: !0,
      "noticeConfig.showTips": !1
    });
    var e = t.currentTarget.dataset || {},
      a = e.pageName,
      r = void 0 === a ? "" : a,
      o = e.list,
      i = "点击:[" + ((void 0 === o ? [] : o).map((function(t) {
        return t.nd
      })) || "") + "]";
    "book15" === r && this.b15TrackEnter && this.b15TrackEnter("track_3_1", "2", {
      ext: i
    }), "book2" === r && this.b2TrackEntry && this.b2TrackEntry("3_63", "2", i)
  },
  showNoticeDetail: function(t) {
    var e = t.currentTarget.dataset.list;
    this.$setData({
      asOne: {
        show: !0,
        name: "行程提醒",
        tName: "noticeBookLayer",
        dragClose: !0,
        tData: {
          list: e
        }
      }
    }), this.popOtherNoticeTrack && this.popOtherNoticeTrack(e)
  }
};