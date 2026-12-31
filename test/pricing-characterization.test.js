const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePrice, invoiceLine } = require('../src/pricing');

test('bao quanh: Giặt sấy tối thiểu 3 kg', () => {
  const order = { service: 'wash_dry', kg: 1 };
  assert.equal(calculatePrice(order), 45000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3 kg x 15.000đ = 45.000đ');
});

test('bao quanh: Giặt ủi tối thiểu 3 kg', () => {
  const order = { service: 'wash_iron', kg: 2 };
  assert.equal(calculatePrice(order), 75000);
  assert.equal(invoiceLine(order), 'Giặt ủi 3 kg x 25.000đ = 75.000đ');
});

test('bao quanh: Ủi tối thiểu 2 kg', () => {
  const order = { service: 'iron', kg: 1 };
  assert.equal(calculatePrice(order), 24000);
  assert.equal(invoiceLine(order), 'Ủi 2 kg x 12.000đ = 24.000đ');
});

test('bao quanh: Giặt khô 60.000đ mỗi món', () => {
  const order = { service: 'dry_clean', item_count: 2 };
  assert.equal(calculatePrice(order), 120000);
  assert.equal(invoiceLine(order), 'Giặt khô 2 món x 60.000đ = 120.000đ');
});

test('bao quanh: Cân 3,1 kg làm tròn lên 3,5 kg, tổng làm tròn đến nghìn đồng', () => {
  const order = { service: 'wash_dry', kg: 3.1 };
  assert.equal(calculatePrice(order), 53000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('bao quanh: Giặt ủi gấp cộng 50%', () => {
  const order = { service: 'wash_iron', kg: 4, rush: true };
  assert.equal(calculatePrice(order), 150000);
  assert.equal(invoiceLine(order), 'Giặt ủi 4 kg x 25.000đ, gấp +50% = 150.000đ');
});

test('bao quanh: Ủi gấp cộng 30%', () => {
  const order = { service: 'iron', kg: 5, rush: true };
  assert.equal(calculatePrice(order), 78000);
  assert.equal(invoiceLine(order), 'Ủi 5 kg x 12.000đ, gấp +30% = 78.000đ');
});

test('bao quanh: Thành viên giảm 10% từ 5 kg (chỗ lạ, ghi lại, chưa sửa)', () => {
  const order = { service: 'wash_dry', kg: 5, member: true };
  assert.equal(calculatePrice(order), 75000);
  assert.equal(invoiceLine(order), 'Giặt sấy 5 kg x 15.000đ = 75.000đ');
});

test('bao quanh: Thành viên trên 5 kg, tính giảm trước khi cộng phí gấp', () => {
  const order = { service: 'wash_dry', kg: 5.1, member: true, rush: true };
  assert.equal(calculatePrice(order), 111000);
  assert.equal(invoiceLine(order), 'Giặt sấy 5,5 kg x 15.000đ, thành viên -10%, gấp +50% = 111.000đ');
});

test('bao quanh: Thành viên giảm 10% từ 5 món (chỗ lạ, ghi lại, chưa sửa)', () => {
  const order = { service: 'dry_clean', item_count: 5, member: true };
  assert.equal(calculatePrice(order), 300000);
  assert.equal(invoiceLine(order), 'Giặt khô 5 món x 60.000đ = 300.000đ');
});

test('bao quanh: Giặt khô 6 món cho thành viên, giao gấp', () => {
  const order = { service: 'dry_clean', item_count: 6, member: true, rush: true };
  assert.equal(calculatePrice(order), 486000);
  assert.equal(invoiceLine(order), 'Giặt khô 6 món x 60.000đ, thành viên -10%, gấp +50% = 486.000đ');
});

test('bao quanh: Dịch vụ ngoài bảng giá, README không nêu cách xử lý (chỗ lạ, ghi lại, chưa sửa)', () => {
  const order = { service: 'fold' };
  assert.equal(calculatePrice(order), -1);
  assert.equal(invoiceLine(order), 'Dịch vụ không rõ: fold');
});

test('bao quanh: Giặt sấy 3,5 kg, dòng hóa đơn của đơn số 5', () => {
  const order = { service: 'wash_dry', kg: 3.5 };
  assert.equal(calculatePrice(order), 53000);
  assert.equal(invoiceLine(order), 'Giặt sấy 3,5 kg x 15.000đ = 53.000đ');
});

test('bao quanh: Giặt ủi 4,2 kg làm tròn lên 4,5 kg', () => {
  const order = { service: 'wash_iron', kg: 4.2 };
  assert.equal(calculatePrice(order), 113000);
  assert.equal(invoiceLine(order), 'Giặt ủi 4,5 kg x 25.000đ = 113.000đ');
});

test('bao quanh: Ủi 2,1 kg làm tròn lên 2,5 kg', () => {
  const order = { service: 'iron', kg: 2.1 };
  assert.equal(calculatePrice(order), 30000);
  assert.equal(invoiceLine(order), 'Ủi 2,5 kg x 12.000đ = 30.000đ');
});

test('bao quanh: Giặt sấy gấp cộng 50%', () => {
  const order = { service: 'wash_dry', kg: 4, rush: true };
  assert.equal(calculatePrice(order), 90000);
  assert.equal(invoiceLine(order), 'Giặt sấy 4 kg x 15.000đ, gấp +50% = 90.000đ');
});

test('bao quanh: Thành viên giặt ủi 6 kg', () => {
  const order = { service: 'wash_iron', kg: 6, member: true };
  assert.equal(calculatePrice(order), 135000);
  assert.equal(invoiceLine(order), 'Giặt ủi 6 kg x 25.000đ, thành viên -10% = 135.000đ');
});

test('bao quanh: Thành viên ủi 6 kg', () => {
  const order = { service: 'iron', kg: 6, member: true };
  assert.equal(calculatePrice(order), 65000);
  assert.equal(invoiceLine(order), 'Ủi 6 kg x 12.000đ, thành viên -10% = 65.000đ');
});
