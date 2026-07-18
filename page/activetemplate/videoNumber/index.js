var t = require("../../../@babel/runtime/helpers/interopRequireDefault").default,
  e = require("../../../@babel/runtime/helpers/regeneratorRuntime"),
  a = require("../../../@babel/runtime/helpers/asyncToGenerator"),
  s = t(require("../../../util/common")),
  i = require("../../../util/userInfo"),
  o = (t(require("../../../util/util")), require("./util")),
  n = o.ajax,
  r = o.go;
getApp();
Page({
  data: {
    taskDetail: {},
    taskInfo: {},
    taskStatus: -1,
    avatarUrl: "https://file.40017.cn/img140017cnproduct/touch/pushcode/videonum/head_portrait.png",
    userProfile: {},
    tempFilePaths: "",
    videoList: [],
    showUpload: !1,
    isImpowerPopup: !1,
    btnText: "",
    isShowGoImpower: !1,
    isShowExample: !1,
    isLoading: !0,
    emptyText: "活动已结束",
    isEmpty: !1,
    isGray: !1,
    bgColor: ""
  },
  taskId: "",
  isLock: !1,
  onLoad: function(t) {
    this.taskId = t.taskId, this.getTask(), this.getUserProfile()
  },
  onShow: function() {},
  onReady: function() {},
  init: function() {},
  getTask: function() {
    var t = this;
    n({
      url: "wechatchsoperateapi/task/detailTask",
      methods: "post",
      data: {
        taskId: this.taskId
      }
    }).then((function(e) {
      var a = e.data || {};
      if (t.setData({
          isLoading: !1
        }), 0 == a.retCode && a.isSucceed) {
        7 == (a = a.content).status && t.setData({
          isEmpty: !0
        });
        var s = a.itemList[0] || {},
          i = JSON.parse(s.rule);
        if ("TYPE_CHANNELS_SUBSCRIBE" == s.itemType) t.setData({
          taskStatus: 0,
          taskInfo: i
        });
        else if ("TYPE_CHANNELS_LIKE" == s.itemType) {
          var o = [];
          a.itemList.forEach((function(t) {
            var e = JSON.parse(t.rule);
            o.push(e)
          })), t.setData({
            taskStatus: 1,
            videoList: o,
            taskInfo: i
          })
        }
        t.btnText(a.status, s), t.setData({
          taskDetail: a,
          isGray: !1,
          bgColor: a.bgColor
        }), wx.setNavigationBarTitle({
          title: a.name
        }), t.trackEvent("曝光", "任务", "^进入^任务id:".concat(t.taskId, "^空态页面:").concat(7 == a.status ? "是" : "否", "^")), t.trackEvent("曝光", "任务描述", "^任务类型:".concat("TYPE_CHANNELS_SUBSCRIBE" == s.itemType ? "关注视频号" : "点赞视频内容", "^任务id:").concat(t.taskId, "^"))
      } else t.setData({
        isEmpty: !0,
        emptyText: "活动异常，请稍后再试"
      })
    })).catch((function(e) {
      t.setData({
        isEmpty: !0,
        emptyText: "活动异常，请稍后再试"
      })
    }))
  },
  btnText: function(t, e) {
    var a;
    switch (t) {
      case 1:
        a = "上传截图";
        break;
      case 2:
      case 6:
        a = "审核失败 重新上传";
        break;
      case 3:
        a = "领取奖励";
        break;
      case 4:
        a = "已领奖"
    }
    this.setData({
      btnText: a
    }), this.trackEvent("曝光", "任务状态", "^任务类型:".concat("TYPE_CHANNELS_SUBSCRIBE" == e.itemType ? "关注视频号" : "点赞视频内容", "^按钮文案:").concat(a, "^任务id:").concat(this.taskId, "^"))
  },
  getUserProfile: function() {
    var t = this;
    return a(e().mark((function a() {
      return e().wrap((function(e) {
        for (;;) switch (e.prev = e.next) {
          case 0:
            n({
              url: "wechatchsoperateapi/userInfo/get",
              methods: "post"
            }).then((function(e) {
              var a = e.data || {};
              0 == a.retCode && a.isSucceed && (a = a.content || {}, t.setData({
                userProfile: a
              }), t.trackEvent("曝光", "用户账号授权", "^用户账号授权^授权为空:".concat(a.avatarUrl && a.nickName ? "否" : "是", "^")))
            }));
          case 1:
          case "end":
            return e.stop()
        }
      }), a)
    })))()
  },
  refreshNickName: function(t) {
    var e = t.detail.value;
    this.setData({
      "userProfile.nickName": e
    }), console.log("昵称更新", t), this.trackEvent("点击", "用户账号授权_弹框", "^用户账号授权_弹框^模块:昵称^")
  },
  onChooseAvatar: function(t) {
    var e = t.detail.avatarUrl,
      a = this;
    (0, i.getUnionid)((function(t, s, i, o) {
      wx.uploadFile({
        url: "https://wx.17u.cn/wechatchsoperateapi/task/uploadImg",
        filePath: e,
        name: "file",
        formData: {
          file: e,
          taskId: a.taskId
        },
        header: {
          platform: "WX_MP",
          userToken: o
        },
        success: function(t) {
          if (console.log("上传成功", JSON.parse(t.data)), 0 == (t = JSON.parse(t.data)).retCode && t.isSucceed) {
            var e = t.content || {};
            a.setData({
              "userProfile.avatarUrl": e.imgUrl
            })
          }
        },
        fail: function(t) {}
      })
    })), console.log("头像更新", t), this.trackEvent("点击", "用户账号授权_弹框", "^用户账号授权_弹框^模块:头像^")
  },
  openUpload: function() {
    this.setData({
      showUpload: !this.data.showUpload,
      tempFilePaths: ""
    }), this.data.showUpload ? this.trackEvent("曝光", "上传截图弹框", "^上传截图弹框^") : this.trackEvent("点击", "上传截图弹框", "^上传截图弹框^按钮文案:取消^")
  },
  receiveTask: function() {
    var t = this;
    n({
      url: "wechatchsoperateapi/task/receiveTask",
      methods: "post",
      data: {
        taskId: this.taskId
      }
    }).then((function(e) {
      var a = e.data || {};
      0 == a.retCode && a.isSucceed ? t.uploadImg() : (t.isLock = !1, wx.showToast({
        title: a.retMsg || "上传失败",
        icon: "none"
      }))
    }))
  },
  chooseImg: function() {
    var t = this,
      e = t.data.taskDetail.itemTarget;
    wx.chooseImage({
      count: e,
      sizeType: ["compressed"],
      sourceType: ["album"],
      success: function(a) {
        var s = a.tempFilePaths;
        console.log("成功", s);
        var i = t.data.tempFilePaths || [];
        s.forEach((function(t) {
          i.push(t)
        })), i = i.slice(0, e), t.setData({
          tempFilePaths: i
        })
      },
      fail: function(t) {
        console.error("选择图片失败：", t)
      }
    })
  },
  confirmSub: function() {
    var t = this;
    if (!this.isLock) {
      this.isLock = !0;
      var e = this.data.tempFilePaths,
        a = this.data.taskDetail;
      if (e.length < a.itemTarget) return wx.showToast({
        title: "请上传".concat(a.itemTarget, "张图"),
        icon: "none"
      }), void(this.isLock = !1);
      1 == a.status ? wx.tcUtil.debounce((function() {
        t.receiveTask()
      }), 200)() : this.uploadImg(), this.trackEvent("点击", "上传截图弹框", "^上传截图弹框^按钮文案:确认提交^")
    }
  },
  uploadImg: function() {
    var t = this;
    this.setData({
      showUpload: !1
    });
    var e = this.data.tempFilePaths;
    (0, i.getUnionid)((function(a, s, i, o) {
      console.log("sectoken", e);
      var n = t,
        r = [],
        c = 0;
      e.forEach((function(a, s) {
        console.log(a, s), wx.uploadFile({
          url: "https://wx.17u.cn/wechatchsoperateapi/task/uploadImg",
          filePath: a,
          name: "file",
          formData: {
            file: a,
            taskId: n.taskId
          },
          header: {
            platform: "WX_MP",
            userToken: o
          },
          success: function(a) {
            if (console.log("上传成功", JSON.parse(a.data)), t.isLock = !1, 0 == (a = JSON.parse(a.data)).retCode && a.isSucceed) {
              var s = a.content || {};
              r.push(s.imgUrl), ++c == e.length && n.uploadImgList(r)
            } else t.isLock = !1, wx.showToast({
              title: "上传失败",
              icon: "none"
            })
          },
          fail: function(t) {
            console.log("上传失败", t), wx.showToast({
              title: "上传失败",
              icon: "none"
            })
          }
        })
      }))
    }))
  },
  uploadImgList: function(t) {
    var e = this;
    this.setData({
      btnText: "上传成功 等待审核",
      isGray: !0
    }), n({
      url: "wechatchsoperateapi/task/doTaskItem",
      methods: "post",
      data: {
        imgList: t,
        taskId: this.taskId
      }
    }).then((function(t) {
      var a = t.data || {};
      0 == a.retCode && a.isSucceed ? (e.getTask(), wx.showToast({
        title: "审核成功",
        icon: "none"
      })) : (e.getTask(), wx.showToast({
        title: a.retMsg || "审核失败",
        icon: "none"
      }))
    }))
  },
  deleteImg: function() {
    var t = this.data.tempFilePaths.slice(0, this.data.tempFilePaths.length - 1);
    this.setData({
      tempFilePaths: t
    })
  },
  openVideo: function(t) {
    var e = t.currentTarget.dataset.item;
    wx.openChannelsActivity({
      finderUserName: e.finderUserName,
      feedId: e.feedId,
      success: function(t) {
        console.log("成功")
      },
      fail: function(t) {
        console.log(t)
      }
    }), this.trackEvent("点击", "任务描述", "^任务类型:".concat(0 == this.data.taskStatus ? "关注视频号" : "点赞视频内容", "^视频号账号:").concat(e.finderUserName, "^feedid:").concat(e.feedId, "^任务id:").concat(this.taskId, "^"))
  },
  goFollow: function() {
    var t = this.data.taskInfo.finderUserName;
    wx.openChannelsUserProfile({
      finderUserName: t,
      success: function(t) {
        console.log("跳转成功", t)
      },
      fail: function(t) {
        console.error("跳转失败", t)
      }
    }), this.trackEvent("点击", "任务描述", "^任务类型:".concat(0 == this.data.taskStatus ? "关注视频号" : "点赞视频内容", "^视频号账号:").concat(t, "^feedid:null^任务id:").concat(this.taskId, "^"))
  },
  openImpower: function() {
    this.showImpowerPopup(1)
  },
  showImpowerPopup: function(t) {
    if (this.setData({
        isImpowerPopup: !this.data.isImpowerPopup,
        isShowGoImpower: !1
      }), 1 == t) this.trackEvent("点击", "引导用户账号授权", "^引导用户账号授权^按钮文案:去授权^"), this.trackEvent("曝光", "用户账号授权_弹框", "^用户账号授权_弹框^");
    else if (this.data.isImpowerPopup) {
      var e = this.data.userProfile;
      this.trackEvent("点击", "用户账号授权", "^用户账号授权^授权为空:".concat(e.avatarUrl && e.nickName ? "否" : "是", "^")), this.trackEvent("曝光", "用户账号授权_弹框", "^用户账号授权_弹框^")
    } else this.trackEvent("点击", "用户账号授权_弹框", "^用户账号授权_弹框^模块:跳过^")
  },
  goRule: function() {
    var t = this.data.taskDetail.rule;
    r(t), this.trackEvent("点击", "规则", "^规则^")
  },
  receiveTaskBtn: function() {
    var t = this;
    if (!this.data.isGray) {
      var e = this.data.taskDetail.status,
        a = this.data.userProfile;
      if (this.trackEvent("点击", "任务状态", "^任务类型:".concat(0 == this.data.taskStatus ? "关注视频号" : "点赞视频内容", "^按钮文案:").concat(this.data.btnText, "^任务id:").concat(this.taskId, "^")), !(1 != e || a.nickName && a.avatarUrl)) return this.closeGoImpower(), void this.trackEvent("曝光", "引导用户账号授权", "^引导用户账号授权^");
      1 != e && 6 != e && 2 != e ? 3 != e || wx.tcUtil.debounce((function() {
        t.receiveAward()
      }), 200)() : this.openUpload()
    }
  },
  receiveAward: function() {
    var t = this;
    n({
      url: "wechatchsoperateapi/task/receivePrize",
      methods: "post",
      data: {
        taskId: this.taskId
      }
    }).then((function(e) {
      var a = e.data || {};
      0 == a.retCode && a.isSucceed ? (t.getTask(), wx.showToast({
        title: "领取成功",
        icon: "none"
      })) : wx.showToast({
        title: "领取失败",
        icon: "none"
      })
    }))
  },
  updateMsg: function() {
    var t = this;
    this.trackEvent("点击", "用户账号授权_弹框", "^用户账号授权_弹框^模块:确定^");
    var e = this.data.userProfile;
    e.nickName && e.avatarUrl ? n({
      url: "wechatchsoperateapi/userInfo/report",
      methods: "post",
      data: {
        nickName: e.nickName,
        avatarUrl: e.avatarUrl
      }
    }).then((function(e) {
      var a = e.data || {};
      0 == a.retCode && a.isSucceed ? wx.showToast({
        title: "更新成功",
        icon: "none"
      }) : wx.showToast({
        title: "更新失败",
        icon: "none"
      }), t.setData({
        isImpowerPopup: !1
      })
    })) : wx.showToast({
      title: "头像昵称不能为空",
      icon: "none"
    })
  },
  closeGoImpower: function() {
    this.setData({
      isShowGoImpower: !this.data.isShowGoImpower
    }), this.data.isShowGoImpower || this.trackEvent("点击", "引导用户账号授权", "^引导用户账号授权^按钮文案:取消^")
  },
  closeExamplePopup: function() {
    this.setData({
      isShowExample: !this.data.isShowExample
    })
  },
  trackEvent: function(t, e, a) {
    t = t || "点击", a = "".concat(a), console.log("value", t, a, e), s.default.newEv({
      pagename: "/page/activetemplate/videoNumber/index",
      productCode: 2e3,
      label: e,
      value: a,
      category: "视频号任务详情",
      action: t
    })
  }
});