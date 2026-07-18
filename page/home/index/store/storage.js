var _ = {};

function e(e) {
  try {
    var o = wx.tcUtil.batchGetStorageSync(["xcx_home_bus_202403141444", "xcx_home_common_20201229", "xcx_home_flight_20191028", "xcx_home_hotel_202010281050", "xcx_home_mflight_20200210", "home-clear-iflight", "xcx_home_train_20190916", "xcx_home_usecar_20200904", "home-navbar-info", "xcx_home_index_travel_20200728", "__pickup__version__", "__pickup__tabs__"]);
    _ = {
      xcx_home_bus_202403141444: o[0],
      xcx_home_common_20201229: o[1],
      xcx_home_flight_20191028: o[2],
      xcx_home_hotel_202010281050: o[3],
      xcx_home_mflight_20200210: o[4],
      "home-clear-iflight": o[5],
      xcx_home_train_20190916: o[6],
      xcx_home_usecar_20200904: o[7],
      "home-navbar-info": o[8],
      xcx_home_index_travel_20200728: o[9],
      __pickup__version__: o[10],
      __pickup__tabs__: o[11]
    }
  } catch (e) {}
}
e(), module.exports = {
  storageInfo: _,
  initStoage: e
};