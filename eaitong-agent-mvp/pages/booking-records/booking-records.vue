<template><view class="container"><view class="card" v-for="b in list" :key="b._id"><view class="title" style="font-size:32rpx">{{b.contactName}} - {{b.city}}</view><view class="sub">{{b.remark}}</view><view class="tag">{{statusText[b.status] || b.status}}</view></view></view></template>
<script>
export default { data(){return {list:[], statusText:{pending:'待审核',approved:'已通过',rejected:'未通过'}}}, async onShow(){ const user=uni.getStorageSync('user')||{}; this.list=await this.$api.listBookings({userId:user._id}); } }
</script>
