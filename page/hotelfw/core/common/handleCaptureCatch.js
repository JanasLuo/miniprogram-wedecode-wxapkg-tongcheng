module.exports = function(t) {
  this.xlog("captureCatch", {
    text_stack: t,
    type: "lib"
  })
};