Component({
  properties: {},
  data: {
    info: {},
    extendInfo: {},
    insList: [],
    type: 0,
    insuranceType: 0,
    desc: "",
    configTextList: {},
    displayAsIMGText: !1,
    spuCode: ""
  },
  methods: {
    getInsuranceIntroduce: function(e) {
      var n = void 0;
      try {
        n = JSON.parse(e)
      } catch (e) {
        n = null
      }
      return n
    },
    init: function(e) {
      var n = this.data;
      n.desc = e.desc, n.type = e.type, n.insuranceType = e.insuranceType, n.extendInfo = e.extendInfo, n.insuranceIntroduce = null, n.configTextList = wx.tcUtil.get(e, "extendInfo.configTextList") || {}, n.displayAsIMGText = ["9037"].indexOf("" + e.type) > -1, n.spuCode = e.spuCode;
      var t = this.getInsuranceIntroduce(e.extendInfo && e.extendInfo.insuranceIntroduce);
      if (t) {
        if (t.refundRuleDes = (t.refundRuleDes || "").replace(/\@coverage/g, "¥" + e.extendInfo.coverage), t.compensationDes) {
          var i = t.compensationDes,
            o = i.compensationTime,
            s = void 0 === o ? [] : o,
            a = i.refundFee,
            c = void 0 === a ? [] : a,
            p = i.compensationRule,
            r = void 0 === p ? [] : p;
          t.compensationDes.compensationDesTitle && t.compensationDes.compensationDesExample && (t.refundTitle = t.compensationDes.compensationDesTitle + "(" + t.compensationDes.compensationDesExample + ")"), t.refundTable = [];
          for (var d = 0; d < s.length;) t.refundTable.push([s[d], c[d], r[d]]), d++
        }
        n.insuranceIntroduce = t
      }
      this.setData(n), this.explainMask || (this.explainMask = this.selectComponent("#explainMask")), this.explainMask.setConfig({
        showTouchBar: !1,
        title: e.title
      })
    },
    show: function() {
      this.explainMask.showPopMasker()
    },
    failToH5: function(e) {
      var n = "/page/mergeTrain/webapp/h5webview/h5webview?needwrap=0&src=" + encodeURIComponent(e);
      wx.navigateTo({
        url: n
      })
    },
    jump: function(e) {
      var n = e.currentTarget.dataset.src,
        t = void 0 === n ? "" : n;
      if (t) {
        var i = t.split(".").pop().split("?").shift().toLowerCase();
        ["doc", "docx", "xls", "xlsx", "ppt", "pptx", "pdf"].indexOf(i) > -1 ? (wx.showLoading(), wx.downloadFile({
          url: t,
          success: function(e) {
            wx.hideLoading(), wx.openDocument({
              filePath: e.tempFilePath,
              success: function() {},
              fail: function() {
                this.failToH5(t)
              }
            })
          },
          fail: function() {
            wx.hideLoading()
          }
        })) : this.failToH5(t)
      }
    }
  }
});