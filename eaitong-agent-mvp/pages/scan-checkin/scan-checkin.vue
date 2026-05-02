<template><view class="container"><view class="card"><view class="title">扫码签到</view><view class="sub">MVP 中可用模拟签到完成流程。</view><button class="btn" @click="checkin">模拟签到</button></view></view></template>
<script>
export default { methods:{ async checkin(){ const user=uni.getStorageSync('user')||{}; await this.$api.createCheckin({userId:user._id, scene:'offline_service', code:'DEMO_QR'}); uni.showToast({title:'签到成功'}); } } }
</script>
