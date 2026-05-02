<template>
  <view class="container">
    <view class="card">
      <view class="title">e爱通遗体捐献服务平台</view>
      <view class="sub">连接捐献意愿登记、预约审核、消息反馈与现场签到，形成公益服务闭环。</view>
    </view>
    <view class="card" v-for="item in menus" :key="item.url" @click="go(item.url)">
      <view class="title" style="font-size:32rpx">{{item.name}}</view>
      <view class="sub">{{item.desc}}</view>
    </view>
  </view>
</template>
<script>
export default { data(){return {menus:[
  {name:'预约登记',desc:'填写捐献咨询与服务预约信息',url:'/pages/booking/booking'},
  {name:'预约记录',desc:'查看审核进度与历史记录',url:'/pages/booking-records/booking-records'},
  {name:'信息查询',desc:'查询政策、流程和常见问题',url:'/pages/info-query/info-query'},
  {name:'消息中心',desc:'接收审核和服务提醒',url:'/pages/message-center/message-center'},
  {name:'扫码签到',desc:'线下服务或志愿活动签到',url:'/pages/scan-checkin/scan-checkin'}
]}}, onShow(){ if(!uni.getStorageSync('user')) uni.reLaunch({url:'/pages/login/login'}) }, methods:{go(url){uni.navigateTo({url})}} }
</script>
