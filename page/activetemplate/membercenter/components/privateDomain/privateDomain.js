var e = require("../../util/index"),
  t = (e.ajax, e.go, e.vm),
  i = (e.showToast, null);
Component({
  properties: {
    isEliteIndex: {
      type: Boolean,
      value: !1
    },
    pageName: {
      type: String,
      value: ""
    },
    home: {
      type: Object,
      value: {}
    },
    wxrefid: {
      type: String,
      value: ""
    },
    cat: {
      type: String,
      value: "等级会员中心"
    }
  },
  lifetimes: {
    attached: function() {
      this.properties.isEliteIndex && (t.evVal = "^当前业务载体：MSBC241113dfe0e479c70d41699a1389fef903b736_黑卡会员^等级会员当前等级：黑卡^等级分：".concat(this.properties.home.gradeScore, "^")), t.wxrefid = this.properties.wxrefid
    }
  },
  data: {
    isBindBoth: !1,
    iconUrlCenter: "https://file.40017.cn/img140017cnproduct/touch/pushcode/memberpromax/center/"
  },
  methods: {
    getInfo: function(e) {
      console.log("回调信息", e.detail), t.evD("".concat(this.properties.pageName, "^会员等级^黑卡私域组件和电话入口"), "", "".concat(this.properties.cat), "显示");
      var o = e.detail,
        a = !(!o.isAdded || !o.userId);
      i = this.selectComponent("#private-domain-cid"), a && i && i.close(), this.setData({
        butlerInfo: o,
        showButler: !0,
        isBindBoth: a
      }), this.triggerEvent("isAddBind", a)
    },
    sendInfo: function(e) {
      console.log("sendInfo", e.detail), e.detail, t.evD("".concat(this.properties.pageName, "^会员等级^黑卡私域组件入口"), "", "".concat(this.properties.cat), "点击"), t.evD("".concat(this.properties.pageName, "^会员等级^黑卡私域组件入口"), "加粉状态：" + (this.data.isBindBoth ? "已加粉" : "未加粉"), "".concat(this.properties.cat), "点击")
    },
    goButlerPhone: function() {
      t.evD("".concat(this.properties.pageName, "^会员等级^黑卡电话入口"), "", "".concat(this.properties.cat), "点击");
      var e = "95711";
      /^[0-9]+$/.test(e) && wx.makePhoneCall({
        phoneNumber: e
      })
    }
  }
});