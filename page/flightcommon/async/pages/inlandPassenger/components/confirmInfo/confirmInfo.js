var e = require("../../scripts/utils");
Component({
  properties: {
    source: {
      type: Object,
      value: {}
    },
    passenger: {
      type: Object,
      value: {}
    },
    wkInfo: {
      type: Object,
      value: {}
    },
    memberId: {
      type: [String, Number],
      value: ""
    },
    show: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        if (t) {
          var a = this.data || {},
            i = a.passenger,
            s = a.wkInfo,
            o = a.source,
            r = a.memberId,
            n = (i || {}).cert,
            c = n && (n.certNo.indexOf("I") > -1 || n.certNo.indexOf("O") > -1),
            d = "若姓名、证件号错误将影响登机，请您仔细核对，确保信息与乘机人证件一致";
          c ? d = "您的护照证件号码中含有字母I或O，可能和数字1或0混淆，请您仔细核对，确保信息与乘机证件一致" : i && "add" != i.type && 1 != i.realName && i.hasIdCard && (d = "乘客姓名与历史订单不一致，姓名、证件号有误将无法登机，为了保障您正常出行，请点击【修改】"), this.setData({
            isPassportHasIO: c
          }), o && i && s && e.wuKongEvent(s, {
            actionName: "基本信息弹窗确认",
            actionCode: s.subPageCode + "_25",
            extra: "呈现文案:[" + d + "]^会员ID:[" + r + "]^中文姓名:[" + i.linkerName + "]^英文姓名:[" + i.englishXin + "/" + i.englishMing + "]^性别:[" + i.sex + "]^生日:[" + i.birthday + "]^国籍:[" + i.nationality + "]^证件类型:[" + n.certName + "]^证件号码:[" + n.certNo + "]^证件有效期:[" + n.certActiveTime + "]^手机号:[" + (e.isMobileLimit(i, o) ? "必填" : "选填") + "," + i.mobile + "]"
          })
        }
      }
    }
  },
  data: {
    isPassportHasIO: !1
  },
  methods: {
    close: function(t) {
      this.triggerEvent("close");
      var a = (this.data || {}).wkInfo;
      a && e.wuKongEvent(a, {
        actionName: "信息确认弹窗点击",
        actionCode: a.subPageCode + "_26",
        extra: "操作:[" + ("modify" == t ? "修改" : "保存") + "]"
      })
    },
    modify: function() {
      this.close("modify")
    },
    save: function() {
      this.triggerEvent("save"), this.close("save")
    }
  }
});