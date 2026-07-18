var t = require("../../../../@babel/runtime/helpers/typeof"),
  n = "function" == typeof Symbol && "symbol" == t(Symbol.iterator) ? function(n) {
    return t(n)
  } : function(n) {
    return n && "function" == typeof Symbol && n.constructor === Symbol && n !== Symbol.prototype ? "symbol" : t(n)
  },
  e = require("../../script/tUtil.js"),
  i = require("../../../../util/userInfo.js"),
  o = require("../../../components/subscription/subscriptionCom.js");
require("../../../../util/api.js").trainRoots.online.indexOf("/uniontrain/");
Component({
  properties: {},
  data: {},
  methods: {
    subscribe: function() {
      var t = this,
        e = this.unSubLong && this.unSubLong.length > 0 ? "long" : "disposable",
        i = "long" === e ? {
          tmplIds: this.unSubLong,
          tmplType: "长期"
        } : {
          tmplIds: this.unSubDis,
          tmplType: "一次性"
        };
      console.log("sub", i), i.tmplIds = i.tmplIds.length > 3 ? i.tmplIds.slice(0, 3) : i.tmplIds, o.Subscription(i.tmplIds, "1203462", i.tmplType, this.callType || "按钮").then((function(o) {
        if (o && "object" == (void 0 === o ? "undefined" : n(o))) {
          var s = Object.keys(o) || [];
          console.log("cbTmplIds", s), s.length > 0 && "long" === e && t.isLongAllUnSub && s.some((function(t) {
            return i.tmplIds.indexOf(t) > -1 && "reject" === o[t]
          })) && (t.setData({
            showSG: !0
          }), t.setPoint("xts-ecyd-show"))
        }
        t.data.showSG || t.triggerEvent("clickType", t.flag);
        var l = t.pointConfig;
        t.setPoint("xts-ddxq-tzsq-click", l.source + "_" + l.status + "_" + ("long" === e ? "长期" : "一次性") + "_" + ("object" === (void 0 === o ? "undefined" : n(o)) ? JSON.stringify(o) : ""))
      })).catch((function(n) {
        t.triggerEvent("clickType", t.flag)
      }));
      var s = this.pointConfig;
      this.setPoint("xts-click", s.source + "_" + s.status + "_" + ("long" === e ? "长期" : "一次性") + "_" + ("long" === e ? this.unSubLong : this.unSubDis).join())
    },
    setConfig: function() {
      var t = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      console.log("sn_config", t), t && this.canSub && (this.pointConfig = t.pointConfig || {}, this.setCardContent(t))
    },
    setCardContent: function() {
      var t = this,
        n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        e = (n.serviceNotice || {}).subscription || {},
        o = e.tmplIds;
      this.callType = e.callType, this.flag = n.flag, i.getUnionid((function(n, e, i, s) {
        t.filterCanSubTmplIds(o, {
          unionId: n,
          openId: e,
          memberId: i,
          sectoken: s
        })
      }))
    },
    filterCanSubTmplIds: function(t, n) {
      var e = this;
      if (console.log("init_tempIds", t), t) {
        var i = t.long,
          o = void 0 === i ? [] : i,
          s = t.disposable,
          l = void 0 === s ? [] : s,
          u = {
            templates: [].concat(o, l),
            account: "1203462",
            unionid: n.unionId,
            openid: n.openId,
            token: n.sectoken
          },
          c = this;
        wx.request({
          url: "https://wx.17u.cn/wxpns/template/subinfo",
          header: {
            "content-type": "application/json;charset=utf-8"
          },
          method: "POST",
          data: u,
          success: function(t) {
            var n = t && t.data,
              i = [],
              s = [],
              u = !1;
            if (n && 0 == n.code && n.data) {
              n = n.data;
              var r = (Object.keys(n) || []).filter((function(t) {
                return o.indexOf(t) > -1 && 0 != n[t] || l.indexOf(t) > -1
              }));
              r && r.length > 0 && (o.length > 0 && (i = o.filter((function(t) {
                return r.some((function(n) {
                  return n === t
                }))
              }))), l.length > 0 && (s = l.filter((function(t) {
                return r.some((function(n) {
                  return n === t
                }))
              })))), i.length > 0 && r.every((function(t) {
                return !(o.indexOf(t) > -1) || 2 == n[t]
              })) && (u = !0)
            }
            c.hasTmplIds = i.length > 0 || s.length > 0, c.unSubLong = i, c.unSubDis = s, c.isLongAllUnSub = u, c.hasTmplIds ? e.subscribe() : e.triggerEvent("clickType", e.flag)
          }
        })
      }
    },
    closeSG: function() {
      this.setData({
        showSG: !1
      }), this.triggerEvent("clickType", this.flag)
    },
    setPoint: function(t, n) {
      e.collectPoint({
        pagename: "",
        label: "",
        value: n || "",
        category: "xinxiaochengxutuisong",
        action: t || "",
        eventId: ""
      })
    }
  },
  attached: function() {
    var t = o.canSubscribe();
    this.canSub = 1 !== t
  }
});