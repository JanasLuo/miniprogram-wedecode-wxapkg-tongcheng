Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getRankDescMap = getRankDescMap;
exports.setRankDescMap = setRankDescMap;
var rankDescMap = {}; // 榜单项的排名，用于推荐板块显示描述

function setRankDescMap(input) {
  rankDescMap = input;
}

function getRankDescMap() {
  return rankDescMap;
}