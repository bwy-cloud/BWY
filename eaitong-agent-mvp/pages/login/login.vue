<template>
  <view class="container">
    <view class="card">
      <view class="title">e爱通登录</view>
      <view class="sub">用于体验遗体捐献服务平台 MVP 流程。</view>
      <input class="input" v-model="phone" placeholder="请输入手机号" />
      <input class="input" v-model="name" placeholder="请输入姓名" />
      <button class="btn" @click="login">进入系统</button>
    </view>
  </view>
</template>
<script>
export default { data(){return {phone:'13800000000', name:'测试用户'}}, methods:{ async login(){ const user=await this.$api.login({phone:this.phone,name:this.name}); uni.setStorageSync('user', user); uni.reLaunch({url:'/pages/index/index'}); } } }
</script>
