Component({
  properties: {
    visible: Boolean,
    closeOnClickOverlay: Boolean,
    cancelColor: String,
    tipIconVisible: Boolean,
    zIndex: Number,
    closeIconVisible: {
      type: Boolean,
      value: !0
    },
    popShelf: {
      type: Object,
      value: {},
      observer: function(e) {
        var n, t = (e && e.configTextList || {}).salePointSummary,
          r = (e && e || []).products;
        n = Array.isArray(t) ? t.map((function(e) {
          return e.text
        })) : t && t.split("<br/>");
        var i = 0,
          o = "";
        if (r && r.length) {
          r.map((function(e) {
            i += e.salePrice
          }));
          var s = r.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 1 == e.segmentIndex
              }))
            })),
            a = r.some((function(e) {
              return e.segmentKeys && e.segmentKeys.some((function(e) {
                return 2 == e.segmentIndex
              }))
            })),
            c = (r && r[0]).segmentKeys,
            l = (c && c[0] || "0").segmentIndex;
          o = s && a ? "(共两程)" : l ? "(第" + l + "程)" : ""
        }
        this.setData({
          salePointSummaryArr: n,
          subPTitle: o,
          salePrice: i
        })
      }
    },
    transferType: {
      type: String,
      value: "",
      observer: function(e) {
        if ("FF" == e) {
          var n;
          n = {
            noborder: !0,
            fixedLeft: !0,
            btnContainerStyle: "padding: 0 50rpx 40rpx 50rpx;height:130rpx;",
            containerStyle: "width:610rpx;"
          }, this.setData({
            extendConfig: n
          })
        }
      }
    }
  },
  data: {
    salePointSummaryArr: [],
    extendConfig: {},
    salePrice: 0,
    subTitle: ""
  },
  methods: {
    handleClose: function() {
      this.setData({
        visible: !1
      })
    },
    handleConfirm: function() {
      this.triggerEvent("confirm")
    },
    handleCancel: function() {
      this.triggerEvent("cancel")
    },
    clickTipIcon: function(e) {
      this.triggerEvent("clickTipIcon", e.currentTarget.dataset)
    }
  }
});