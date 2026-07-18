module.exports = {
  trainRefId: ["367347825", "405736329", "405736322", "405736325"],
  preLoadType: {
    noCache: 0,
    overdue: 1,
    cache: 2
  },
  recSysConfig: [{
    pos: "A",
    name: "GNYX",
    num: 1
  }, {
    pos: "B",
    name: "GNQS",
    num: 5
  }, {
    pos: "B",
    name: "ZHN",
    num: 3
  }, {
    pos: "B",
    name: "DJ",
    num: 7
  }, {
    pos: "B",
    name: "FS",
    num: 9
  }],
  sortList: [{
    name: "耗时 短⇀长",
    sort: {
      type: "timespan",
      order: "asc"
    },
    single: 1
  }, {
    name: "价格 低⇀高",
    sort: {
      type: "price",
      order: "asc"
    }
  }, {
    name: "价格 高⇀低",
    sort: {
      type: "price",
      order: "desc"
    },
    isback: 1
  }, {
    name: "起飞 早⇀晚",
    sort: {
      type: "time",
      order: "asc"
    }
  }, {
    name: "起飞 晚⇀早",
    sort: {
      type: "time",
      order: "desc"
    }
  }]
};