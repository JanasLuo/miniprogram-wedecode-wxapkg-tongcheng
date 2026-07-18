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
    isShowPreOrderBar: {
      type: Boolean,
      value: !1
    },
    show: {
      type: Boolean,
      value: !1,
      observer: function(t) {
        if (t) {
          var i = this.data || {},
            s = i.passenger,
            n = i.wkInfo,
            a = i.source,
            r = i.memberId,
            o = (s || {}).currentListNos,
            c = !1;
          if (o && o.length && !e.isPreOrderState({
              pass: s,
              source: a
            })) {
            var l = o.find((function(e) {
              return 2 == e.certType
            }));
            if (l && l.certNo) {
              var u = l.certNo;
              c = u.indexOf("I") > -1 || u.indexOf("O") > -1
            }
          }
          var g = c ? "您的护照证件号码中含有字母I或O，可能和数字1或0混淆，请您仔细核对，确保信息与乘机人证件一致" : "姓名顺序、拼写错误、证件号错误将影响登机，请您仔细核对，确保信息与乘机人证件一致",
            h = !1;
          if (s.englishMing && (h = /\s+/g.test(s.englishMing)), this.setData({
              isPassportHasIO: c,
              labelContent: g,
              isEnglishMingHasSpace: h
            }), a && s && n) {
            var v = [];
            o && o.length && o.forEach((function(e, t) {
              v.push("证件类型" + (t + 1) + ":[" + e.certName + "]"), v.push("证件号码" + (t + 1) + ":[" + e.certNo + "]"), v.push("证件有效期" + (t + 1) + ":[" + e.certActiveTime + "]")
            })), e.wuKongEvent(n, {
              actionName: "基本信息弹窗确认",
              actionCode: n.subPageCode + "_25",
              extra: "会员ID:[" + r + "]^顶部提示:[" + g + "]^中文姓名:[" + s.linkerName + "]^英文姓名:[" + s.englishXin + "/" + s.englishMing + "]^性别:[" + s.sex + "]^生日:[" + s.birthday + "]^国籍:[" + s.nationality + "]^" + v.join("^") + "^手机号:[" + (e.isMobileLimit(s, a) ? "必填" : "选填") + "," + s.overSeasMobilephone + "]"
            })
          }
        }
      }
    }
  },
  data: {
    isPassportHasIO: !1,
    labelContent: "",
    isEnglishMingHasSpace: !1
  },
  methods: {
    close: function(t) {
      this.triggerEvent("close");
      var i = this.data || {},
        s = i.wkInfo,
        n = i.isShowPreOrderBar;
      s && e.wuKongEvent(s, {
        actionName: "信息确认弹窗点击",
        actionCode: s.subPageCode + "_26",
        extra: "操作:[" + ("modify" == t ? "修改" : "保存") + "]^无证件:[" + (n ? "是" : "否") + "]"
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