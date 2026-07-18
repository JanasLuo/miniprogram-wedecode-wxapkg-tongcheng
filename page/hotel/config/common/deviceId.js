var e = null;
module.exports = function() {
  if (e) return e;
  var t = wx.elong_api,
    r = "device-id";
  return (e = t.getEStorage(r)) || (e = wx.elong_utils.guid(), t.setEStorage(r, e)), e
};