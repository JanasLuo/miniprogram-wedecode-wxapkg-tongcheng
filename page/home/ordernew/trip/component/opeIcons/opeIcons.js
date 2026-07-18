var t = require("../../../../index/store/index.js"),
  i = "common_lskey_markkeys";
Component({
  properties: {
    pid: {
      type: String,
      value: ""
    },
    mgt: {
      type: Number,
      value: ""
    },
    mgb: {
      type: Number,
      value: ""
    },
    pdt: {
      type: Number,
      value: ""
    },
    pdb: {
      type: Number,
      value: ""
    }
  },
  data: {
    isShow: !1,
    iList: []
  },
  attached: function() {
    this.lskey = wx.getStorageSync(i) || {}, this.markKeys = wx.tcUtil.get(this.lskey, "".concat(this.data.pid, ".markKeys"), []).slice(-100), this.lastPrio = wx.tcUtil.get(this.lskey, "".concat(this.data.pid, ".lastPrio"), 0), this.LastDate = wx.tcUtil.get(this.lskey, "".concat(this.data.pid, ".lastDate"), ""), this.getIcons()
  },
  methods: {
    getIcons: function() {
      var i = this;
      t.commonVm.ajax4({
        alone: !0,
        data: {
          method: "opeicon",
          projectId: this.data.pid,
          scriptKeyFilter: this.markKeys
        },
        success: function(t) {
          var e = t.data;
          if ("0" == e.RspCode) {
            var s = wx.tcUtil.get(e, "Data.opeicon") || [];
            if (s && s.length >= 5) {
              s.length >= 10 ? s.length = 10 : s.length > 5 && (s.length = 5);
              var a = i.markKeys || [];
              s.forEach((function(t) {
                var i = t.SubCacheKey;
                (t.SubscriptShow && i && a.indexOf(i) >= 0 || 0 == t.SubscriptShow) && (t.Subscript = 0), 0 === t.Subscript && (t.SubScriptUrl = ""), 2 === t.Subscript && (t.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_hot.png"), 3 === t.Subscript && (t.SubScriptUrl = "https://file.40017.cn/touchweixinqq/weixin/home/img/index/icon_new.png")
              })), i.setData({
                isShow: !0,
                iList: s
              }), i.triggerEvent("show", {
                show: !0,
                ls: s
              })
            } else i.hideIcon()
          } else i.hideIcon()
        },
        fail: function(t) {
          i.hideIcon()
        }
      })
    },
    hideIcon: function() {
      this.setData({
        isShow: !1
      }), this.triggerEvent("show", {
        show: !1
      })
    },
    iconJump: function(t) {
      var e = (t || {}).currentTarget,
        s = (void 0 === e ? {} : e).dataset,
        a = void 0 === s ? {} : s,
        r = a.entry,
        n = a.index,
        c = r || {},
        o = c.RedirectUrl,
        h = void 0 === o ? "" : o,
        l = c.SubscriptShow,
        d = c.SubCacheKey,
        u = c.SubKeyPriority;
      h && wx.homeUtil.navigateTo({
        url: h
      });
      var p = this.data.iList,
        m = this.markKeys || [],
        g = d;
      l && g && -1 == m.indexOf(g) && (p[n].Subscript = 0, this.setData({
        iList: p
      }), m.push(g)), this.lskey[this.data.pid] = {
        markKeys: m,
        lastPrio: u,
        lastDate: wx.tcDate().format("YYYY-MM-DD HH:mm:ss")
      };
      try {
        wx.setStorageSync(i, this.lskey)
      } catch (t) {}
      this.triggerEvent("click", {
        entry: r,
        index: n,
        ls: this.data.iList
      })
    }
  }
});