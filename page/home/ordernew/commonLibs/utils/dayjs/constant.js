Object.defineProperty(exports, "__esModule", {
  value: !0
}), exports.Y = exports.W = exports.SECONDS_A_WEEK = exports.SECONDS_A_MINUTE = exports.SECONDS_A_HOUR = exports.SECONDS_A_DAY = exports.S = exports.REGEX_PARSE = exports.REGEX_FORMAT = exports.Q = exports.MS = exports.MIN = exports.MILLISECONDS_A_WEEK = exports.MILLISECONDS_A_SECOND = exports.MILLISECONDS_A_MINUTE = exports.MILLISECONDS_A_HOUR = exports.MILLISECONDS_A_DAY = exports.M = exports.INVALID_DATE_STRING = exports.H = exports.FORMAT_DEFAULT = exports.DATE = exports.D = void 0;
exports.SECONDS_A_MINUTE = 60;
exports.SECONDS_A_HOUR = 3600;
exports.SECONDS_A_DAY = 86400;
exports.SECONDS_A_WEEK = 604800;
exports.MILLISECONDS_A_SECOND = 1e3;
exports.MILLISECONDS_A_MINUTE = 6e4;
exports.MILLISECONDS_A_HOUR = 36e5;
exports.MILLISECONDS_A_DAY = 864e5;
exports.MILLISECONDS_A_WEEK = 6048e5;
exports.MS = "millisecond";
exports.S = "second";
exports.MIN = "minute";
exports.H = "hour";
exports.D = "day";
exports.W = "week";
exports.M = "month";
exports.Q = "quarter";
exports.Y = "year";
exports.DATE = "date";
exports.FORMAT_DEFAULT = "YYYY-MM-DDTHH:mm:ssZ";
exports.INVALID_DATE_STRING = "Invalid Date";
exports.REGEX_PARSE = /^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/;
exports.REGEX_FORMAT = /\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g;