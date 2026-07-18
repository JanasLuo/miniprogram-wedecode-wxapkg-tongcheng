function t(t, e, a) {
  return e in t ? Object.defineProperty(t, e, {
    value: a,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : t[e] = a, t
}
var e = require("../../../../mergeTraincommon/script/tUtil.js");
Component({
  properties: {
    strLen: {
      type: Number,
      value: 0,
      observer: function(t) {
        this.inputArr()
      }
    },
    itemIndex: {
      type: Number,
      value: 0
    },
    inputIndex: {
      type: Number,
      value: 0
    },
    pswd: {
      type: String,
      value: ""
    }
  },
  data: {
    inputFocus: !1,
    valArr: ""
  },
  methods: {
    inputArr: function() {
      for (var t = [], e = 0; e < this.data.strLen; e++) {
        var a = {
          value: "",
          index: e
        };
        t.push(a)
      }
      this.setData({
        inputArr: t
      })
    },
    labelTap: function() {
      var t = this;
      setTimeout((function() {
        t.setData({
          inputFocus: !0
        })
      }), 100)
    },
    inputTap: function(a) {
      if (this.data.pswd) {
        var i = "0";
        "********" == this.data.pswd && (i = "1"), e.pushEvent("shoujihaoshuangxiangheyanye-shurushoujihao", i)
      }
      var n = a.detail.value;
      this.setData({
        valArr: n
      });
      var r = n.split(""),
        u = r.length;
      if (u) {
        var s, p, l = u - 1;
        if (this.data.strLen != u) this.setData((t(s = {}, "inputArr[" + l + "].value", r[l]), t(s, "inputArr[" + u + "].value", ""), t(s, "nextIndex", u), s));
        else this.setData((t(p = {}, "inputArr[" + l + "].value", r[l]), t(p, "nextIndex", u), p));
        this.setPageData()
      } else {
        var v;
        this.setData((t(v = {}, "inputArr[0].value", ""), t(v, "nextIndex", 0), v))
      }
    },
    inputBlur: function(e) {
      var a = e.detail.value.split(""),
        i = a.length;
      if (i) {
        var n = i - 1;
        this.setData(t({}, "inputArr[" + n + "].value", a[n]))
      } else this.setData(t({}, "inputArr[0].value", ""));
      this.setData({
        nextIndex: -1,
        inputFocus: !1
      })
    },
    setPageData: function() {
      this.triggerEvent("setPageData", {
        value: this.data.inputArr.map((function(t) {
          return t.value
        })).join("")
      })
    }
  }
});