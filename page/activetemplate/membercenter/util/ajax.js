Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.QSAjax = function(n) {
  return new Promise((function(o, a) {
    (0, e.getUnionid)((function(e, u, r, s) {
      var i = n.data;
      i.wxToken = s, (0, t.requestData)({
        url: "https://wx.17u.cn/zhawakaleido/" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          userToken: s,
          userTokenMode: 1,
          userKey: e,
          openId: u,
          accountSystem: 1
        },
        method: n.method || "post",
        data: i,
        success: function(t) {
          o(t)
        },
        fail: function(t) {
          a(t)
        }
      })
    }), (function(t) {
      a(t)
    }))
  }))
}, exports.ajax = function(n, o, a) {
  var u = "https://wx.17u.cn/membercenteruserapi/";
  o && (u = "https://wx.17u.cn/memberproductuserapi/");
  var r = "20241205_01";
  return n.data ? n.data.versionNo = r : n.data = {
    versionNo: r
  }, new Promise((function(o, r) {
    (0, e.getUnionid)((function(e, s, i, c) {
      a && (n.data.openId = s), (0, t.requestData)({
        url: u + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: 3,
          secToken: c || "ZfOeS2YX9IStsHx-3-C4u8g2ZhsugsjpS3fjnVIVhZL36qwjydKq1WCxklYObV7zNdZI3YQwTfVUKlDRr_XkzXTw6sDcJcOJHcT3dI8wgmBdeGpfAPQDW9jvMcquirh3UW5F0_gp3nQpivSbBh9JAFkCVlwfdpt8hJY783UvAkazP8LDGtY4bx8sj7nxZ7nVF1lBJrxlZ3_AL8w87dQhQA**4641",
          osType: wx.tcUtil.getSystemInfoSync().system.indexOf("iOS") >= 0 ? 1 : 0
        },
        method: n.method || "post",
        data: n.data,
        success: function(t) {
          o(t)
        },
        fail: function(t) {
          r(t)
        }
      })
    }), (function(t) {
      r(t)
    }))
  }))
}, exports.ajaxTask = function(n) {
  return new Promise((function(o, a) {
    (0, e.getUnionid)((function(e, u, r, s) {
      (0, t.requestData)({
        url: "https://wx.17u.cn/taskplat/" + n.url,
        header: {
          "Content-Type": "application/json;",
          platform: "WX_MP",
          userToken: s
        },
        method: n.method || "post",
        data: n.data || {},
        success: function(t) {
          o(t)
        },
        fail: function(t) {
          a(t)
        }
      })
    }), (function(t) {
      a(t)
    }))
  }))
};
var t = require("../../../../util/util"),
  e = require("../../../../util/userInfo");