var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _objectSpread2 = require("../../@babel/runtime/helpers/objectSpread2");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _slicedToArray2 = require("../../@babel/runtime/helpers/slicedToArray");
var _miniprogramChainingApiPolyfill = require("miniprogram-chaining-api-polyfill");
var _index = require("../../utils/index");
var _bizRequest = require("../../utils/biz-request");
var _constants = require("../../utils/constants");
var _monitor = require("../../utils/monitor");
var _mmdata = require("../../utils/mmdata");
var _logger = _interopRequireDefault(require("../../utils/logger"));
var _store = require("../../utils/store");

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var theme = _index.SystemInfo.theme,
  screenWidth = _index.SystemInfo.screenWidth;
var COMPONENT_NAME = 'skit-recommend';
var Logger = (0, _logger.default)(COMPONENT_NAME);
var coldStartTime = ~~(Date.now() / 1000);
var HOT_LIMIT_PER_PAGE = 18;
var HOT_RECOMMEND_ID = 6; // “推荐”标签
var HOT_ITEM_MARGIN = 8;
(0, _miniprogramChainingApiPolyfill.Component)().options({
    multipleSlots: true
  }).property('skitParams', {
    type: String,
    value: ''
  }).property('skitExtraData', {
    type: Object,
    value: {}
  }).property('associativeContainer', {
    type: String,
    value: ''
  }) // 暂不支持，在插件设置了 componentFramework: glass-easel 的时候，在工具侧会存在样式注入问题/组件注入问题
  .staticData({
    HOT_ITEM_MARGIN: HOT_ITEM_MARGIN,
    HOT_ITEM_WIDTH: (screenWidth - HOT_ITEM_MARGIN * 3) / 2,
    theme: theme,
    list: [],
    hasMore: true,
    isEmpty: false
  }).init(function(_ref) {
    var self = _ref.self,
      data = _ref.data,
      setData = _ref.setData,
      lifetime = _ref.lifetime,
      pageLifetime = _ref.pageLifetime,
      method = _ref.method;
    var _hasLoaded = false;
    var _isFetching = false;
    var _pageIndex = 0;
    lifetime('attached', function() {
      Logger.log('attached');
      (0, _monitor.reportWecube)("".concat(COMPONENT_NAME, " attached"));
      initList();
      _index.EventBus.on('THEME_CHANGE', onThemeChange);
    });
    lifetime('detached', function() {
      Logger.log('detached');
      _index.EventBus.off('THEME_CHANGE', onThemeChange);
      (0, _monitor.flush)();
      (0, _mmdata.flush)();
      (0, _mmdata.resetSessionId)();
    });
    pageLifetime('hide', function() {
      (0, _monitor.flush)();
      (0, _mmdata.flush)();
      (0, _mmdata.resetSessionId)();
    });

    /**
     * 监听深色模式变化
     */
    var onThemeChange = function onThemeChange(res) {
      return setData(res);
    };

    /**
     * 初始化数据
     */
    var initList = function initList() {
      return Promise.all([fetchHotList(), fetchRankList()]).then(function(_ref2) {
        var _ref3 = _slicedToArray2(_ref2, 1),
          hotListRes = _ref3[0];
        dealWithHotListRes(hotListRes);
      });
    };

    /**
     * 拉取榜单列表
     */
    var fetchRankList = function fetchRankList() {
      var requestId = (0, _bizRequest.getRequestId)();
      return (0, _bizRequest.bizRequest)('getpopularlist', {
        source: _constants.REQUEST_SOURCE.PLUGIN,
        page_index: 0,
        page_size: 3,
        popular_type: _constants.RANK_TYPE_REPUTATION,
        // 默认为口碑榜
        cold_start_time: coldStartTime,
        busi_version: 1,
        request_id: requestId
      }).then(function(res) {
        var _res$homepage_popular = res.homepage_popular_list,
          homePagePopularList = _res$homepage_popular === void 0 ? [] : _res$homepage_popular;
        var rankDescMap = {};
        var rankIndexMap = {};
        homePagePopularList.forEach(function(item) {
          var list = item.list,
            popularType = item.popular_type;
          list.forEach(function(item) {
            var srcAppid = item.src_appid,
              dramaId = item.drama_id,
              rank = item.rank;
            rankIndexMap["".concat(srcAppid, "_").concat(dramaId)] = rankIndexMap["".concat(srcAppid, "_").concat(dramaId)] || {};
            rankIndexMap["".concat(srcAppid, "_").concat(dramaId)][popularType] = rank || 0;
          });
        });

        // 处理榜单排名用于推荐板块展示
        var rankForHotList = [{
          type: 8,
          name: '漫剧榜',
          extra: '热门漫剧'
        }, {
          type: 3,
          name: '总榜',
          extra: '总榜热剧'
        }, {
          type: 2,
          name: '飙升榜',
          extra: '飙升短剧'
        }, {
          type: 6,
          name: '口碑榜',
          extra: '口碑好剧'
        }, {
          type: 4,
          name: '新剧榜',
          extra: '热门新剧'
        }];
        var rankItemKeys = Object.keys(rankIndexMap);
        rankItemKeys.forEach(function(key) {
          for (var i = 0, len = rankForHotList.length; i < len; i++) {
            var item = rankForHotList[i];
            var rank = rankIndexMap[key][item.type];
            if (rank) {
              // 存在此榜排名，则记录
              rankDescMap[key] = rank <= 3 ? "".concat(item.name, "\u7B2C").concat(rank, "\u540D") : item.extra;
              break;
            }
          }
        });
        (0, _store.setRankDescMap)(rankDescMap);
      });
    };

    /**
     * 拉取推荐列表
     */
    var fetchHotList = /*#__PURE__*/ function() {
      var _ref4 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var requestId;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!data.isEmpty) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return");
            case 2:
              if (!_isFetching) {
                _context.next = 4;
                break;
              }
              return _context.abrupt("return");
            case 4:
              _isFetching = true;
              (0, _monitor.updateEnterOptions)(wx.getEnterOptionsSync());
              requestId = (0, _bizRequest.getRequestId)();
              return _context.abrupt("return", (0, _bizRequest.bizRequest)('getrecommlist', {
                source: _constants.REQUEST_SOURCE.PLUGIN,
                page_index: _pageIndex,
                page_size: HOT_LIMIT_PER_PAGE,
                label_id: HOT_RECOMMEND_ID,
                history_content_id_list: data.list.map(function(item) {
                  return item.content_id || '';
                }).join('|'),
                request_id: requestId
              }).then(function(res) {
                _isFetching = false;
                return _objectSpread2(_objectSpread2({}, res), {}, {
                  requestId: requestId
                });
              }).catch(function(err) {
                Logger.error('initList fail', err);
                _isFetching = false;
                self.triggerEvent('error');
              }));
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function fetchHotList() {
        return _ref4.apply(this, arguments);
      };
    }();

    /**
     * 处理拉取的推荐剧目列表
     *
     * PS：此处要单独处理，是因为需要等榜单列表返回后，进行去重操作
     */
    var dealWithHotListRes = function dealWithHotListRes(res) {
      if (!res) return;
      var requestId = res.requestId,
        _res$list = res.list,
        list = _res$list === void 0 ? [] : _res$list;
      var filterList = [];
      list.forEach(function(item) {
        var srcAppid = item.src_appid,
          dramaId = item.drama_id,
          dramaInfo = item.drama_info,
          _item$hot_degree = item.hot_degree,
          hotDegree = _item$hot_degree === void 0 ? 0 : _item$hot_degree,
          _item$label = item.label,
          label = _item$label === void 0 ? 0 : _item$label,
          isDailyNew = item.is_daily_new;
        var key = "".concat(srcAppid, "_").concat(dramaId);
        var showComment = '';
        var commentType = '';
        if (dramaInfo !== null && dramaInfo !== void 0 && dramaInfo.hot_comment) {
          showComment = dramaInfo.hot_comment;
          commentType = 'comment';
        } else if (dramaInfo !== null && dramaInfo !== void 0 && dramaInfo.ai_recommendation) {
          var _dramaInfo$ai_recomme = dramaInfo.ai_recommendation,
            content = _dramaInfo$ai_recomme.content,
            style = _dramaInfo$ai_recomme.style;
          showComment = content;
          commentType = "ai-".concat(style);
        } else if (dramaInfo !== null && dramaInfo !== void 0 && dramaInfo.desc) {
          showComment = dramaInfo.desc;
          commentType = 'desc';
        }
        var rankDescMap = (0, _store.getRankDescMap)();
        var descHeadImgList = [];
        var showDesc = '';
        var reportDesc = '';
        var descType = '';
        if (rankDescMap[key]) {
          showDesc = rankDescMap[key];
          descType = 'rank';
        } else if (hotDegree && hotDegree >= 1000000) {
          showDesc = '百万播放';
          descType = 'rank';
        } else if (isDailyNew) {
          showDesc = '今日上新';
          descType = 'rank';
        } else {
          if (!hotDegree) {
            showDesc = '';
          } else {
            showDesc = (0, _index.formatHotDegree)(item);
          }
          descType = '';
        }
        var showTag = '';
        var tagType = '';
        if (label === 2) {
          showTag = '新剧';
        } else if (label === 3) {
          showTag = '爆款';
          tagType = 'quality';
        } else if (label === 4) {
          showTag = '精品';
          tagType = 'quality';
        }
        filterList.push(_objectSpread2(_objectSpread2({}, item), {}, {
          coverurl: (0, _index.dealWithImageUrl)(item.coverurl, screenWidth > 600 ? 600 : 300),
          showComment: showComment,
          commentType: commentType,
          showTheme: dramaInfo ? (0, _index.dealWithTheme)(dramaInfo) : '',
          showDesc: showDesc,
          reportDesc: reportDesc,
          descType: descType,
          descHeadImgList: descHeadImgList,
          showTag: showTag,
          tagType: tagType,
          key: "".concat(srcAppid, "_").concat(dramaId),
          requestId: requestId
        }));
      });
      _pageIndex++;
      var newList = data.list.concat(filterList);
      var hasMore = list.length > 0;
      var isEmpty = !newList.length;
      if (!_hasLoaded) {
        _hasLoaded = true;
        self.triggerEvent('loaded');
      }
      setData({
        list: newList,
        hasMore: hasMore,
        isEmpty: isEmpty
      });
      if (list.length && list.length < HOT_LIMIT_PER_PAGE) {
        var _fetchHotList;
        // 如果当前页拉到的数量 < 指定的数量，则再尝试拉一页，用于判断是否到底了
        (_fetchHotList = fetchHotList()) === null || _fetchHotList === void 0 ? void 0 : _fetchHotList.then(dealWithHotListRes);
      }
    };

    /**
     * 监听推荐列表滚动到底部
     */
    var onHotScrollToLower = method(function() {
      var _fetchHotList2;
      (0, _monitor.reportWecube)('onHotScrollToLower');
      if (!data.hasMore) return;
      (_fetchHotList2 = fetchHotList()) === null || _fetchHotList2 === void 0 ? void 0 : _fetchHotList2.then(dealWithHotListRes);
    });

    /**
     * 监听推荐剧目曝光
     */
    var onExposeHotItem = method(function(evt) {
      var _evt$currentTarget$da = evt.currentTarget.dataset,
        index = _evt$currentTarget$da.index,
        item = _evt$currentTarget$da.item;
      var _evt$detail$isValid = evt.detail.isValid,
        isValid = _evt$detail$isValid === void 0 ? false : _evt$detail$isValid;
      if (!item) return;
      var _item$showTheme = item.showTheme,
        showTheme = _item$showTheme === void 0 ? '' : _item$showTheme,
        _item$showDesc = item.showDesc,
        showDesc = _item$showDesc === void 0 ? '' : _item$showDesc,
        _item$reportDesc = item.reportDesc,
        reportDesc = _item$reportDesc === void 0 ? '' : _item$reportDesc,
        _item$media_count = item.media_count,
        mediaCount = _item$media_count === void 0 ? 0 : _item$media_count,
        _item$hot_degree2 = item.hot_degree,
        hotDegree = _item$hot_degree2 === void 0 ? 0 : _item$hot_degree2,
        _item$drama_id = item.drama_id,
        dramaId = _item$drama_id === void 0 ? '' : _item$drama_id,
        _item$media_id = item.media_id,
        mediaId = _item$media_id === void 0 ? '' : _item$media_id,
        _item$src_appid = item.src_appid,
        srcAppid = _item$src_appid === void 0 ? '' : _item$src_appid,
        _item$appid = item.appid,
        appId = _item$appid === void 0 ? '' : _item$appid,
        _item$drama_name = item.drama_name,
        dramaName = _item$drama_name === void 0 ? '' : _item$drama_name,
        _item$showTag = item.showTag,
        showTag = _item$showTag === void 0 ? '' : _item$showTag,
        _item$commentType = item.commentType,
        commentType = _item$commentType === void 0 ? '' : _item$commentType,
        _item$showComment = item.showComment,
        showComment = _item$showComment === void 0 ? '' : _item$showComment,
        _item$requestId = item.requestId,
        requestId = _item$requestId === void 0 ? '' : _item$requestId;
      (0, _mmdata.reportMMData)({
        actionType: isValid ? _mmdata.ACTION_TYPE.COMPONENT_VALID_APPEAR : _mmdata.ACTION_TYPE.COMPONENT_APPEAR,
        pageName: _mmdata.PAGE_NAME.SKIT_RECOMMEND,
        weightId: _mmdata.WEIGHT_ID.SKIT_CARD,
        weightContent: "".concat(showTheme, ";").concat(mediaCount, ";").concat(hotDegree, ";").concat(reportDesc || showDesc, ";").concat(showTag, ";").concat(commentType, ";").concat(showComment),
        rank: index + 1,
        resultType: _mmdata.RESULT_TYPE.SEARCH_RECOMMEND,
        appId: appId,
        dramaId: dramaId,
        srcAppid: srcAppid,
        mediaId: mediaId,
        dramaName: dramaName,
        requestId: requestId
      });
      self.triggerEvent('exposeSkit', {
        timeStamp: Date.now(),
        dramaId: dramaId,
        srcAppid: srcAppid,
        isValid: isValid
      });
    });

    /**
     * 监听推荐剧目点击
     */
    var onTapHotItem = method(function(evt) {
      var _evt$currentTarget$da2 = evt.currentTarget.dataset,
        index = _evt$currentTarget$da2.index,
        item = _evt$currentTarget$da2.item;
      if (!item) return;
      var _item$showTheme2 = item.showTheme,
        showTheme = _item$showTheme2 === void 0 ? '' : _item$showTheme2,
        _item$showDesc2 = item.showDesc,
        showDesc = _item$showDesc2 === void 0 ? '' : _item$showDesc2,
        _item$reportDesc2 = item.reportDesc,
        reportDesc = _item$reportDesc2 === void 0 ? '' : _item$reportDesc2,
        _item$media_count2 = item.media_count,
        mediaCount = _item$media_count2 === void 0 ? 0 : _item$media_count2,
        _item$hot_degree3 = item.hot_degree,
        hotDegree = _item$hot_degree3 === void 0 ? 0 : _item$hot_degree3,
        _item$drama_id2 = item.drama_id,
        dramaId = _item$drama_id2 === void 0 ? '' : _item$drama_id2,
        _item$media_id2 = item.media_id,
        mediaId = _item$media_id2 === void 0 ? '' : _item$media_id2,
        _item$src_appid2 = item.src_appid,
        srcAppid = _item$src_appid2 === void 0 ? '' : _item$src_appid2,
        _item$appid2 = item.appid,
        appId = _item$appid2 === void 0 ? '' : _item$appid2,
        _item$drama_name2 = item.drama_name,
        dramaName = _item$drama_name2 === void 0 ? '' : _item$drama_name2,
        _item$showTag2 = item.showTag,
        showTag = _item$showTag2 === void 0 ? '' : _item$showTag2,
        _item$commentType2 = item.commentType,
        commentType = _item$commentType2 === void 0 ? '' : _item$commentType2,
        _item$showComment2 = item.showComment,
        showComment = _item$showComment2 === void 0 ? '' : _item$showComment2,
        _item$requestId2 = item.requestId,
        requestId = _item$requestId2 === void 0 ? '' : _item$requestId2;
      (0, _mmdata.reportMMData)({
        actionType: _mmdata.ACTION_TYPE.COMPONENT_CLICK,
        pageName: _mmdata.PAGE_NAME.SKIT_RECOMMEND,
        weightId: _mmdata.WEIGHT_ID.SKIT_CARD,
        weightContent: "".concat(showTheme, ";").concat(mediaCount, ";").concat(hotDegree, ";").concat(reportDesc || showDesc, ";").concat(showTag, ";").concat(commentType, ";").concat(showComment),
        dramaId: dramaId,
        mediaId: mediaId,
        srcAppid: srcAppid,
        rank: index + 1,
        resultType: _mmdata.RESULT_TYPE.SEARCH_RECOMMEND,
        appId: appId,
        dramaName: dramaName,
        requestId: requestId
      });
      (0, _monitor.reportWecube)('enterPlayer', {
        type: 'hot',
        dramaId: dramaId,
        srcAppid: srcAppid
      });
      self.triggerEvent('tapSkit', {
        timeStamp: Date.now(),
        dramaId: dramaId,
        srcAppid: srcAppid
      });
    });

    /**
     * 加载下一页
     */
    var loadNextPage = method(function() {
      var _fetchHotList3;
      (0, _monitor.reportWecube)('loadNextPage');
      if (!data.hasMore) return;
      (_fetchHotList3 = fetchHotList()) === null || _fetchHotList3 === void 0 ? void 0 : _fetchHotList3.then(dealWithHotListRes);
    });
    return {
      onHotScrollToLower: onHotScrollToLower,
      onExposeHotItem: onExposeHotItem,
      onTapHotItem: onTapHotItem,
      loadNextPage: loadNextPage
    };
  }).export(function() {
    return {
      loadNextPage: this.loadNextPage
    };
  }).register();