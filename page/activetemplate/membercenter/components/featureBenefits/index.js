var e = require("../../../../../@babel/runtime/helpers/createForOfIteratorHelper"),
  a = require("../../util/index"),
  t = (a.ajax, a.vm),
  r = a.go,
  l = a.addParamToH5UrlInWebview,
  i = a.replaceOrAddRefid;
Component({
  properties: {
    resourceInfoUrl: {
      type: String,
      value: ""
    },
    currentCuratedWelfares: {
      type: Object,
      value: null,
      observer: function(a, t) {
        var r, l = e(a);
        try {
          for (l.s(); !(r = l.n()).done;) {
            var i = r.value,
              n = i.personalityTag.split(";").slice(0, 2);
            i.list = n
          }
        } catch (e) {
          l.e(e)
        } finally {
          l.f()
        }
        this.setData({
          showList: this.data.welfareMultipleInfo ? a.slice(0, 2) : a
        })
      }
    },
    welfareMultipleInfo: {
      type: Object,
      value: null
    }
  },
  options: {
    pureDataPattern: /^_/,
    addGlobalClass: !0
  },
  data: {
    showList: null
  },
  lifetimes: {
    attached: function() {}
  },
  methods: {
    goEquityDetail: function(e) {
      var a = e.currentTarget.dataset.item;
      t.ev("页面加载^精选权益", "点击权益分类：".concat(a.belongProjectName, "^权益名称：").concat(a.uuid, "_").concat(a.mainTitle), "点击");
      var n = l(this.data.resourceInfoUrl, {
        welfareUuid: a.uuid
      });
      r(i(n, t.wxrefid))
    },
    goWelfareMultipleInfo: function(e) {
      var a = this.data.welfareMultipleInfo;
      t.ev("页面加载^精选权益", "点击权益分类：".concat(a.personalityTag, "^权益名称：").concat(a.mainWelfareCode, "_").concat(a.mainTitle, "^可领次数:").concat(a.pendingCount, "^"), "点击");
      var n = l(this.data.resourceInfoUrl, {
        welfareUuid: a.mainWelfareCode
      });
      r(i(n, t.wxrefid))
    }
  }
});