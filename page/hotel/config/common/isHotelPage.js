module.exports = function(t) {
  void 0 === t && (t = "");
  try {
    return /(.*)page\/hotel(.*)|(.*)page\/common\/hotel(.*)|(.*)page\/hotelfw(.*)/.test(t)
  } catch (t) {
    return !1
  }
};