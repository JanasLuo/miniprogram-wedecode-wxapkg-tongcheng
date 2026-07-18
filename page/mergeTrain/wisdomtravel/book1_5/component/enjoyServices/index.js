require("../../../../../../@babel/runtime/helpers/Arrayincludes");
var e = require("../../../common/js/util"),
  t = require("../../../../../mergeTraincommon/script/tUtil");
Component({
  properties: {
    tt: {
      type: Number,
      value: 1
    },
    sts: {
      type: Array,
      value: [],
      observer: function(e, t) {
        e && e.length > 0 && this.init()
      }
    },
    HUTC: {
      type: Boolean,
      value: !1
    },
    transferType: {
      type: String,
      value: ""
    },
    ffNewHead: {
      type: Boolean,
      value: !1
    },
    showArrow: {
      type: Boolean,
      value: !0
    },
    trafficInfos: {
      type: Array,
      value: [],
      observer: function(e, t) {
        console.log("newVal", e)
      }
    },
    tfTransferVip: {
      type: Boolean,
      value: !1
    },
    hasFlightChangeFreeRefund: {
      type: Boolean,
      value: !1,
      observer: function(e, t) {
        e && this.init(!0)
      }
    },
    enjoyText: {
      type: String,
      value: ""
    },
    enjoyTitle: {
      type: Array,
      value: []
    },
    kongkongB15service: Boolean
  },
  data: {
    enjoyList: [],
    enjoyClass: "",
    enjoyTitleList: []
  },
  attached: function() {},
  methods: {
    init: function(i) {
      var n = this.data,
        o = n.sts,
        a = n.transferType,
        r = (n.hasFlightChangeFreeRefund, n.kongkongB15service),
        s = n.trafficInfos,
        c = void 0 === s ? [] : s,
        y = n.enjoyText,
        l = [];
      i && "FF" == a && (l = [{
        auxRevenueSkuCode: "",
        serviceDesc: ["当前航班为中转航班，不支持单退、跨程使用。若其中一程发生航班延误或取消，未使用的另一程可享有航班退改保护一次（具体以航司政策为准。）"],
        serviceId: "",
        serviceName: r ? "中转保障：航变免费退改" : "航变免费退改：航班延误或取消，免费退改",
        serviceType: ""
      }]);
      var f = l.concat(o),
        v = this.data.enjoyTitle || [];
      if (l.length && this.data.enjoyTitle && this.data.enjoyTitle.length && (v = l.map((function(e) {
          return e.serviceName
        })).concat(this.data.enjoyTitle)), f && f.length && "FF" == a && (t.pushEvent("hxwx-new-zxxz-flight-zzzxfw-show"), t.pushEvent("book1.5_空空页面", {
          dcity: c[0].fromCity,
          acity: c[1].toCity,
          zzcity: c[0].toCity,
          flytime: (0, e.intMToHM)((0, e.timeDiff)(c[0].fromDateTime, c[1].toDateTime)),
          zztime: (0, e.intMToHM)((0, e.timeDiff)(c[0].toDateTime, c[1].fromDateTime)),
          serviceContent: y + "/" + v.join(",")
        }, "中转专享服务条曝光", "xcx_1"), this.setData({
          enjoyList: f.splice(0, 4),
          enjoyTitleList: v
        })), f && f.length && ["FT", "TF", "IT", "TI"].includes(a)) {
        this.setData({
          enjoyList: f,
          enjoyTitleList: v
        });
        var u = [];
        f.forEach((function(e) {
          u.push(e.td)
        })), t.pushEvent("hxwx-new-zxxz-flight-zzzxfw-show", {
          serviceName: u
        })
      }
    },
    showEnjoyDetail: function() {
      var i = this.data,
        n = i.sts,
        o = i.transferType,
        a = i.hasFlightChangeFreeRefund,
        r = i.kongkongB15service,
        s = i.trafficInfos,
        c = void 0 === s ? [] : s,
        y = i.enjoyText,
        l = i.enjoyTitleList,
        f = void 0 === l ? [] : l,
        v = [];
      a && "FF" == o && (v = [{
        auxRevenueSkuCode: "",
        serviceDesc: ["当前航班为中转航班，不支持单退、跨程使用。若其中一程发生航班延误或取消，未使用的另一程可享有航班退改保护一次（具体以航司政策为准。）"],
        serviceId: "",
        serviceName: r ? "中转保障：航变免费退改" : "航变免费退改：航班延误或取消，免费退改",
        serviceTitle: "航变免费退改",
        serviceType: ""
      }]);
      var u = v.concat(n);
      u.map((function(e) {
        return e.serviceName
      })), t.pushEvent("book1.5_空空页面", {
        dcity: c[0].fromCity,
        acity: c[1].toCity,
        zzcity: c[0].toCity,
        flytime: (0, e.intMToHM)((0, e.timeDiff)(c[0].fromDateTime, c[1].toDateTime)),
        zztime: (0, e.intMToHM)((0, e.timeDiff)(c[0].toDateTime, c[1].fromDateTime)),
        serviceContent: y + "/" + f.join(",")
      }, "中转专享服务条点击", "xcx_1"), this.triggerEvent("show-enjoy-detail", {
        enjoyList: u
      })
    }
  }
});