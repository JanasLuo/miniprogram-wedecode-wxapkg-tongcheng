var _regeneratorRuntime2 = require("../../@babel/runtime/helpers/regeneratorRuntime");
var _asyncToGenerator2 = require("../../@babel/runtime/helpers/asyncToGenerator");
var _miniprogramChainingApiPolyfill = require("miniprogram-chaining-api-polyfill");
var _index = require("../../utils/index");
var _bizRequest = require("../../utils/biz-request");
var _constants = require("../../utils/constants");
var _monitor = require("../../utils/monitor");
var _mmdata = require("../../utils/mmdata");
var _logger = _interopRequireDefault(require("../../utils/logger"));

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    default: obj
  };
}
var theme = _index.SystemInfo.theme,
  SDKVersion = _index.SystemInfo.SDKVersion;
var COMPONENT_NAME = 'skit-combine';
var Logger = (0, _logger.default)(COMPONENT_NAME);
(0, _miniprogramChainingApiPolyfill.Component)().property('mode', {
    type: Number,
    value: 1
  }) // 1 - 正常跳转；2 - 拦截点击，由开发者处理跳转
  .staticData({
    theme: theme,
    status: 'loading',
    list: [],
    needJumpIndex: (0, _index.compareVersion)(SDKVersion, '3.7.12') <= 0
  }).init(function(_ref) {
    var self = _ref.self,
      data = _ref.data,
      setData = _ref.setData,
      lifetime = _ref.lifetime,
      pageLifetime = _ref.pageLifetime,
      method = _ref.method;
    var _isInit = false;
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
    pageLifetime('show', function() {
      initList();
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
     * 初始化列表
     */
    var initList = /*#__PURE__*/ function() {
      var _ref2 = _asyncToGenerator2( /*#__PURE__*/ _regeneratorRuntime2().mark(function _callee() {
        var res, _ref3, _ref3$list, originalList, list;
        return _regeneratorRuntime2().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!_isInit) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return");
            case 2:
              _isInit = true;
              (0, _monitor.updateEnterOptions)(wx.getEnterOptionsSync());
              _context.prev = 4;
              _context.next = 7;
              return (0, _bizRequest.bizRequest)('externalcomponentgetrecmddrama', {
                source: _constants.REQUEST_SOURCE.INDEX
              });
            case 7:
              res = _context.sent;
              _ref3 = res || {}, _ref3$list = _ref3.list, originalList = _ref3$list === void 0 ? [] : _ref3$list;
              list = originalList.slice(0, 4);
              list.forEach(function(item, index) {
                var viewingRecord = item.viewing_record,
                  listRanking = item.list_ranking;
                if (viewingRecord) {
                  item.showDesc = "\u6700\u8FD1\u770B\u81F3".concat(viewingRecord, "\u96C6");
                  item.descType = 'process';
                } else if (listRanking) {
                  if (listRanking > 3) {
                    item.showDesc = index === 1 ? '口碑好剧' : '飙升短剧';
                  } else {
                    item.showDesc = index === 1 ? "\u53E3\u7891\u699C\u7B2C".concat(listRanking, "\u540D") : "\u98D9\u5347\u699C\u7B2C".concat(listRanking, "\u540D");
                  }
                  item.descType = 'rank';
                }
              });
              _isInit = false;
              self.triggerEvent('loaded');
              setData({
                list: list,
                status: 'success'
              });
              _context.next = 22;
              break;
            case 16:
              _context.prev = 16;
              _context.t0 = _context["catch"](4);
              Logger.error('initList fail', _context.t0);
              _isInit = false;
              self.triggerEvent('error');
              setData({
                status: 'error'
              });
            case 22:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [
          [4, 16]
        ]);
      }));
      return function initList() {
        return _ref2.apply(this, arguments);
      };
    }();

    /**
     * 重试
     */
    var retry = method(function() {
      self.triggerEvent('retry');
      setData({
        status: 'loading'
      });
      initList();
    });

    /**
     * 监听组件的点击
     */
    var onCombineTap = method(function(evt) {
      (0, _mmdata.reportMMData)({
        actionType: _mmdata.ACTION_TYPE.COMPONENT_CLICK,
        pageName: _mmdata.PAGE_NAME.SKIT_COMBINE,
        weightId: _mmdata.WEIGHT_ID.MORE_BUTTON
      });
      (0, _monitor.reportWecube)("".concat(COMPONENT_NAME, " onCombineTap"));
      Logger.debug('navigateToMiniProgram', evt);
      if (data.mode === 2) {
        self.triggerEvent('tapCombine', {
          appId: 'wx404dde55fb12df78',
          path: '/pages/index/index'
        });
      }
    });

    /**
     * 监听组件的曝光
     */
    var onCombineExpose = method(function() {
      (0, _mmdata.reportMMData)({
        actionType: _mmdata.ACTION_TYPE.COMPONENT_APPEAR,
        pageName: _mmdata.PAGE_NAME.SKIT_COMBINE
      });
    });

    /**
     * 监听短剧卡片点击
     */
    var onSkitTap = method(function(evt) {
      var _evt$currentTarget$da = evt.currentTarget.dataset,
        item = _evt$currentTarget$da.item,
        index = _evt$currentTarget$da.index;
      var _item$drama_id = item.drama_id,
        dramaId = _item$drama_id === void 0 ? '' : _item$drama_id,
        _item$media_id = item.media_id,
        mediaId = _item$media_id === void 0 ? '' : _item$media_id,
        _item$src_appid = item.src_appid,
        srcAppid = _item$src_appid === void 0 ? '' : _item$src_appid,
        _item$appid = item.appid,
        appId = _item$appid === void 0 ? '' : _item$appid,
        _item$drama_name = item.drama_name,
        dramaName = _item$drama_name === void 0 ? '' : _item$drama_name;
      (0, _mmdata.reportMMData)({
        actionType: _mmdata.ACTION_TYPE.COMPONENT_CLICK,
        pageName: _mmdata.PAGE_NAME.SKIT_COMBINE,
        weightId: _mmdata.WEIGHT_ID.SKIT_CARD,
        dramaId: dramaId,
        mediaId: mediaId,
        srcAppid: srcAppid,
        resultType: _mmdata.RESULT_TYPE.SEARCH_HISTORY,
        appId: appId,
        rank: index + 1,
        dramaName: dramaName
      });
      (0, _monitor.reportWecube)("".concat(COMPONENT_NAME, " onSkitTap"), {
        dramaId: dramaId,
        srcAppid: srcAppid
      });
      Logger.debug('navigateToMiniProgram', evt);
      if (data.mode === 2) {
        self.triggerEvent('tapSkit', {
          appId: 'wx404dde55fb12df78',
          path: "plugin-private://wx94a6522b1d640c3b/pages/playlet/playlet?dramaId=".concat(item.drama_id, "&srcAppid=").concat(item.src_appid)
        });
      }
    });

    /**
     * 监听短剧卡片曝光
     */
    var onSkitExpose = method(function(evt) {
      var _evt$currentTarget$da2 = evt.currentTarget.dataset,
        item = _evt$currentTarget$da2.item,
        index = _evt$currentTarget$da2.index;
      var _ref4 = evt.detail || {},
        isValid = _ref4.isValid;
      var _item$drama_id2 = item.drama_id,
        dramaId = _item$drama_id2 === void 0 ? '' : _item$drama_id2,
        _item$media_id2 = item.media_id,
        mediaId = _item$media_id2 === void 0 ? '' : _item$media_id2,
        _item$src_appid2 = item.src_appid,
        srcAppid = _item$src_appid2 === void 0 ? '' : _item$src_appid2,
        _item$appid2 = item.appid,
        appId = _item$appid2 === void 0 ? '' : _item$appid2,
        _item$drama_name2 = item.drama_name,
        dramaName = _item$drama_name2 === void 0 ? '' : _item$drama_name2;
      (0, _mmdata.reportMMData)({
        actionType: isValid ? _mmdata.ACTION_TYPE.COMPONENT_VALID_APPEAR : _mmdata.ACTION_TYPE.COMPONENT_APPEAR,
        pageName: _mmdata.PAGE_NAME.SKIT_COMBINE,
        weightId: _mmdata.WEIGHT_ID.SKIT_CARD,
        dramaId: dramaId,
        mediaId: mediaId,
        srcAppid: srcAppid,
        resultType: _mmdata.RESULT_TYPE.SEARCH_HISTORY,
        rank: index + 1,
        appId: appId,
        dramaName: dramaName
      });
    });
    return {
      retry: retry,
      onCombineTap: onCombineTap,
      onCombineExpose: onCombineExpose,
      onSkitTap: onSkitTap,
      onSkitExpose: onSkitExpose
    };
  }).register();