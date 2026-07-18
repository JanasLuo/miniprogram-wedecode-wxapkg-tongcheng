require("../../../../../../../@babel/runtime/helpers/Arrayincludes");
exports.__esModule = !0;
var t = function() {
  return wx.tn.tsCommon.__importDefault.apply("", arguments)
}(require("./chooseLocation"));
exports.default = Behavior({
  behaviors: [t.default],
  methods: {
    initUserChooseLocation: function() {
      if (0 == +this.data.type) {
        this.setData({
          chooseLocation: !0,
          locationTxt: "指哪住哪"
        })
      }
    },
    userChooseLocation: function(t) {
      return function() {
        return wx.tn.tsCommon.__awaiter.apply("", arguments)
      }(this, void 0, void 0, (function() {
        var e, o, i, a, s, n, r, c, h, l, u, d, m, p, y, f, g, U, C;
        return function() {
          return wx.tn.tsCommon.__generator.apply("", arguments)
        }(this, (function(b) {
          switch (b.label) {
            case 0:
              return e = this.$utils, o = getApp(), i = this.$referer.path, a = i.indexOf("page/home/index") > -1 || "unknown" === i, s = i.indexOf("sky/listmap/index") > -1, n = e.get(o, "globalData.hotel"), r = n.hotelStartDate, c = void 0 === r ? "" : r, h = n.hotelEndDate, l = void 0 === h ? "" : h, this.lookUserChoseWhereUbt && "function" == typeof this.lookUserChoseWhereUbt && this.lookUserChoseWhereUbt(), [4, e.to(this.chooseLocation({
                showPrivacy: !0,
                forceShowPrivacy: !0
              }))];
            case 1:
              return u = b.sent(), d = u[0], (m = u[1]) ? e.get(m, "errMsg").includes("fail cancel") ? ((p = "keyword" === t ? this.kw_event : this.event) && p.commonUserChooseLocation && p.commonUserChooseLocation().provider({
                status: "cancel"
              }), [2]) : ("REJECT_PRIVACY_AUTHORIZATION" === e.get(m, "errorCode") && this.$api.showToast({
                title: "获取定位失败，您可以手动修改当前城市",
                icon: "none",
                mask: !0
              }), [2]) : (y = e.get(d, "isgat", !1), f = e.get(d, "isOutLand", -1), g = e.get(d, "attachment", {}), U = {
                city: d.cityId,
                cityname: encodeURIComponent(d.cityName || ""),
                attachment: g,
                isOutLand: f,
                indate: c,
                outdate: l,
                isUserChooseLocation: !0,
                if: 13e4,
                ch: "wxcitynearby",
                ref: "wxqbh5",
                from: "tc",
                isgat: d.isgat || 0
              }, f > 0 || y || Object.assign(U, {
                areaid: 0,
                areatype: "1045",
                searchType: 2,
                startlat: d.lat,
                startlng: d.lng,
                hotelname: encodeURIComponent(d.address || "")
              }), this.callerUserUbt && "function" == typeof this.callerUserUbt && this.callerUserUbt({
                globalTab: f > 0 ? "国际" : "国内",
                rcity: decodeURIComponent(U.cityname || "") || "",
                rcityid: U.city
              }), a ? this.openHotelPage({
                routerMode: "redirectTo",
                pageName: "List",
                isPreload: !f,
                params: U
              }) : (C = "city" === t, s && this.$api.setStorageSync("map-locationInfo", d), C && this.selectItem && this.selectItem(d), !C && this.jumpBackFireList && this.jumpBackFireList(d)), [2])
          }
        }))
      }))
    }
  }
});