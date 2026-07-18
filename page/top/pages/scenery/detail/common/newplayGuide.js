function e(e) {
  return e && e.__esModule ? e : {
    default: e
  }
}
e(require("../../../../utils/track"));
var t = e(require("../../../../utils/navigation")),
  a = e(require("../../../../utils/api")),
  i = require("../../../../utils/config").mobile,
  r = require("../../../../utils/page"),
  s = require("../../../../utils/index").setImageSize;
module.exports = {
  initPlayGuide: function() {
    var e = this,
      t = {
        ProjectId: this.data.sceneryId,
        clientType: 1
      };
    a.default.getPlayGuide({
      params: t
    }, (function(t) {
      var a = t.Body && t.Body.List || [];
      a && a.length && (a.map((function(e) {
        var t = e.PlayPics.split(",")[0];
        e.PlayPics = s(t, "", "-1")
      })), e.setData({
        playGuideList: a
      }), e.trackData(r.getCurrentPageUrlWithArgs(), 2003, "游玩指南曝光", "^traveltips^操作:曝光^位置:" + (1 == e.data.sceneryInfo.IsTopPlay ? "置顶" : "不置顶") + "^目的地城市id:" + (e.data.sceneryInfo.CityId || "") + "^定位城市id:" + (e.data.locationData.Id || "") + "^景点id:" + e.data.sceneryId + "^景点名称:" + e.data.sceneryInfo.SceneryName + "^", "", "景点详情页"))
    }))
  },
  getDetailsc: function() {
    var e = this,
      t = {
        params: {
          sceneryId: this.data.sceneryId
        }
      };
    return new Promise((function(i, r) {
      a.default.getDetailsc(t, (function(t) {
        var a = {
          des: "",
          title: "",
          imglist: []
        };
        if (t && 1 == t.IsSucess && t.Body && t.Body.length) {
          var r = t.Body || [],
            n = [];
          r.map((function(e) {
            e.Description = e.Description && e.Description.replace(/\<img /, '<img style="width: 100%"') || "", !a.des && e.Description && (a.des = e.Description, !a.title && e.ParagraphTitle && (a.title = e.ParagraphTitle)), e.PicUrl && n.length < 2 && n.push(e.PicUrl)
          }));
          var d = [];
          if (n && n.length) {
            var c = n.length > 1 ? "347x220" : "702x300";
            n.map((function(e) {
              d.push(s(e, c))
            }))
          }
          a.imglist = d, e.setData({
            sceneryIntoObj: a,
            sceneryIntroList: r
          }, (function() {
            e.playGuideLoaded = !0, e.getTabItemNum()
          })), i(t || "")
        } else i(""), e.playGuideLoaded = !0, e.getTabItemNum()
      }))
    }))
  },
  gotoPlayGuild: function(e) {
    var a = "https://m.ly.com/scenery_1/playGuide/?sceneryId=" + this.data.sceneryId + "&spm=34.44968.44980.0&refid=&from=";
    t.default.go({
      url: "/page/home/webview/webview?src=" + encodeURIComponent(a)
    }), "head" == e.currentTarget.dataset.type && this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "游玩指南查看全部顶部", "^游玩指南查看全部顶部^位置:" + (1 == this.data.sceneryInfo.IsTopPlay ? "置顶" : "不置顶") + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页"), "foot" == e.currentTarget.dataset.type && this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "游玩指南查看全部尾部", "^游玩指南查看全部尾部^位置:" + (1 == this.data.sceneryInfo.IsTopPlay ? "置顶" : "不置顶") + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页"), this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "游玩指南查看全部点击", "^游玩指南查看全部^位置：" + (1 == this.data.sceneryInfo.IsTopPlay ? "置顶" : "不置顶") + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
  },
  jumpPoi: function(e) {
    var a = encodeURIComponent(i + "scenery_1/detailPoi?ProjectId=" + this.data.sceneryId + "&Id=" + e.currentTarget.dataset.id + "&spm=" + this.data.spm + "&refid=" + this.data.refid + "&from=" + this.data.from);
    t.default.go({
      url: "/page/home/webview/webview?src=" + a
    }), this.trackData(r.getCurrentPageUrlWithArgs(), 2003, "游玩指南点击", "^traceltips^位置：" + (1 == this.data.IsTopPlay ? "置顶" : "不置顶") + "^景点id:" + this.data.sceneryId + "^景点名称:" + this.data.sceneryInfo.SceneryName + "^", "", "景点详情页")
  }
};