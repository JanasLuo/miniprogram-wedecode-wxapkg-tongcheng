var e, t = require("../../../../mergeTraincommon/script/tUtil.js"),
  a = ((e = t) && e.__esModule, require("../../../../traincommon/script/tUtil"));
Component({
  properties: {
    pageNameCode: {
      type: String,
      value: "",
      observer: function(e, t) {
        e && t && e != t && this.setIsAgreementByCache()
      }
    },
    loveCare: Boolean
  },
  data: {
    checked: !0,
    isShowBubble: !1
  },
  attached: function() {
    this.setIsAgreementByCache()
  },
  methods: {
    setIsAgreementByCache: function() {
      if ("4" == this.data.pageNameCode) return this.setData({
        checked: !1
      }), void this.notifyParent();
      var e = a.getStorage("train_agreement_status");
      return e ? 2 == e ? (this.setData({
        checked: !0
      }), this.notifyParent(), void this.setBubbleShow()) : void(3 == e && (this.setData({
        checked: !1
      }), this.notifyParent(), this.setBubbleShow())) : void this.setAgreementAndCache(!0, 2)
    },
    notifyParent: function() {
      this.triggerEvent("agreementChange", {
        checked: this.data.checked
      })
    },
    setAgreementAndCache: function(e, t) {
      this.setData({
        checked: e
      }), wx.setStorage({
        key: "train_agreement_status",
        data: t
      }), this.notifyParent(), this.setBubbleShow()
    },
    agreementChange: function() {
      var e = this.data.checked;
      this.setData({
        checked: !e
      }), wx.setStorage({
        key: "train_agreement_status",
        data: this.data.checked ? 2 : 3
      }), this.notifyParent(this.data.checked ? 1 : 0), this.setBubbleShow()
    },
    setBubbleShow: function() {
      var e = this.data.pageNameCode,
        t = this.data.checked,
        a = this.data.isShowBubble;
      return ("2" == e || "3" == e || "4" == e) && t && a ? void this.setData({
        isShowBubble: !1
      }) : void("1" == e && this.setData({
        isShowBubble: !t
      }))
    },
    showBubble: function(e) {
      var t = this,
        a = this.data.pageNameCode,
        i = this.data.isShowBubble;
      if ("4" == a) {
        var n = this.selectComponent("#agreementModal");
        n && n.show({
          type: "B",
          isSlot: !0,
          title: "同意认证协议",
          button: [{
            type: "cancel",
            text: "取消",
            fn: function() {
              e && e(0)
            }
          }, {
            text: "确认",
            fn: function() {
              t.data.checked || t.agreementChange(), e && e(1)
            }
          }]
        })
      }
      if ("2" == a || "3" == a || "4" == a) {
        if (i) return;
        this.setData({
          isShowBubble: !0
        });
        var o = setTimeout((function() {
          clearTimeout(o), t.data.isShowBubble && t.setData({
            isShowBubble: !1
          })
        }), 5e3)
      }
    },
    bottomLink: function(e) {
      if ("know" == e.currentTarget.id) {
        wx.navigateTo({
          url: "/page/home/webview/webview?src=" + encodeURIComponent("https://wx.17u.cn/hcpzt/vitamin/instructions/tc?type=pq")
        })
      } else {
        var t = e.currentTarget.id,
          a = "https://train.17u.cn/universal-wx/wx/#/",
          i = {
            server: "https://livechat.ly.com/out/chat?ProductId=9&SourceType=16&PageId=9011&FPage=" + encodeURIComponent("https://wx.17u.cn/train/trainbook.html"),
            rule: a + "protocol?noClose=1",
            rule12306: a + "protocol12306?noClose=1"
          },
          n = function(e) {
            return i[e]
          }(t),
          o = "/page/home/webview/webview?needwrap=1&isSocket=TravelTrainH5&src=" + encodeURIComponent(n);
        this.setPointForLink(t), wx.navigateTo({
          url: o
        })
      }
    },
    setPointForLink: function(e) {
      var t = this.data.pageNameCode,
        i = "";
      return "1" == t && (i = "tianxieye"), ("2" == t || "3" == t || "4" == t) && (i = ""), "server" == e ? void a.pushEvent(i + "-zixunkefu") : void("know" == e && a.pushEvent(i + "-goupiaoxuzhi"))
    }
  }
});