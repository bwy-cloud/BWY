const cloudName = 'admin-center'

function call(action, data = {}) {
  return uniCloud.callFunction({
    name: cloudName,
    data: { action, data }
  }).then(res => {
    const result = res.result || {}
    if (!result.success) throw new Error(result.message || '接口调用失败')
    return result.data
  })
}

export default {
  login: data => call('user.login', data),
  createBooking: data => call('booking.create', data),
  listBookings: data => call('booking.list', data),
  getBooking: data => call('booking.detail', data),
  updateBookingStatus: data => call('booking.audit', data),
  listMessages: data => call('message.list', data),
  createCheckin: data => call('checkin.create', data),
  adminStats: data => call('admin.stats', data)
}
