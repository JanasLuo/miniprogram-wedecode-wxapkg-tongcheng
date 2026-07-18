var t = require("../../util/index"),
  e = (require("../../../../../util/userInfo"), !1);
Component({
  properties: {
    titleInfo: {
      type: Object,
      value: {
        title: "里程积分兑权益",
        sub: "",
        subUrl: ""
      }
    },
    load: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        console.log(t), this.getGoodsList()
      }
    },
    refid: {
      type: String,
      value: ""
    },
    cCode: {
      type: String,
      value: ""
    },
    zoneId: {
      type: Number,
      value: 0
    },
    mileage: {
      type: Number,
      value: 0
    }
  },
  data: {
    skuList: [],
    pageNum: -1
  },
  lifetimes: {
    attached: function() {
      this.getGoodsList()
    }
  },
  methods: {
    getGoodsList: function() {
      var a = this;
      this.data.isOver || e || (e = !0, (0, t.ajax)({
        url: "shop/queryShopProduct",
        method: "post",
        data: {
          channelCode: this.data.cCode,
          zoneId: this.data.zoneId,
          refId: this.data.refid,
          pageNum: this.data.pageNum + 1,
          pageSize: 10
        }
      }).then((function(o) {
        var i = wx.tcUtil.get(o, "data.data.skuList", []),
          s = wx.tcUtil.get(o, "data.data.pageInfo.pageNum", a.data.pageNum),
          n = wx.tcUtil.get(o, "data.data.pageInfo.totalPages", 0);
        a.setData({
          skuList: a.data.skuList.concat(i),
          pageNum: s,
          isOver: s == n - 1
        }), e = !1;
        var d = a.createIntersectionObserver();
        d.relativeToViewport({
          bottom: -100
        }).observe(".goods", (function(e) {
          d.disconnect(), t.vm.ev("里程兑权益^里程资源", "", "显示")
        }))
      })).catch((function(t) {
        e = !1
      })))
    },
    goDetail: function(e) {
      console.log(e);
      var a = e.currentTarget.dataset.idx,
        o = this.data.skuList[a];
      (0, t.go)(o.baseInfo.skuDetailUrl), t.vm.ev("里程兑权益^里程资源", "资源信息：".concat(o.baseInfo.title, "_").concat(o.baseInfo.skuId), "")
    },
    goMileage: function() {
      (0, t.go)("/page/home/mallassist/mallhome/mall?wxrefid=1937365873&needBack=1"), t.vm.ev("里程余额", "", "")
    }
  }
});