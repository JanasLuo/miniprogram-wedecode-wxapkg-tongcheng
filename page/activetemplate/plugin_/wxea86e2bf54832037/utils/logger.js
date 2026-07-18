const LOG_ENALBLE = false;

function log(...params) {
  LOG_ENALBLE && console.log(...params);
}

function error(...params) {
  LOG_ENALBLE && console.error(...params);
}

module.exports = {
  log,
  error
};