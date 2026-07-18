var t = {};
module.exports = {
  clearmbstate: function() {
    t = {}
  },
  setmbstate: function(e) {
    t = e
  },
  getmbdelegate: function() {
    return t
  }
};