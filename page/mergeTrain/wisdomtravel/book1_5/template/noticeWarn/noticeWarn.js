Object.defineProperty(exports, "__esModule", {
  value: !0
});
require("../../../common/js/storage");
var t = require("../../../common/js/util");
exports.default = {
  noticeInit: function(t, i) {
    this.setData({
      concactNoticeTitleList: [{
        active: !1,
        mainTitle: "疫情公告"
      }, {
        active: !1,
        mainTitle: "公告"
      }]
    }), this.noticeFn = i || null;
    var e = [],
      a = [],
      n = [];
    this.data.epidemicNoticeInfos && this.data.epidemicNoticeInfos.length > 0 && (e = ["疫情公告"]), this.data.noticeDataItemList && this.data.noticeDataItemList.length > 0 && (a = this.data.noticeDataItemList.map((function(t) {
      return t.title
    }))), this.data.flightNoticeList && this.data.flightNoticeList.length > 0 && (n = ["航司公告"]);
    var s = a.concat(e, n);
    this.setData({
      concactArr: s
    }), Array.isArray(this.data.noticeDataItemList) && Array.isArray(this.data.epidemicNoticeInfos) && Array.isArray(this.data.flightNoticeList) && (this.data.noticeDataItemList.length > 0 && 0 == this.data.epidemicNoticeInfos.length && 0 == this.data.flightNoticeList.length ? this.data.mainTitle = this.data.noticeDataItemList[0].title : 0 == this.data.noticeDataItemList.length && this.data.epidemicNoticeInfos.length > 0 && 0 == this.data.flightNoticeList.length ? this.data.mainTitle = "疫情公告" : 0 == this.data.noticeDataItemList.length && 0 == this.data.epidemicNoticeInfos.length && this.data.flightNoticeList.length > 0 && (this.data.mainTitle = "航司公告"))
  },
  getTitleLs: function(t, i) {
    return t.length ? t.map((function(t) {
      return t.t || t.title
    })).join("、") : i.length ? this.getFrTitleLs(i) : void 0
  },
  getFrTitleLs: function(t) {
    var i = [];
    return t.forEach((function(t) {
      i = i.concat(t.list || [])
    })), i.map((function(t) {
      return t.t || t.title
    })).join("、")
  },
  jumpPdfAction: function(i) {
    var e = i.currentTarget.dataset.url || "";
    e && (0, t.downloadFileAction)(e)
  },
  closeNoticePopAction: function(t) {
    var i = t.currentTarget.dataset.list;
    this.getFrTitleLs(i), this.closeActionSheet(t)
  }
};