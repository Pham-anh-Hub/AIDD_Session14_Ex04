// Test bao quanh src/pricing.js: ghi lại hành vi đang có trước khi dọn, kể cả chỗ lạ (ghi lại, chưa sửa).
const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

test('bao quanh: giặt sấy 3,5 kg làm tròn tiền nghìn đồng', () => {
  const d = { service: 'wash_dry', kg: 3.5 };
  assert.equal(calculatePrice(d), 53000);
  assert.equal(invoiceLine(d), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('bao quanh: giặt sấy dưới mức tối thiểu 3 kg', () => {
  const d = { service: 'wash_dry', kg: 2 };
  assert.equal(calculatePrice(d), 45000);
  assert.equal(invoiceLine(d), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');
});

test('bao quanh: giặt ủi làm tròn cân lên 0,5 kg', () => {
  const d = { service: 'wash_iron', kg: 3.2 };
  assert.equal(calculatePrice(d), 88000);
  assert.equal(invoiceLine(d), 'Giặt ủi 3,5 kg x 25.000đ = 88.000đ');
});

test('bao quanh: ủi dưới mức tối thiểu 2 kg và gấp +30%', () => {
  const d = { service: 'iron', kg: 1.5, rush: true };
  assert.equal(calculatePrice(d), 31000);
  assert.equal(invoiceLine(d), 'Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ');
});

test('bao quanh: giặt sấy gấp trong ngày +50%', () => {
  const d = { service: 'wash_dry', kg: 4, rush: true };
  assert.equal(calculatePrice(d), 90000);
  assert.equal(invoiceLine(d), 'Giặt sấy 4 kg x 15.000đ, gấp +50% = 90.000đ');
});

test('bao quanh: giặt khô tính theo món', () => {
  const d = { service: 'dry_clean', item_count: 2 };
  assert.equal(calculatePrice(d), 120000);
  assert.equal(invoiceLine(d), 'Giặt khô 2 món x 60.000đ = 120.000đ');
});

test('bao quanh: thành viên trên 5 kg được giảm 10%', () => {
  const d = { service: 'wash_dry', kg: 6, member: true };
  assert.equal(calculatePrice(d), 81000);
  assert.equal(invoiceLine(d), 'Giặt sấy 6 kg x 15.000đ, thành viên -10% = 81.000đ');
});

test('bao quanh: thành viên đúng 5 kg không được giảm (chỗ lạ, ghi lại, chưa sửa)', () => {
  const d = { service: 'wash_dry', kg: 5, member: true };
  assert.equal(calculatePrice(d), 75000);
  assert.equal(invoiceLine(d), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');
});

test('bao quanh: thành viên giặt khô đúng 5 món không được giảm (chỗ lạ, ghi lại, chưa sửa)', () => {
  const d = { service: 'dry_clean', item_count: 5, member: true };
  assert.equal(calculatePrice(d), 300000);
  assert.equal(invoiceLine(d), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('bao quanh: dịch vụ không có trong bảng giá trả về -1', () => {
  const d = { service: 'unknown', kg: 3 };
  assert.equal(calculatePrice(d), -1);
  assert.equal(invoiceLine(d), 'Dịch vụ không rõ: unknown');
});
