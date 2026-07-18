Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.getFFTransferInfo = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/transferReminder", r)
}, exports.getFFCombinSeat = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/ffCombinSeatQueryV2", r)
}, exports.getFFChangeCombinSeat = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/ffChangeCombinSeatQuery", r)
}, exports.getTICombinSeat = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/tiCombinSeatQuery", r)
}, exports.getTICombinSeatSubData = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/tiCombinSeatSubData", r)
}, exports.getTFCombinSeat = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/tfCombinSeatQuery", r)
}, exports.getTFActivityList = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/promotionQuery", r)
}, exports.getTTCombinSeat = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/ttCombinSeatQuery", r)
}, exports.getConfiguration = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/getConfiguration", r)
}, exports.getAllNotice = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/getAllNotice", r)
}, exports.multiMatchTranService = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/multiMatchTranService", r)
}, exports.searchcabins = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/searchcabins", r)
}, exports.getTransferFlight = function(r) {
  return (0, t.post)(e.apiHost + "/smarttravelbff/transferFlight", r)
};
var t = require("../http/index"),
  e = require("../config");