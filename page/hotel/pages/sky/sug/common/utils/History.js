exports.__esModule = !0, exports.STORAGE_KEY = "hotel_city_history_inner", exports.STORAGE_OUTSIDE_KEY = "hotel_city_history_outside_20230907";
var t = require("../../../../hotelfw/js/utils/getcitytype").getCityType,
  e = function() {
    function e(t, e) {
      void 0 === e && (e = 0), this.component = t || wx.tn.getShadowInstance(), this.type = e, this.isGAT = t.isGAT
    }
    return e.prototype.set = function(t) {
      this.setHotel(t)
    }, e.prototype.setHotel = function(e) {
      var i = this.component.$utils,
        n = (this.component.data || {}).con,
        o = i.get(e, "cityId", ""),
        r = i.get(e, "cityName", ""),
        s = i.get(e, "isNear", !1),
        c = i.get(n, "history.list", []).some((function(t) {
          return t.cityId === o
        }));
      if (o && r && !c && !s) {
        var a = t(o);
        this.component.saveCitySearchHistory({
          region_id: o,
          region_type: a,
          region_name: r
        })
      }
    }, e.prototype.get = function(t) {
      return function() {
        return wx.tn.tsCommon.__awaiter.apply("", arguments)
      }(this, void 0, void 0, (function() {
        var e, i, n, o;
        return function() {
          return wx.tn.tsCommon.__generator.apply("", arguments)
        }(this, (function(r) {
          switch (r.label) {
            case 0:
              return e = (this.component.data || {}).tabId, i = void 0 === e ? 0 : e, [4, this.component.getCitySearchHistory({
                region_type: this.dealRegionId(i)
              })];
            case 1:
              return n = r.sent(), o = this.dealCityNameAndNumber(n), "function" == typeof t && t.call(this, o), [2, o]
          }
        }))
      }))
    }, e.prototype.clear = function(t) {
      this.component.delCitySearchHistory({
        region_type: this.dealRegionId(t)
      })
    }, e.prototype.cityNameFilter = function(t) {
      if (t) {
        t.map((function(t) {
          Object.keys(t).map((function(e) {
            "cityName" === e && (t[e] = t[e].replace("市", ""))
          }))
        }));
        var e = this;
        t = t.filter((function(t) {
          return !e.isGAT(String(t.cityId), "") && t ? (e.isGAT("", t.cityName) && !t.isOutLand && (t.isOutLand = 1), t) : void 0
        }))
      }
      return t
    }, e.prototype.getHistoryType = function() {
      return this.type
    }, e.prototype.dealCityNameAndNumber = function(t) {
      return t ? t.slice(0, 8) : []
    }, e.prototype.dealRegionId = function(t) {
      return {
        0: 0,
        1: 2,
        2: 0
      } [t]
    }, e
  }();
exports.default = e;