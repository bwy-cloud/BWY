<template><view class="container"><view class="card" v-for="m in list" :key="m._id"><view class="title" style="font-size:32rpx">{{m.title}}</view><view class="sub">{{m.content}}</view><view class="tag">{{m.type}}</view></view></view></template>
<script>
export default { data(){return {list:[]}}, async onShow(){ const user=uni.getStorageSync('user')||{}; this.list=await this.$api.listMessages({userId:user._id}); } }
</script>
