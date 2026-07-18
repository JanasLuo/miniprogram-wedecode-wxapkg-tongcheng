module.exports = function(s) {
  this._options && this._options.isPreload || s && s.call(this)
};