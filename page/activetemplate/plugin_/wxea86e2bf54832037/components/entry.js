const logger = require('../utils/logger.js');
const tool = require('../utils/tool.js');
const web = require('../utils/web.js');

const MODE_TYPE = {
  INIT: 1,
  WELCOME: 2,
  NEED_FACE: 3,
  DETAIL: 4
};
const CheckMethod = ['身份证&易安检通行码', '身份证', '易安检通行码'];
const FAIL_STATUS = [1, 6, 7, 8, 12, 13];

const timeIntervalCallCounter = {};
const callCountIntervalMap = new Array(5).fill(20).concat([40, 80, 160]);

let tripListTimeId, qrCodeTimeId, lastVersionClickTime;
let unAuthReRequestCount = 0;
let versionClickCount = 0;

const trackTimeId = {
  buttonClickList: undefined,
  pageViewList: undefined
};

Component({
  properties: {
    userKey: '',
    scenecode: '',
    opentype: ''
  },
  data: {
    bgImageSrc: web.getFullStaticPath('/welcome-banner'),
    mode: MODE_TYPE.INIT,
    gridList: [{
        title: '常见问题',
        icon: 'qAndA',
        path: 'qAndA'
      },
      {
        title: '安检常识',
        icon: 'securityKnowledge',
        path: 'knowledge'
      },
      {
        title: '服务指南',
        icon: 'instruction',
        path: 'instruction'
      },
      {
        title: '意见反馈',
        icon: 'opinion',
        path: 'my/suggestion'
      }
    ],
    innerUserKeys: [],
    suspending: false,
    simpleTripData: {},
    currentTripIndex: 0,
    passageInfoIsComplete: true,
    passageInfoColLength: 3,
    passageInfoStructure: [{
        field: '服务时间',
        key: 'promptTime'
      },
      {
        field: '安检方式',
        key: 'passageCheckMethod'
      }
    ],
    passageInfoStructureComplete: [{
        field: '服务时间',
        key: 'promptTime'
      },
      {
        field: '通道名称',
        key: 'passageName'
      },
      {
        field: '安检方式',
        key: 'passageCheckMethod'
      }
    ],
    isSafe: false,
    isExam: false,
    qrCode: '',
    qrcodeOk: false,
    qrcodeText: '',
    modalVisible: false,
    modalTitle: '',
    modalContent: '',
    modalHasConfirmBtn: false,
    modalCancelText: '',
    modalHideCloseIcon: false,
    reservationList: [],
    applyStatusMap: {
      1: '预约失败',
      2: '可预约',
      3: '预约成功',
      4: '已取消',
      5: '预约中',
      6: '预约失败',
      7: '预约失败',
      8: '预约失败'
    },
    currentTripCancelSid: '',
    baseInfoDetailStructure: [{
        field: '姓名',
        key: 'certName'
      },
      {
        field: '性别',
        key: 'sex'
      },
      {
        field: '出生日期',
        key: 'birth'
      },
      {
        field: '证件号码',
        key: 'certNum'
      }
    ],
    baseInfoDetailDisplayData: {},
    baseInfoDetailAllAnonymous: false,
    passageInfoDetailStructure: [{
        field: '通道信息',
        key: 'passageShortInfo'
      },
      {
        field: '服务时间',
        key: 'promptTime'
      },
      {
        field: '安检方式',
        key: 'passageCheckMethod'
      },
      {
        field: '补充说明',
        key: 'description'
      },
      {
        field: '机场热线',
        key: 'customerPhone'
      }
    ],
    rawPassInfo: {},
    passagesInfoList: [],
    currentPassageInfo: {},
    currentTab: 0,
    passageTabs: [],
    passageImageProps: ['passagePathOne', 'passagePathTwo', 'passagePathThree'],
    showImageSwiper: false,
    questionnaireHintVisible: false,
    currentSwiperIndex: 0,
    certName: '',
    certNum: '',
    phone: '',
    noticeText: '',
    allBusinessDataLoaded: false,
    baseRequestFailure: false,
    trackFlag: false,
    trackInfo: {},
    sessionId: '',
    trackData: {
      pageViewList: [],
      buttonClickList: []
    }
  },

  async attached() {
    logger.log(
      'plugin components entry attached...: this.data.userKey: ',
      this.data.userKey,
      ', this.data.scenecode: ',
      this.data.scenecode,
      ', this.data.opentype: ',
      this.data.opentype
    );
    this.initHandler();
    this.setData({
      sessionId: tool.uuid(true)
    });
    this.addJumpRecord();
    this.getTrackConfig();
  },
  detached() {
    this.clearTripListTimeoutHandler();
  },
  pageLifetimes: {
    show() {
      logger.log('plugin components entry onShow...');
      this.initHandler();
    },
    hide() {
      logger.log('plugin components entry onHide...');
    }
  },
  methods: {
    async initHandler(reGet = false) {
      try {
        this.getStaticVersion();
        if (await this.getServiceSuspensionInfo()) {
          this.setData({
            mode: MODE_TYPE.WELCOME
          });
          return;
        }
        if (!this.data.userKey) {
          this.setData({
            allBusinessDataLoaded: true
          });
          if (this.isCurrentNewUserKey()) {
            wx.removeStorageSync('token');
            wx.removeStorageSync('userKey');
          }
          return;
        }
        if (!wx.getStorageSync('token') || this.isCurrentNewUserKey()) {
          try {
            const token = await web.request({
              url: `/auth-service/tctravel/userAuth/login?appNo=APP1753861018725&userKey=${this.data.userKey}`,
              isSecurity: false
            });
            wx.setStorageSync('token', token);
            if (this.isCurrentNewUserKey()) {
              logger.log('账号变更，重新登录');
              setTimeout(() => {
                wx.showToast({
                  title: '检测到账号变更，已为您重新登录',
                  icon: 'none'
                });
              }, 500);
            }
          } catch (e) {
            logger.error('login error: ', e);
            this.trackBaseInfo(2, e && e.data && e.data.error ? e.data.error : '');
          }
        }
        wx.setStorageSync('userKey', this.data.userKey);
        this.getUserIndexInfo(true);
        reGet && this.setData({
          baseRequestFailure: false
        });
      } catch (e) {
        logger.error('initHandler error: ', e);
        wx.hideLoading();
        this.setData({
          baseRequestFailure: true
        });
      }
    },
    async getInnerUserKeys() {
      const data = await web.request({
        url: `/static/tcTravel/inner-userkeys.json`,
        method: 'GET',
        spBaseUrl: web.getStaticBaseUrl(),
        isSecurity: false,
        staticJson: true,
        silence: true
      });
      logger.log('inner-userkeys data: ', data);
      this.setData({
        innerUserKeys: data || []
      });
    },
    mainVersionTrigger() {
      if (!this.data.innerUserKeys.length || !this.data.userKey || !this.data.innerUserKeys.includes(this.data.userKey)) {
        logger.log('不在内部人员userKey名单中，不进行计数');
        return;
      }
      logger.log(++versionClickCount);
      if (lastVersionClickTime && Date.now() - lastVersionClickTime > 500) {
        versionClickCount = 1;
        logger.log('超时重置,当前为' + versionClickCount);
      } else if (versionClickCount > 2 && lastVersionClickTime && Date.now() - lastVersionClickTime < 500) {
        const plugin = wx.getAccountInfoSync().plugin;
        logger.log('plugin info: ', plugin);
        this.setData({
          modalVisible: true,
          modalTitle: '提示',
          modalContent: '当前插件版本： ' + (plugin && plugin.version ? plugin.version : 'v1.3.0'),
          modalCancelText: '我知道了'
        });
        lastVersionClickTime = undefined;
        versionClickCount = 0;
        logger.log('触发弹窗');
        return;
      }
      lastVersionClickTime = Date.now();
    },
    trackBaseInfo(status = 1, errorMsg) {
      // const mobileInfo = getMobileInfo;
      // logger.info('trackBaseInfo mobileInfo： ', mobileInfo);
      const data = {
        // ...mobileInfo,
        status,
        errorType: errorMsg ? 2 : undefined,
        errorMsg,
        source: '1',
        // screenWidth: window.innerWidth,
        // screenHeight: window.innerHeight,
        // version: document.lastModified,
        anonymousId: this.data.sessionId,
        createTime: tool.dateFormat(),
        userId: this.data.userKey
      };
      logger.log('埋点日志: authRecord 参数:', data);
      web.request({
        url: '/track/authRecord/insert',
        silence: true,
        isSecurity: false,
        isTrackApi: true,
        data
      });
    },
    isCurrentNewUserKey() {
      return wx.getStorageSync('userKey') && wx.getStorageSync('userKey') !== this.data.userKey;
    },
    async getStaticVersion() {
      try {
        const version = await web.request({
          url: '/bmp-app/tcTravel/mini/static/file/version',
          isSecurity: false,
          silence: true
        });
        wx.setStorageSync('staticVersion', version);
      } finally {
        this.getInnerUserKeys();
      }
    },
    async getTrackConfig() {
      const res = await web.request({
        url: '/track/tcTravel/trackConfig',
        isTrackApi: true,
        isSecurity: false,
        silence: true
      });
      this.setData({
        trackFlag: res.isTrack,
        trackInfo: res
      });
    },
    addJumpRecord() {
      web.request({
        url: '/track/merchantJumpRecord/insert',
        isTrackApi: true,
        isSecurity: false,
        data: {
          sceneCode: this.data.opentype.includes('scanqrcode') ? '9999' : this.data.scenecode,
          userId: this.data.userKey,
          source: 'wx336dcaf6a1ecf632',
          bizType: 2,
          anonymousId: this.data.sessionId,
          createTime: tool.dateFormat()
        }
      });
      if (this.data.opentype.includes('scanqrcode_')) {
        const airportCode = this.data.opentype.substring(this.data.opentype.indexOf('_') + 1);
        web.request({
          url: '/bmp-app/tcTravel/mini/userScanCode',
          isSecurity: false,
          data: {
            airportCode,
            scanType: 2
          }
        });
      }
    },
    async getServiceSuspensionInfo() {
      try {
        const result = (await web.request({
          url: '/ysnotice/emergencyNotice/enabled',
          isSecurity: false
        })) || {};
        if (result.content) {
          this.setData({
            suspending: true,
            noticeText: result.content
          });
        } else {
          this.setData({
            suspending: false,
            noticeText: ''
          });
        }
        return Promise.resolve(!!result.content);
      } catch (e) {
        return Promise.reject(e);
      }
    },
    async buinessRequestCommonHandler(options, isInit = false) {
      try {
        const requestResult = await web.request(options);
        return Promise.resolve(requestResult);
      } catch (e) {
        logger.error('buinessRequestCommonHandler error: ', e);
        const {
          data
        } = e || {};
        if (data && data.code) {
          if (data.code == 50301) {
            this.setData({
              suspending: true,
              mode: MODE_TYPE.WELCOME
            });
          } else if (data.code == 401) {
            await this.unAuthRequestHandler();
            if (isInit) {
              this.getUserIndexInfo(true);
            } else {
              this.buinessRequestCommonHandler(options);
            }
          }
        }

        return Promise.reject(e);
      }
    },
    /**
     * 未授权重新请求处理
     */
    unAuthRequestHandler() {
      return new Promise(async (resolve, reject) => {
        wx.removeStorageSync('token');
        if (unAuthReRequestCount >= 2) {
          wx.showToast({
            title: '授权信息发生改变，请退出小程序重试...',
            icon: 'none'
          });
          reject();
        } else {
          try {
            logger.log(`_unAuthRequestHandler reget token...`);
            const token = await web.request({
              url: `/auth-service/tctravel/userAuth/login?appNo=APP1753861018725&userKey=${this.data.userKey}`,
              isSecurity: false
            });
            wx.setStorageSync('token', token);
            unAuthReRequestCount++;
            logger.log(`_unAuthRequestHandler current unAuthReRequestCount`);
            resolve();
          } catch (e) {
            this.trackBaseInfo(2, e && e.data && e.data.error ? e.data.error : '');
            reject(e);
          }
        }
      });
    },
    /**
     * 停止业务数据请求(1、成功/2、失败中断 - 均调用)
     */
    stopBuinessDataRequesting() {
      wx.hideLoading();
      this.setData({
        allBusinessDataLoaded: true
      });
    },
    /**
     * 首页去预约/身份认证
     */
    async mainBusinessHandler() {
      if (this.data.suspending) {
        wx.showToast({
          title: '维护升级中',
          icon: 'none'
        });
        return;
      }
      if (this.data.baseRequestFailure) {
        this.initHandler(true);
        return;
      }
      if (!this.data.allBusinessDataLoaded) {
        wx.showToast({
          title: '数据加载中，请稍等...',
          icon: 'none'
        });
        return;
      }
      // 活体有效期内，通知同程跳转到预约页；活体有效期外，通知同程走授权及检查流程
      if (this.data.userKey && (await this.isInSafeTime())) {
        // this.addButtonClickRecord('易安检插件点击（立即预约）');
        this.toReserve();
      } else {
        // this.data.mode !== MODE_TYPE.NEED_FACE && this.addButtonClickRecord('易安检插件点击（立即预约）');
        this.navigateEventDispatcher({
          path: 'verify',
          additionQueries: `&faceOnly=${this.data.mode === MODE_TYPE.NEED_FACE ? 'Y' : 'N'}`
        });
      }
    },
    /**
     * 首页菜单路由处理
     */
    async menuClickHandler(e) {
      const {
        item
      } = e.currentTarget.dataset;
      logger.log('menuClickHandler item: ', item);
      if (this.data.suspending) {
        wx.showToast({
          title: '维护升级中',
          icon: 'none'
        });
        return;
      }
      if (this.data.baseRequestFailure) {
        this.initHandler(true);
        return;
      }
      if (!this.data.allBusinessDataLoaded) {
        wx.showToast({
          title: '数据加载中，请稍等...',
          icon: 'none'
        });
        return;
      }
      if (item.path === 'instruction') {
        this.addButtonClickRecord('易安检插件点击（服务指南）');
        wx.showToast({
          title: '该功能暂未开放，敬请期待',
          icon: 'none'
        });
        return;
      }
      // this.addButtonClickRecord(
      //     `易安检插件点击（${item.path === 'qAndA' ? '常见问题' : item.path === 'knowledge' ? '安检常识' : '意见反馈'}）`
      // );
      this.navigateEventDispatcher({
        path: item.path
      });
    },
    navigateEventDispatcher({
      path,
      additionQueries = ''
    }) {
      this.addPageViewRecord('', true);
      this.addButtonClickRecord('', true);
      this.triggerEvent('event-navigate', {
        url: `${web.getStaticBaseUrl()}/ly/#/${path}?sourceTag=wechat_miniapp&phone=${this.data.phone || ''}${additionQueries}&userKey=${
                    this.data.userKey || ''
                }`,
        needAuth: !this.data.userKey
      });
    },
    toReserve(e) {
      if (this.data.suspending) {
        wx.showToast({
          title: '维护升级中',
          icon: 'none'
        });
        return;
      }
      this.navigateEventDispatcher({
        path: 'reservation',
        additionQueries: `&btnDescType=${e ? 1 : 2}`
      });
    },
    toMy() {
      if (this.data.suspending) {
        wx.showToast({
          title: '维护升级中',
          icon: 'none'
        });
        return;
      }
      // this.addButtonClickRecord('易安检插件点击（我的）');
      this.navigateEventDispatcher({
        path: 'my'
      });
    },
    async getUserIndexInfo() {
      const userInfo = await this.buinessRequestCommonHandler({
          url: '/bmp-app/tcTravel/mini/userInfo',
          beginWithShowLoading: true,
          endWithHideLoading: false
        },
        true
      );
      logger.log('getUserIndexInfo userInfo: ', userInfo);
      const {
        verify,
        certName,
        certNum,
        phone
      } = userInfo;
      this.data.phone = phone;
      if (!verify) {
        this.stopBuinessDataRequesting();
        this.setData({
          mode: MODE_TYPE.WELCOME
        });
        this.addPageViewRecord('易安检插件曝光（未预约）');
        return;
      }
      this.setData({
        certName,
        certNum
      });
      this.getAllTrips();
    },
    async isInSafeTime() {
      let isSafe = !(await this.buinessRequestCommonHandler({
        url: '/bmp-app/tcTravel/mini/needFaceVerify',
        data: {
          businessCode: 1
        },
        beginWithShowLoading: true,
        endWithHideLoading: false
      }));
      return Promise.resolve(isSafe);
    },
    async getAllTrips(e = {
      currentTarget: {
        dataset: {}
      }
    }) {
      const {
        option = ''
      } = e.currentTarget.dataset;
      logger.log('getAllTrips option: ', option);
      if (option) {
        this.clearTripListTimeoutHandler();
      }
      const list =
        (await this.buinessRequestCommonHandler({
          url: '/bmp-app/tcTravel/mini/eSecurityCheck',
          data: {
            certName: this.data.certName,
            certNum: this.data.certNum
          },
          beginWithShowLoading: true,
          endWithHideLoading: false
        })) || [];

      if (!list.length) {
        this.stopBuinessDataRequesting();
        this.setData({
          simpleTripData: {},
          mode: MODE_TYPE.WELCOME
        });
        this.addPageViewRecord('易安检插件曝光（未预约）');
        return Promise.resolve([]);
      }
      this.setData({
        reservationList: list.map((item) => {
          item.weekDay = tool.getWeekDayString(item.planTime);
          item.terminal = item.hzlName || '';
          item.isOpen = Boolean(item.passageName && item.passageName.length);
          if (typeof item.passageName === 'string') {
            item.passageName = item.passageName.length >= 10 ? `${item.passageName.substr(0, 10)}...` : item.passageName;
          } else {
            const [firstPassageName = ''] = item.passageName || [];
            item.passageName = firstPassageName.length >= 10 ? `${firstPassageName.substr(0, 10)}...` : firstPassageName;
          }
          const [firstPromptTime = ''] = item.promptTime || [];
          item.promptTime = firstPromptTime.split(',');
          if (typeof item.passageCheckMethod !== 'string') {
            const [firstPassageCheckMethod] = item.passageCheckMethod || [];
            item.passageCheckMethod = CheckMethod[firstPassageCheckMethod - 1];
          }
          return item;
        })
      });
      const isSafe = await this.isInSafeTime();
      this.setData({
        isSafe,
        mode: MODE_TYPE[isSafe ? 'DETAIL' : 'NEED_FACE']
      });
      let currentTripIndex = this.data.currentTripIndex;
      if (option) {
        currentTripIndex += option === 'last' ? -1 : 1;
        currentTripIndex < 0 && (currentTripIndex = this.data.reservationList.length - 1);
      }
      currentTripIndex > this.data.reservationList.length - 1 && (currentTripIndex = 0);
      this.setData({
        currentTripIndex
      });
      const simpleTripData = this.data.reservationList[this.data.currentTripIndex];
      this.setData({
        simpleTripData,
        passageInfoIsComplete: !!simpleTripData.terminal,
        passageInfoColLength: !!simpleTripData.terminal ? 3 : 2
      });
      if (this.data.mode === MODE_TYPE.DETAIL) {
        let timeout;
        switch (this.data.simpleTripData.applyStatus) {
          case 3:
            this.setData({
              qrcodeText: this.data.simpleTripData.passageCheckMethod ? '' : '通道已关闭'
            });
            if (this.data.qrcodeText === '通道已关闭') {
              this.addPageViewRecord('易安检插件曝光（通道关闭 - 不展码）');
              this.stopBuinessDataRequesting();
            } else {
              this.getQrCode();
            }
            break;
          case 5:
            this.stopBuinessDataRequesting();
            timeout = this.timeIntervalRiser('reservationList');
            if (timeout === -1 || this.data.qrcodeText === '未查询到结果，请稍后查看') {
              this.setData({
                qrcodeText: '未查询到结果，请稍后查看',
                qrcodeOk: false,
                qrCode: ''
              });
            } else {
              this.setData({
                qrcodeText: '正在预约中',
                qrcodeOk: false,
                qrCode: ''
              });
              tripListTimeId = setTimeout(() => {
                this.getAllTrips();
              }, timeout);
            }

            break;
          case 1:
          case 6:
          case 7:
          case 8:
          case 12:
          case 13:
            this.setData({
              qrcodeText: '预约失败',
              qrcodeOk: false,
              qrCode: ''
            });
            this.stopBuinessDataRequesting();
            this.addPageViewRecord('易安检插件曝光（预约失败 - 不展码）');
            const alertKey = `alert_${this.data.simpleTripData.airportCode}_${this.data.simpleTripData.planTime}`;
            const storageAlertInfo = wx.getStorageSync(alertKey);
            if (!storageAlertInfo || new Date().getDate() !== storageAlertInfo) {
              this.tripfailDetail();
              wx.setStorageSync(alertKey, new Date().getDate());
            }
            break;
          default:
            this.stopBuinessDataRequesting();
            break;
        }
      } else {
        this.stopBuinessDataRequesting();
        this.setData({
          simpleTripData: {}
        });
        this.addPageViewRecord('易安检插件曝光（活体失效 - 不展码）');
      }
      logger.log('getAllTrips-- this.mode: ', this.data.mode);
      logger.log('getAllTrips-- final this.reservationList: ', this.data.reservationList);
      logger.log('getAllTrips-- final this.simpleTripData: ', this.data.simpleTripData);
      return Promise.resolve(this.data.reservationList);
    },
    timeIntervalRiser(type) {
      if (!timeIntervalCallCounter[type]) {
        timeIntervalCallCounter[type] = 0;
      }
      logger.log(`timeIntervalRiser type: ${type}, current call count: ${++timeIntervalCallCounter[type]}`);
      let intervalResult;
      if (timeIntervalCallCounter[type] > 7) {
        intervalResult = -1;
        timeIntervalCallCounter[type] = 0;
      } else {
        intervalResult = callCountIntervalMap[timeIntervalCallCounter[type]] * 1000;
      }
      logger.log(`timeIntervalRiser intervalResult: ${intervalResult}`);
      return intervalResult;
    },
    clearTripListTimeoutHandler() {
      timeIntervalCallCounter['reservationList'] = 0;
      if (tripListTimeId) {
        clearTimeout(tripListTimeId);
        tripListTimeId = '';
      }
    },
    async getQrCode(e = {
      currentTarget: {
        dataset: {}
      }
    }) {
      if (this.data.simpleTripData.applyStatus !== 3) {
        return;
      }
      const {
        manual
      } = e.currentTarget.dataset;
      let {
        qrCodeStrType,
        qrCodeStr
      } = await this.buinessRequestCommonHandler({
        url: '/bmp-app/tcTravel/mini/eSecurity/mhCode',
        data: {
          id: this.data.simpleTripData.sid,
          type: 2
        },
        beginWithShowLoading: true
      });
      if (manual) {
        setTimeout(
          () =>
          wx.showToast({
            title: '刷新成功',
            icon: 'none'
          }),
          300
        );
      } else {
        this.addPageViewRecord('易安检插件曝光（预约成功 - 展码）');
      }
      logger.log('mhQrCode qrCodeStrType: ', qrCodeStrType);
      this.setData({
        qrCode: `${qrCodeStrType === 1 ? 'data:image/png;base64,' : ''}${qrCodeStr.replace('http:', 'https:')}`,
        qrcodeOk: true
      });
      if (!qrCodeTimeId) {
        qrCodeTimeId = setInterval(() => {
          this.getAllTrips();
        }, 1740000);
      }
    },
    /**
     * 行程列表弹窗
     */
    async openTriplistModal() {
      // this.addButtonClickRecord('易安检插件点击（行程列表）');
      this.navigateEventDispatcher({
        path: 'reservationList'
      });
      // this.setData({
      //     modalVisible: true,
      //     modalTitle: '行程列表',
      //     modalCancelText: '我知道了'
      // });
    },
    /**
     * 通道信息弹窗
     */
    async openPassageDetailModal() {
      // this.addButtonClickRecord('易安检插件点击（通道信息）');
      this.navigateEventDispatcher({
        path: 'reservationPassageDetail',
        additionQueries: `&sid=${this.data.simpleTripData.sid}&planTime=${this.data.simpleTripData.planTime}`
      });
      // this.getQuestionnaireStatus();
      // await this.parsePassageInfoDetail();
      // this.setData({
      //     modalVisible: true,
      //     modalTitle: '通道信息',
      //     modalCancelText: '我知道了'
      // });
    },
    /**
     * 个人信息弹窗
     */
    async openPersonalInfoModal() {
      // this.addButtonClickRecord('易安检插件点击（个人信息）');
      this.navigateEventDispatcher({
        path: 'reservationPersonalDetail',
        additionQueries: `&sid=${this.data.simpleTripData.sid}`
      });
      // await this.parsePersonalBaseData();
      // this.setData({
      //     modalVisible: true,
      //     modalTitle: '个人信息',
      //     modalCancelText: '我知道了'
      // });
    },
    modalCancel() {
      if (this.data.modalTitle === '取消预约') {
        this.setData({
          modalTitle: '行程列表',
          modalContent: '',
          modalHasConfirmBtn: false,
          modalCancelText: '我知道了',
          modalHideCloseIcon: false,
          currentTripCancelSid: '',
          modalVisible: true
        });
      } else {
        this.modalValueReset();
      }
    },
    async modalConfirm() {
      if (this.data.modalTitle === '取消预约') {
        await this.buinessRequestCommonHandler({
          url: '/bmp-app/tcTravel/mini/eSecurity/cancelApply',
          data: {
            sid: this.data.currentTripCancelSid
          }
        });
        wx.showToast({
          title: '操作成功',
          icon: 'none'
        });
        this.setData({
          currentTripCancelSid: ''
        });
        this.getAllTrips();
      }
      this.modalValueReset();
    },
    modalValueReset() {
      this.setData({
        modalVisible: false,
        modalTitle: '',
        modalContent: '',
        modalCancelText: '',
        modalHasConfirmBtn: false,
        modalHideCloseIcon: false
      });
    },
    /**
     * 行程失败详情
     */
    tripfailDetail() {
      if (!this.isFailStatus(this.data.simpleTripData.applyStatus)) {
        return;
      }
      // this.data.simpleTripData.applyStatus = 1;
      this.setData({
        modalVisible: true,
        modalTitle: '预约失败',
        modalContent: this.data.simpleTripData.applyStatus == 1 ?
          '很抱歉！您预约的机场预约已满。' :
          this.data.simpleTripData.applyStatus == 6 ?
          '' :
          '很抱歉！您预约的机场通道关闭。',
        modalCancelText: '我知道了'
      });
    },
    isFailStatus(status) {
      return FAIL_STATUS.includes(Number(status));
    },
    /**
     * 取消预约
     */
    tripDelete(e) {
      const {
        item
      } = e.currentTarget.dataset;
      const {
        sid,
        applyStatus
      } = item;
      if (this.data.modalVisible && this.data.modalTitle === '取消预约') {
        return;
      }
      this.setData({
        modalTitle: '取消预约',
        modalContent: `确定${this.isFailStatus(applyStatus) ? '删除' : '取消'}当前行程记录？`,
        modalHasConfirmBtn: true,
        modalCancelText: '取消',
        modalHideCloseIcon: true,
        currentTripCancelSid: sid,
        modalVisible: true
      });
    },
    /**
     * 基本信息详情
     */
    async parsePersonalBaseData() {
      let res = await this.buinessRequestCommonHandler({
        url: `/bmp-app/tcTravel/mini/eSecurity/info`,
        data: {
          id: this.data.simpleTripData.sid
        },
        beginWithShowLoading: true
      });
      logger.log('getCardInfo res: ', res);

      this.setData({
        'baseInfoDetailDisplayData.certName': res.certName,
        'baseInfoDetailDisplayData.certNum': res.certNum,
        'baseInfoDetailDisplayData.sex': res.sex === 1 ? '男' : '女',
        'baseInfoDetailDisplayData.birth': this.birthdayFormatter(res.birthday),
        'baseInfoDetailDisplayData.certName_': '*'.repeat(res.certName.length),
        'baseInfoDetailDisplayData.sex_': '*',
        'baseInfoDetailDisplayData.certNum_': '*'.repeat(res.certNum.length),
        'baseInfoDetailDisplayData.registerPhotoUrl': await this.getDownloadFile(res.registerPhoto, true)
      });
      this.setData({
        'baseInfoDetailDisplayData.birth_': '*'.repeat(this.data.baseInfoDetailDisplayData.birth.length)
      });
      logger.log('this.baseInfoDetailDisplayData: ', this.data.baseInfoDetailDisplayData);
      return Promise.resolve(this.data.baseInfoDetailDisplayData);
    },
    getDownloadFile(url, needAuth = false) {
      return new Promise(async (resolve) => {
        logger.log(`getDownloadFile request params: url: ${url}, needAuth: ${needAuth}`);
        let requestOption = {};
        if (needAuth) {
          const token = wx.getStorageSync('token');
          requestOption.url = `${web.getBaseUrl()}/bmp-app/file/data${encodeURI(url)}`;
          requestOption.header = {
            'Authorization-Cert': token
          };
        } else {
          requestOption.url = `${web.getStaticBaseUrl()}${encodeURI(url)}?v=${web.getCurrentStaticVersion()}`;
        }
        logger.log(`getDownloadFile requestOption: `, requestOption);
        wx.downloadFile({
          ...requestOption,
          success: ({
            tempFilePath,
            statusCode
          }) => {
            logger.log(`getDownloadFile downloadFile result: tempFilePath: `, tempFilePath, 'statusCode: ', statusCode);
            if (statusCode === 200 && tempFilePath && tempFilePath.indexOf('.json') === -1 && tempFilePath.indexOf('.other') === -1) {
              resolve(tempFilePath);
            }
          }
        });
      });
    },
    /**
     * 生日格式化
     * @param {Object} birthday
     */
    birthdayFormatter(birthday) {
      if (!birthday || birthday.length != 8) {
        return '';
      }
      let month = birthday.substr(4, 2);
      let date = birthday.substr(6, 2);
      if (month.startsWith('0')) {
        month = month.substr(1);
      }
      if (date.startsWith('0')) {
        date = date.substr(1);
      }
      return `${birthday.substr(0, 4)}年${month}月${date}日`;
    },
    modalTitleIconClick() {
      this.setData({
        baseInfoDetailAllAnonymous: !this.data.baseInfoDetailAllAnonymous
      });
    },
    /**
     * 通道详情
     */
    async parsePassageInfoDetail() {
      this.setData({
        rawPassInfo: await this.buinessRequestCommonHandler({
          url: '/bmp-app/tcTravel/mini/eSecurity/detail',
          data: {
            sid: this.data.simpleTripData.sid
          },
          beginWithShowLoading: true
        }),
        passageTabs: [],
        passagesInfoList: []
      });
      logger.log('parsePassageInfoDetail- this.rawPassInfo: ', this.data.rawPassInfo);
      let map = this.data.rawPassInfo.passageInfoMap;
      for (let key in map) {
        let group = map[key];
        if (group.length === 0) {
          continue;
        }
        group.map((item) => {
          item.hzlName = key;
          this.passageItemHandler(item, key);
          this.setData({
            passagesInfoList: this.data.passagesInfoList.concat([item])
          });
        });
      }
      this.setData({
        currentPassageInfo: this.data.passagesInfoList[this.data.currentTab]
      });
      this.setData({
        'currentPassageInfo.passageShortInfo': `${this.data.rawPassInfo.airportName}${this.data.currentPassageInfo.hzlName + '航站楼'}${
                    this.data.currentPassageInfo.nameStr
                }`,
        'currentPassageInfo.customerPhone': this.data.rawPassInfo.customerPhone
      });

      logger.log('parsePassageInfoDetail- this.currentPassageInfo: ', this.data.currentPassageInfo);
      logger.log('parsePassageInfoDetail- this.passageTabs: ', this.data.passageTabs);
      logger.log('parsePassageInfoDetail- this.passagesInfoList: ', this.data.passagesInfoList);
      this.passageImageHandler(this.data.passagesInfoList, 0);
      return Promise.resolve(this.data.passagesInfoList);
    },
    /**
     * 通道每个细项处理
     */
    passageItemHandler(item, key = '') {
      item.nameStr =
        typeof item.passageName === 'string' ?
        this.passNameFixer(item.passageName) :
        item.passageName.map((each) => this.passNameFixer(each)).join('、');
      let prefix = `${key}${key ? ' - ' : ''}`;
      this.setData({
        passageTabs: this.data.passageTabs.concat([{
          name: item.nameStr,
          shortName: item.nameStr.length >= 10 ? `${prefix}${item.nameStr.substr(0, 10)}...` : `${prefix}${item.nameStr}`,
          hzlName: key
        }])
      });
      item.descriptionGroup = item.description ? item.description.split('\n') : [];
      item.promptTime = item.promptTime && typeof item.promptTime === 'string' ? item.promptTime.split(',').join(' | ') : item.promptTime;
      item.imgPathArray = [];
      for (let prop of this.data.passageImageProps) {
        if (item[prop]) {
          item.imgPathArray.push(item[prop]);
        }
      }
      item.passageCheckMethod = item.passageCheckMethod.replace('或', '&');
      return item;
    },
    passNameFixer(name) {
      return name.length >= 2 && name.substr(name.length - 2) === '通道' ? name : `${name}通道`;
    },
    /**
     * 通道图片下载后排序
     * 分割下载，先下载首个通道模块的图片并返回，再陆续下载剩余通道的图片
     */
    async passageImageHandler(passageInfos, num, key) {
      logger.log('passageImageHandler-- passageInfos, num: ', passageInfos, num);
      let currentImagePathArray = passageInfos[0].imgPathArray;
      this.setData({
        [`passagesInfoList[${num}].imgInfo`]: []
      });
      let promiseArray = [];
      for (let index in currentImagePathArray) {
        promiseArray.push(
          new Promise(async (resolve) =>
            resolve({
              url: await this.getDownloadFile(`/data${currentImagePathArray[index]}`),
              orderNum: index
            }))
        );
      }
      Promise.all(promiseArray)
        .then((results) => {
          results = results.sort((a, b) => a.orderNum - b.orderNum);
          for (let i in results) {
            this.setData({
              [`passagesInfoList[${num}].imgInfo`]: this.data.passagesInfoList[num].imgInfo.concat(results[i])
            });
          }
          logger.log('passageImageHandler-- this.passagesInfoList: ', this.data.passagesInfoList);
          logger.log('passageImageHandler-- num: key: ', num, key);
          // 为首个时，展示当前通道图片
          if (num === 0 || key === 0) {
            this.setData({
              'currentPassageInfo.imgInfo': this.data.passagesInfoList[0].imgInfo,
              showImageSwiper: true
            });
          }
          if (passageInfos.length > 1) {
            setTimeout(() => {
              this.passageImageHandler(passageInfos.slice(1), ++num, key);
            });
          }
        })
        .catch((e) => {
          this.$logger.error('promise all error:', e);
        });
    },
    changeTab(e) {
      const {
        index
      } = e.currentTarget.dataset;
      this.setData({
        currentTab: index,
        currentPassageInfo: this.data.passagesInfoList[index],
        'currentPassageInfo.passageShortInfo': `${this.data.rawPassInfo.airportName}${this.data.currentPassageInfo.hzlName + '航站楼'}${
                    this.data.currentPassageInfo.nameStr
                }`,
        'currentPassageInfo.customerPhone': this.data.rawPassInfo.customerPhone
      });
      logger.log('changeTab-- currentPassageInfo: ', this.data.currentPassageInfo);
      this.setData({
        showImageSwiper: false
      });
    },
    async getQuestionnaireStatus() {
      const data = {
        sid: this.data.simpleTripData.sid,
        bookTime: this.data.simpleTripData.planTime,
        source: 1
      };
      const result = await this.buinessRequestCommonHandler({
        url: '/bmp-app/tcTravel/mini/questionnaireIsPush',
        data
      });
      logger.log('getQuestionnaireStatus result: ', result);
      this.setData({
        questionnaireHintVisible: result === 1
      });
    },
    makePhoneCall(e) {
      const {
        phone
      } = e.currentTarget.dataset;
      wx.makePhoneCall({
        phoneNumber: phone
      });
    },
    handleSwipeChange(e) {
      logger.log('Swipe changed to index: ', e.detail.current);
      this.setData({
        currentSwiperIndex: e.detail.current
      });
    },
    /**
     * @deprecated
     */
    openQuestionnaireUrl() {
      //  跳转同程小程序的webview，导向易安检问卷H5页
    },
    qrCodeError(e) {
      // this.setData({
      //     modalTitle: '二维码加载失败',
      //     modalContent: JSON.stringify(e),
      //     modalCancelText: '我知道了',
      //     modalHasConfirmBtn: false,
      //     modalVisible: true
      // });
      // wx.showToast({
      //     title: 'error: ' + JSON.stringify(e),
      //     icon: 'none'
      // });
    },
    qrCodeLoad(e) {
      // this.setData({
      //     modalTitle: '二维码加载完毕',
      //     modalContent: JSON.stringify(e),
      //     modalCancelText: '我知道了',
      //     modalHasConfirmBtn: false,
      //     modalVisible: true
      // });
    },
    addPageViewRecord(event = '', sendInstantly = false) {
      if (!this.data.trackFlag) {
        return;
      }
      const pageViewList = [...this.data.trackData.pageViewList];
      logger.log(`埋点日志: addPageViewRecord === before pageViewList: `, [...pageViewList]);
      if (event) {
        const record = {
          event,
          pageTitle: '插件首页',
          pagePath: '/',
          lastPageTitle: '',
          lastPagePath: '',
          createTime: tool.dateFormat(),
          anonymousId: this.data.sessionId,
          userId: this.data.userKey,
          appNo: 'APP1753861018725'
        };
        pageViewList.push(record);
      }
      logger.log(`埋点日志: getLastPage === after pageViewList: `, pageViewList);
      this.trackBatchDataSendHandler({
        listSize: pageViewList.length,
        storeDataName: 'pageViewList',
        sendInstantly,
        sendCallback: (immediately = false) => {
          const data = immediately ? pageViewList : [...this.data.trackData.pageViewList];
          logger.log('埋点日志: trackBatchDataSendHandler pageViewList sendCallback 数据: ', data);
          if (!data || data.length === 0) {
            return;
          }
          logger.log('埋点日志: pageView即将发送数据...');
          web.request({
            url: '/track/tcTravel/pageView/batchInsert',
            data,
            isTrackApi: true,
            isSecurity: false,
            silence: true
          });
          this.setData({
            'trackData.pageViewList': []
          });
          logger.log('埋点日志: pageViewList数据发送完毕...');
        },
        otherCallback: (immediately = false) => {
          const toSetList = immediately ? pageViewList : [...this.data.trackData.pageViewList];
          logger.log('埋点日志: pageViewList otherCallback immediately: ', immediately);
          logger.log(`埋点日志: addPageViewRecord === trackBatchDataSendHandler 准备执行store设置 toSetList: `, [...toSetList]);
          this.setData({
            'trackData.pageViewList': toSetList
          });
        }
      });
    },
    addButtonClickRecord(buttonName = '', sendInstantly = false) {
      if (!this.data.trackFlag) {
        return;
      }
      const buttonClickList = [...this.data.trackData.buttonClickList];
      logger.log(`埋点日志: addButtonClickRecord --- before buttonClickList: `, [...buttonClickList]);
      if (buttonName) {
        const record = {
          buttonName,
          pageTitle: '插件首页',
          pagePath: '/',
          businessCode: 2,
          createTime: tool.dateFormat(),
          anonymousId: this.data.sessionId,
          userId: this.data.userKey,
          appNo: 'APP1753861018725'
        };
        buttonClickList.push(record);
      }
      logger.log(`埋点日志: getLastPage === after buttonClickList: `, buttonClickList);
      this.trackBatchDataSendHandler({
        listSize: buttonClickList.length,
        storeDataName: 'buttonClickList',
        sendInstantly,
        sendCallback: (immediately = false) => {
          const data = immediately ? buttonClickList : [...this.data.trackData.buttonClickList];
          logger.log('埋点日志: trackBatchDataSendHandler buttonClickList sendCallback 数据: ', data);
          if (!data || data.length === 0) {
            return;
          }
          logger.log('埋点日志: buttonClickList即将发送数据...');
          web.request({
            url: '/track/tcTravel/buttonClick/batchInsert',
            data,
            isTrackApi: true,
            isSecurity: false,
            silence: true
          });
          this.setData({
            'trackData.buttonClickList': []
          });
          logger.log('埋点日志: buttonClickList数据发送完毕...');
        },
        otherCallback: (immediately = false) => {
          const toSetList = immediately ? buttonClickList : [...this.data.trackData.buttonClickList];
          logger.log('埋点日志: buttonClickList otherCallback immediately: ', immediately);
          logger.log(`埋点日志: addButtonClickRecord === trackBatchDataSendHandler 准备执行store设置 toSetList: `, [...toSetList]);
          this.setData({
            'trackData.buttonClickList': toSetList
          });
        }
      });
    },
    /**
     * 批量埋点数据发送处理
     */
    async trackBatchDataSendHandler({
      listSize = 0,
      storeDataName = '',
      extraCondition = true,
      sendCallback = () => {},
      otherCallback = () => {},
      sendInstantly = false
    } = {}) {
      const {
        limitNum
      } = this.data.trackInfo || {};
      // 满足发送的场景：
      // A、待发送数据多于0且具有立刻发送标志；
      // B、同时满足以下两点条件：
      // 1、批量数据长度大于等于批量发送数据最大值 or 达到了定时器发送时间且大于等于批量发送数据触发值
      // 2、满足extraCondition参数为true的条件
      if (listSize && sendInstantly) {
        logger.log(`埋点日志: ${storeDataName}埋点触发立即发送机制，即将发送...`);
        sendCallback.call(null, true);
      } else if (listSize >= limitNum && extraCondition) {
        logger.log(`埋点日志: ${storeDataName}埋点数据长度${listSize}达到发送长度最大值${limitNum}, 即将发送...`);
        sendCallback.call(null, true);
      } else {
        logger.log(`埋点日志: ${storeDataName}埋点数据长度${listSize}未达到发送长度最大值${limitNum || ''}...`);
        this.trackBatchDataClockSetting({
          storeDataName,
          extraCondition,
          sendCallback,
          otherCallback
        });
      }
    },
    /**
     * 批量埋点数据定时发送设置
     */
    trackBatchDataClockSetting({
      storeDataName = '',
      extraCondition,
      sendCallback = () => {},
      otherCallback = () => {},
      fromTimeout = false
    }) {
      otherCallback.call(null, !fromTimeout);
      const {
        timeSendingDataNumberThreshold,
        sendIntervalTime
      } = this.data.trackInfo || {};
      sendIntervalTime &&
        !trackTimeId[storeDataName] &&
        (trackTimeId[storeDataName] = setTimeout(async () => {
          logger.log(`埋点日志: 定时器(id: ${trackTimeId[storeDataName]})执行...`);
          const storeData = [...this.data.trackData[storeDataName]];
          logger.log(`埋点日志: 当前${storeDataName}数据: `, storeData);
          if (storeData.length >= timeSendingDataNumberThreshold && extraCondition) {
            logger.log(
              `埋点日志: ${storeDataName}埋点数据长度${storeData.length}达到定时发送长度阈值${timeSendingDataNumberThreshold}, 即将发送...`
            );
            sendCallback();
          } else {
            logger.log(`埋点日志: ${storeDataName}埋点数据长度${storeData.length}未达到发送长度阈值${timeSendingDataNumberThreshold}`);
            this.trackBatchDataClockSetting({
              storeDataName,
              extraCondition,
              otherCallback,
              fromTimeout: true
            });
          }
          if (trackTimeId[storeDataName]) {
            clearTimeout(trackTimeId[storeDataName]);
            logger.log(`埋点日志: 定时器(id: ${trackTimeId[storeDataName]})清除...`);
            trackTimeId[storeDataName] = undefined;
          }
        }, sendIntervalTime * 1000));
    }
  }
});