var e = require("../../../../../page/mergeTraincommon/script/tUtil.js").isProduct;
module.exports = {
  env: e ? "2" : "1",
  isProduct: e,
  channel: "852",
  stageEnv: 1,
  jdySignKey: {
    "HX-2": "1e9943902ccb4fd7bf4cc9c761e45356",
    "BUS-2": "d8ebff561fee473fa7d6b7632cc5f3e1"
  },
  partnerId: "HX-2",
  partnerIdBus: "BUS-2",
  queryRefId: {
    "HX-2": "379385939",
    "BUS-2": "379385992"
  },
  pageUrl: {
    transferunion: "page/mergeTrain/preload/wistrain/transferunion/transferunion"
  },
  errorMsg: "系统忙，请稍后再试",
  abTest: ["20190403_lianyunchajian", "20200415_zixuanfangandayang", "20201117_liebiaoyeluojihouyi", "20210317_url", "20210419_smallprogram"],
  keyConfig: {
    wxTips: "HX_XCX_wxTips_FLAG"
  }
};