(0, require("../../../../../utils/proxy").$Component)({
  properties: {
    notice: {
      type: String,
      value: ""
    }
  },
  data: {
    noticePopVisible: !1,
    textPopObj: null
  },
  methods: {
    openNoticePop: function() {
      this.setData({
        noticePopVisible: !0,
        textPopObj: {
          title: "城市公告",
          content: this.data.notice
        }
      })
    },
    closeNoticePop: function() {
      this.setData({
        noticePopVisible: !1
      })
    }
  }
});