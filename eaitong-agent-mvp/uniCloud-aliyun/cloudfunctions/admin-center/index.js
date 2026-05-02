'use strict';
const db = uniCloud.database();
const _ = db.command;
const now = () => Date.now();
const ok = data => ({ success: true, data });
const fail = message => ({ success: false, message });

exports.main = async (event) => {
  const { action, data = {} } = event || {};
  try {
    switch (action) {
      case 'user.login': return ok(await userLogin(data));
      case 'booking.create': return ok(await bookingCreate(data));
      case 'booking.list': return ok(await bookingList(data));
      case 'booking.detail': return ok(await bookingDetail(data));
      case 'booking.audit': return ok(await bookingAudit(data));
      case 'message.list': return ok(await messageList(data));
      case 'checkin.create': return ok(await checkinCreate(data));
      case 'admin.stats': return ok(await adminStats());
      default: return fail('未知 action：' + action);
    }
  } catch (e) {
    return fail(e.message || '服务器异常');
  }
};

async function userLogin(data) {
  if (!data.phone) throw new Error('手机号不能为空');
  const col = db.collection('donation_users');
  const existed = await col.where({ phone: data.phone }).limit(1).get();
  if (existed.data.length) return existed.data[0];
  const user = { name: data.name || '匿名用户', phone: data.phone, role: 'user', createdAt: now() };
  const res = await col.add(user);
  return { _id: res.id, ...user };
}

async function bookingCreate(data) {
  if (!data.userId) throw new Error('缺少 userId');
  if (!data.contactName || !data.phone) throw new Error('联系人和电话不能为空');
  const booking = { ...data, status: 'pending', createdAt: now(), updatedAt: now() };
  const res = await db.collection('donation_bookings').add(booking);
  await db.collection('donation_messages').add({ userId: data.userId, title: '预约已提交', content: '您的预约已提交，工作人员将尽快审核。', type: 'booking', read: false, createdAt: now() });
  return { _id: res.id, ...booking };
}

async function bookingList(data) {
  const where = data.userId ? { userId: data.userId } : {};
  const res = await db.collection('donation_bookings').where(where).orderBy('createdAt','desc').get();
  return res.data;
}

async function bookingDetail(data) {
  if (!data._id) throw new Error('缺少预约 ID');
  const res = await db.collection('donation_bookings').doc(data._id).get();
  return res.data[0];
}

async function bookingAudit(data) {
  if (!data._id || !data.status) throw new Error('缺少审核参数');
  await db.collection('donation_bookings').doc(data._id).update({ status: data.status, auditRemark: data.auditRemark || '', updatedAt: now() });
  const detail = await bookingDetail({_id:data._id});
  if (detail && detail.userId) {
    await db.collection('donation_messages').add({ userId: detail.userId, title: '预约审核结果', content: data.status === 'approved' ? '您的预约已通过审核。' : '您的预约暂未通过审核，请补充信息。', type: 'audit', read: false, createdAt: now() });
  }
  return true;
}

async function messageList(data) {
  if (!data.userId) return [];
  const res = await db.collection('donation_messages').where({ userId: data.userId }).orderBy('createdAt','desc').get();
  return res.data;
}

async function checkinCreate(data) {
  if (!data.userId) throw new Error('缺少 userId');
  const record = { ...data, createdAt: now() };
  const res = await db.collection('donation_checkins').add(record);
  await db.collection('donation_messages').add({ userId: data.userId, title: '签到成功', content: '您已完成线下服务签到。', type: 'checkin', read: false, createdAt: now() });
  return { _id: res.id, ...record };
}

async function adminStats() {
  const users = await db.collection('donation_users').count();
  const bookings = await db.collection('donation_bookings').count();
  const checkins = await db.collection('donation_checkins').count();
  return { users: users.total, bookings: bookings.total, checkins: checkins.total };
}
