var t = require("../../util/track"),
  e = require("../../util/wrapConfig"),
  i = {
    default: {
      discount: {
        text: "专属优惠券1000元",
        tip: "首单特惠"
      },
      security: {
        text1: "专业",
        text2: "专属",
        text3: "全程无忧"
      },
      service: [{
        text1: "方案可选",
        text2: "定制化行程",
        text3: "专属服务"
      }, {
        text1: "报价透明",
        text2: "可在线比价",
        text3: "高性价比"
      }, {
        text1: "一站式服务",
        text2: "行中专人管",
        text3: "放心靠谱"
      }]
    },
    guonei: {
      discount: {
        text: "专属优惠券1000元",
        tip: "首单特惠"
      },
      security: {
        text1: "专业",
        text2: "专属",
        text3: "全程无忧"
      },
      service: [{
        text1: "本地化团队",
        text2: "定制化行程",
        text3: "专属服务"
      }, {
        text1: "报价透明",
        text2: "多方案比价",
        text3: "高性价比"
      }, {
        text1: "一站式服务",
        text2: "行中专人管",
        text3: "放心靠谱"
      }]
    },
    chujing: {
      discount: {
        text: "专属优惠券1000元",
        tip: "首单立减"
      },
      security: {
        text1: "专业",
        text2: "专属",
        text3: "全程保障"
      },
      service: [{
        text1: "签证/机票/酒店",
        text2: "行程全包",
        text3: "专属服务"
      }, {
        text1: "跟团/定制游",
        text2: "全球目的地",
        text3: "多方案可选"
      }, {
        text1: "一站式服务",
        text2: "行中专人管",
        text3: "放心靠谱"
      }]
    },
    youlun: {
      discount: {
        text: "专属优惠券1000元",
        tip: "首航福利"
      },
      security: {
        text1: "专业",
        text2: "专属",
        text3: "全程护航"
      },
      service: [{
        text1: "日韩/极地多航线",
        text2: "登船指导",
        text3: "专属服务"
      }, {
        text1: "多房型可选",
        text2: "升级岸上观光",
        text3: "透明比价"
      }, {
        text1: "行中管家",
        text2: "安心出海",
        text3: "放心靠谱"
      }]
    }
  };
Component((0, e.wrapComponentConfig)({
  data: {
    info: {},
    popShow: !1,
    isAnimate: !1,
    textInfo: null,
    trackData: {},
    popupTextType: "default",
    popupStyleType: "default",
    wealServiceText: [{
      title: "每周三抢券",
      desc: "更省钱",
      pic: "https://pic5.40017.cn/i/ori/1L56hCq1cvS_300x_02.png"
    }, {
      title: "惊喜抽奖",
      desc: '<span class="font-tc-num t13 fw4">100%</span>中奖',
      pic: "https://pic5.40017.cn/i/ori/1L56jFN52Pm_300x_02.png"
    }, {
      title: "福利秒杀",
      desc: "更低价",
      pic: "https://pic5.40017.cn/i/ori/1L56kPFzIpG_300x_02.png"
    }],
    positionMapping: {}
  },
  methods: {
    open: function() {
      var e = this,
        x = this.data,
        p = x.positionMapping[x.actId] || {},
        a = p.trackData,
        n = void 0 === a ? {} : a,
        o = p.popupTextType,
        s = void 0 === o ? "default" : o,
        c = p.popupStyleType,
        u = void 0 === c ? "default" : c;
      this.setData({
        popShow: !0,
        trackData: n,
        textInfo: i[s],
        popupStyleType: u
      }, (function() {
        (0, t.track)(Object.assign({}, n, {
          action: "view",
          label: "加粉弹窗曝光"
        }))
      })), setTimeout((function() {
        e.setData({
          isAnimate: !0
        })
      }), 50)
    },
    close: function() {
      var t = this;
      this.setData({
        isAnimate: !1
      }), setTimeout((function() {
        t.setData({
          popShow: !1
        })
      }), 300)
    },
    longpress: function() {
      var e = this.data.trackData;
      (0, t.track)(Object.assign({}, e, {
        label: "加粉二维码识别"
      }))
    }
  }
}));