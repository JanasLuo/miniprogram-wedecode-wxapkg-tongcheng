exports.__esModule = !0, exports.setHomeCity = function(e) {
  var t = e.tab,
    o = e.isOutLand,
    a = e.cityName,
    r = e.cityId,
    s = e.address,
    d = e.isgat,
    i = void 0 !== d && d;
  if (a && r) {
    var l = (getApp().globalData || {}).hotel || {};
    if (l && l.setCity) {
      var n = {
        tab: t,
        name: a,
        id: r,
        isgat: i,
        isOutLand: o,
        address: s,
        attachment: {
          isOutLand: o
        }
      };
      console.log("🚀 ~ setHomeCity ~ cityParams:", n), l.setCity(n)
    }
  } else console.error("setHomeKeyword 参数错误")
}, exports.setHomeKeyword = function(e) {
  var t = e.placeKeyword,
    o = e.keywords,
    a = e.filterId,
    r = e.filterTypeId,
    s = e.placename,
    d = e.sugActInfo,
    i = e.poiinfo,
    l = e.groupid,
    n = e.groupname,
    y = e.brandtype,
    p = e.hotelbrandids,
    c = (getApp().globalData || {}).hotel || {};
  if (c && c.setHotelKeyWord) {
    var g = {
      name: t,
      areaid: a,
      areatype: r,
      keywords: o,
      placename: s,
      sugActInfo: d,
      poiinfo: i,
      groupid: l,
      groupname: n,
      brandtype: y,
      hotelbrandids: p
    };
    g.areaid && g.areatype && g.keywords && delete g.keywords, console.log("🚀 ~ setHomeKeyword ~ keywordParams:", g), c.setHotelKeyWord(g)
  }
}, exports.clearHomeKeyword = function() {
  var e = (getApp().globalData || {}).hotel || {};
  e && e.setHotelKeyWord && e.setHotelKeyWord("")
};