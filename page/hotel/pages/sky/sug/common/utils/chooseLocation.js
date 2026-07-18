var e = function() {
  return wx.tn.tsCommon.__assign.apply("", arguments)
};
exports.__esModule = !0;
wx.tn.regeneratorRuntime;
exports.default = Behavior({
  methods: {
    chooseLocation: function(t) {
      return void 0 === t && (t = {}),
        function() {
          return wx.tn.tsCommon.__awaiter.apply("", arguments)
        }(this, void 0, void 0, (function() {
          var o, i, n, a, s, c, r, l, h, m, u, d, g, y, f, p, L, k, v, w, x, C, N;
          return function() {
            return wx.tn.tsCommon.__generator.apply("", arguments)
          }(this, (function(S) {
            switch (S.label) {
              case 0:
                return o = this.xlog, i = this.$utils, n = this.$api, a = this.$timezoneUtil, s = this.$referer.path, c = null, o("lib", {
                  key: "chooseLocation"
                }), c = setTimeout((function() {
                  o("lib", {
                    key: "chooseTimeout"
                  })
                }), 5e3), [4, i.to(this.checkLocationPermission(e({}, t)))];
              case 1:
                return r = S.sent(), l = r[0], h = r[1], !l || h ? (n.hideLoading(), c && clearTimeout(c), o("lib", {
                  key: "chooseLocationFail",
                  stack: h
                }), [2, Promise.reject(h)]) : (c && clearTimeout(c), n.showLoading({
                  title: "请稍候",
                  mask: !0
                }), m = n.getStorageSync("hotel-location-info") || {}, u = m.lat, d = m.lng, g = m.cityName, y = (this.getCommonCache("commonUserChooseLocation") || {}).cityName, [4, i.to(n.chooseLocation(u && d && g === y ? e({}, t, {
                  latitude: u,
                  longitude: d
                }) : e({}, t)))]);
              case 2:
                return f = S.sent(), p = f[0], (L = f[1]) ? (n.hideLoading(), o("lib", {
                  key: "chooseLocationErr",
                  stack: L
                }), [2, Promise.reject(L)]) : [4, i.to(this.getLocationInfo({
                  locationInfo: e({}, p, {
                    accuracy: -1
                  }),
                  showPrivacy: !0
                }))];
              case 3:
                return k = S.sent(), v = k[0], (w = k[1]) ? (n.hideLoading(), n.showToast({
                  title: "很抱歉,无法支持此位置",
                  icon: "none",
                  duration: 3e3,
                  mask: !0
                }), o("lib", {
                  key: "chooseLocationFail",
                  stack: w
                }), [2, Promise.reject(w)]) : (x = i.get(v, "isgat"), C = "CN" !== i.get(v, "countryCode", "CN"), v.lat = p.latitude || v.lat, v.lng = p.longitude || v.lng, v.address = p.name || p.address || v.address, (!C || x) && n.setStorageSync("hotel-location-info", {
                  lat: v.lat,
                  lng: v.lng,
                  name: v.cityName,
                  cityName: v.cityName,
                  id: v.cityId,
                  address: v.address,
                  fromType: 1,
                  type: 0,
                  timeStamp: a.getTime(Number)
                }), setTimeout((function() {
                  n.hideLoading()
                }), 500), N = e({}, v, {
                  isUserChooseLocation: !0,
                  ref: "citySelectorGeoLocation",
                  dontNavigateBack: s.indexOf("page/home/index") > -1 || "unknown" === s
                }), [2, Promise.resolve(N)])
            }
          }))
        }))
    }
  },
  detached: function() {
    !(this.route && this.route.indexOf("page/hotel/pages/common/") > -1) && this.$api.removeStorageSync("hotel-location-info")
  }
});