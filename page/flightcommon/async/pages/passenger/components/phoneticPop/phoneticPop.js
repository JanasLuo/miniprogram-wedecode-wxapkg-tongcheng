var e = require("../../../../../util/request.js"),
  t = require("../../scripts/api.js"),
  n = require("../../scripts/utils");
Component({
  properties: {
    linkerName: {
      type: String,
      value: ""
    },
    wkInfo: {
      type: Object,
      valie: null
    }
  },
  data: {
    title: "请选择姓氏拼音",
    showPhoneticPop: !1,
    compoundObj: {
      selected: -1,
      list: []
    },
    polyphoneList: [],
    pinyinList: [],
    chinaLastName: "",
    phoneticPopType: ""
  },
  methods: {
    update: function(e) {
      this.triggerEvent("update", e)
    },
    transferPinyin: function() {
      var a = this,
        i = this.data || {},
        o = i.linkerName,
        s = i.wkInfo;
      if (o) {
        var l = {
          fullname: o
        };
        (0, e.request)({
          url: t.nameToPinyin,
          data: l,
          method: "GET",
          success: function(e) {
            if (e.data && 200 == e.data.code && e.data.data) {
              var t = e.data.data,
                i = t.pinyinList,
                l = t.compound,
                p = o.split("");
              i = (i = i || []).map((function(e, t) {
                var n = [];
                return e.forEach((function(e) {
                  n.push({
                    id: Math.random().toString(36).substr(2),
                    name: p[t],
                    value: e
                  })
                })), 0 == t && l && n.push({
                  name: o.substring(0, 2),
                  value: l
                }), n
              }));
              var c = [],
                u = [];
              if (i.forEach((function(e, t) {
                  e.length > 1 && (0 == t && l ? c.push({
                    selected: -1,
                    list: e
                  }) : u.push({
                    selected: -1,
                    list: e
                  }))
                })), a.setData({
                  compoundObj: c[0] || {
                    selected: -1,
                    list: []
                  },
                  polyphoneList: u,
                  pinyinList: i
                }), c.length || u.length) {
                var r = c.length ? "compound" : "polyphone";
                a.setData({
                  showPhoneticPop: !0,
                  phoneticPopType: r,
                  title: "compound" == r ? "请选择姓氏拼音" : "请选择多音字正确的读写"
                })
              } else {
                var h = "";
                i.forEach((function(e, t) {
                  0 != t && e.forEach((function(e) {
                    h += e.value
                  }))
                }));
                var d = i[0][0].value.toUpperCase();
                h = h.toUpperCase(), a.update({
                  englishXin: d,
                  englishMing: h
                }), s && n.wuKongEvent(s, {
                  actionName: "一键转拼音",
                  actionCode: s.subPageCode + "_6",
                  extra: "中文名:[" + o + "]^英文姓名:[" + d + "/" + h + "]"
                })
              }
            } else wx.showToast({
              title: "姓名转译异常，请手动输入",
              icon: "none"
            })
          },
          fail: function() {
            wx.showToast({
              title: "姓名转译异常，请手动输入",
              icon: "none"
            })
          }
        })
      }
    },
    selectCompound: function(e) {
      var t = this,
        n = e.currentTarget.dataset.index,
        a = this.data.compoundObj || {};
      a.selected = n, a.list = a.list || [];
      var i = a.list[n] || {},
        o = i.name,
        s = i.value;
      o = o || "", s = s || "";
      var l = [];
      (this.data.polyphoneList || []).forEach((function(e) {
        var t = {
          selected: -1,
          list: []
        };
        e.list.forEach((function(e) {
          -1 == o.indexOf(e.name) && t.list.push(e)
        })), t.list.length && l.push(t)
      })), this.setData({
        compoundObj: a,
        polyphoneList: l
      }), setTimeout((function() {
        if (t.update({
            englishXin: s.replace(/ /g, "").toUpperCase()
          }), t.setData({
            chinaLastName: o,
            showPhoneticPop: !1
          }), l.length) t.setData({
          showPhoneticPop: !0,
          phoneticPopType: "polyphone",
          title: "请选择多音字正确的读写"
        });
        else {
          var e = "";
          t.data.pinyinList.forEach((function(t, n) {
            n > o.length - 1 && (e += t[0].value)
          })), t.update({
            englishMing: e.toUpperCase()
          })
        }
      }), 100)
    },
    selectPolyphone: function(e) {
      var t = this,
        a = e.currentTarget.dataset,
        i = a.index1,
        o = a.index2,
        s = this.data.polyphoneList || [],
        l = this.data.wkInfo;
      s.length > i && (s[i].selected = o), this.setData({
        polyphoneList: s
      }), s.every((function(e) {
        return e.selected > -1
      })) && setTimeout((function() {
        t.setData({
          showPhoneticPop: !1
        });
        var e = t.data.compoundObj || {};
        e.list = e.list || [];
        var a = t.data.pinyinList || [];
        if (e.list.length) {
          var i = "";
          a.forEach((function(e, n) {
            var a = t.polySelectedIndex(e[0].id);
            n > t.data.chinaLastName.length - 1 && (i += a > -1 ? e[a].value : e[0].value)
          })), t.update({
            englishMing: i.toUpperCase()
          })
        } else {
          var o = "",
            s = "";
          a.forEach((function(e, n) {
            var a = t.polySelectedIndex(e[0].id);
            0 == n ? o = a > -1 ? e[a].value : e[0].value : s += a > -1 ? e[a].value : e[0].value
          })), t.update({
            englishXin: o.toUpperCase(),
            englishMing: s.toUpperCase()
          })
        }
        l && n.wuKongEvent(l, {
          actionName: "多音字填写",
          actionCode: l.subPageCode + "_7",
          extra: "操作:[勾选]"
        })
      }), 100)
    },
    polySelectedIndex: function(e) {
      var t = (this.data.polyphoneList || []).find((function(t) {
        return t && t.list && t.list.length && t.list[0].id == e
      }));
      return t && t.selected || -1
    },
    close: function() {
      this.setData({
        showPhoneticPop: !1
      })
    },
    edit: function() {
      this.triggerEvent("edit"), this.close();
      var e = this.data.wkInfo;
      e && n.wuKongEvent(e, {
        actionName: "多音字填写",
        actionCode: e.subPageCode + "_7",
        extra: "操作:[手动填写]"
      })
    }
  }
});