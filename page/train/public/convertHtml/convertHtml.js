var e = require("htmlparser");
Component({
  options: {
    addGlobalClass: !0,
    styleIsolation: "apply-shared"
  },
  externalClasses: [],
  properties: {
    html: {
      type: String,
      value: "",
      observer: function(e) {
        this.init(e)
      }
    }
  },
  data: {
    nodes: []
  },
  methods: {
    init: function(t, n) {
      this.tap = n || "";
      for (var a = (-1 == t.indexOf("<br>") ? t.replace(/\n/g, "<br>") : t).split("@@"), i = 0; i < a.length; i++) i % 2 != 0 && (a[i] = a[i].replace("http:", "https:"), a[i] = '<a href="' + a[i] + '" style="color:#00C777;">点击查看</a>');
      t = "<div>" + a.join("") + "</div>";
      var r = null,
        o = [];
      e(t, {
        start: function(e, t, n) {
          var a = e; - 1 != ["a", "span", "label", "strong", "font", "b"].indexOf(e) ? e = "text" : "img" == e ? e = "image" : "br" != e && (e = "view");
          var i = {};
          "a" == a && (t.length && -1 != t.findIndex((function(e) {
            return "style" == e.name
          })) || (t.length || (t = []), t.push({
            name: "style",
            value: "color: #7585C0;"
          }))), t.map((function(e) {
            i[e.name] = e.value
          }));
          var l = {
            orignTag: a,
            tag: e,
            attrs: i,
            children: []
          };
          (r || (r = l), o.length) && o[o.length - 1].children.push(l);
          n || o.push(l)
        },
        end: function() {
          o.pop()
        },
        chars: function(e) {
          var t = o[o.length - 1];
          "a" == t.orignTag ? t.text = e : t.children.push({
            text: e
          })
        }
      }), this.setData({
        nodes: r
      })
    },
    jump: function(e) {
      var t = e.detail.currentTarget.dataset.src;
      if (t && (!this.tap || !this.tap(t))) {
        if (/\.pdf$/.test(t.toLowerCase())) return wx.showLoading({
          mask: !0
        }), void wx.downloadFile({
          url: t,
          complete: function(e) {
            e && e.tempFilePath ? wx.openDocument({
              filePath: e.tempFilePath,
              fileType: "pdf",
              complete: function() {
                wx.hideLoading()
              }
            }) : wx.hideLoading()
          }
        });
        var n = "/page/train/webapp/h5webview/h5webview?needwrap=1&src=" + encodeURIComponent(t);
        wx.navigateTo({
          url: n
        })
      }
    }
  }
});