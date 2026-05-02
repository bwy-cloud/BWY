<template>
  <view class="container">
    <view class="card">
      <view class="title">预约登记</view>
      <input class="input" v-model="form.contactName" placeholder="联系人姓名" />
      <input class="input" v-model="form.phone" placeholder="联系电话" />
      <input class="input" v-model="form.city" placeholder="所在城市" />
      <textarea class="input" v-model="form.remark" placeholder="咨询内容或特殊说明" />
      <button class="btn" @click="submit">提交预约</button>
    </view>
  </view>
</template>
<script>
export default { data(){return {form:{contactName:'',phone:'',city:'',remark:''}}}, methods:{ async submit(){ const user=uni.getStorageSync('user')||{}; await this.$api.createBooking({...this.form,userId:user._id}); uni.showToast({title:'提交成功'}); setTimeout(()=>uni.navigateTo({url:'/pages/booking-records/booking-records'}),800); } } }
</script>
