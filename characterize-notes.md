# Bài 4: Ghi chú test bao quanh src/pricing.js

- Họ tên: Phạm Phương Anh
- Lớp: HN-KS24-CNTT1

Mức AI: AI-0 (tự hỏi mã bằng `node -e`, tự viết test, không hỏi agent).

## Điều README nói và điều mã làm

Mỗi dòng một điều của bảng giá trong `README.md` em đã thử. Cột "Lệnh" ghi lệnh `node -e` đã chạy (trong dấu backtick). Cột cuối ghi `Khớp` hoặc `Chỗ lạ`.

| Điều trong README | Lệnh | Mã trả về | Khớp hay Chỗ lạ |
|---|---|---|---|
| Giặt sấy 15.000đ/kg, tối thiểu 3 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `45000 Giặt sấy 3 kg x 15.000đ = 45.000đ` | Khớp |
| Giặt ủi 25.000đ/kg, cân làm tròn lên 0,5 kg | `node -e "const p=require('./src/pricing'); const d={service:'wash_iron',kg:3.2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `88000 Giặt ủi 3,5 kg x 25.000đ = 88.000đ` | Khớp |
| Ủi 12.000đ/kg (tối thiểu 2 kg), gấp cộng 30% | `node -e "const p=require('./src/pricing'); const d={service:'iron',kg:1.5,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `31000 Ủi 2 kg x 12.000đ, gấp +30% = 31.000đ` | Khớp |
| Gấp trong ngày (giặt sấy): cộng 50% | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:4,rush:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `90000 Giặt sấy 4 kg x 15.000đ, gấp +50% = 90.000đ` | Khớp |
| Giặt khô 60.000đ/món | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:2}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `120000 Giặt khô 2 món x 60.000đ = 120.000đ` | Khớp |
| Thành viên giảm 10% cho đơn từ 5 kg (thử đúng 5 kg) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `75000 Giặt sấy 5 kg x 15.000đ = 75.000đ` | Chỗ lạ |
| Thành viên giảm 10% cho giặt khô từ 5 món (thử đúng 5 món) | `node -e "const p=require('./src/pricing'); const d={service:'dry_clean',item_count:5,member:true}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `300000 Giặt khô 5 món x 60.000đ = 300.000đ` | Chỗ lạ |
| Tổng làm tròn đến nghìn đồng (3,5 kg x 15.000đ = 52.500đ -> 53.000đ) | `node -e "const p=require('./src/pricing'); const d={service:'wash_dry',kg:3.5}; console.log(p.calculatePrice(d), p.invoiceLine(d))"` | `53000 Giặt sấy 3,5 kg x 15.000đ = 53.000đ` | Khớp |

## Kết quả

- Tệp test bao quanh, số test: `test/pricing-characterization.test.js`, 10 test.
- Chỗ lạ đã ghi lại (chưa sửa), test nào ghi: Thành viên đúng 5 kg hoặc 5 món không được giảm 10% (mã dùng `> 5` thay vì `>= 5` như `README.md`), được ghi trong `bao quanh: thành viên đúng 5 kg không được giảm (chỗ lạ, ghi lại, chưa sửa)` và `bao quanh: thành viên giặt khô đúng 5 món không được giảm (chỗ lạ, ghi lại, chưa sửa)`.
- Kết quả lệnh broken (bản sai nào đỏ, bản nào xanh): Đỏ 3/3 bản sai (`broken_1_member_from_5.js`: 8 pass / 2 fail; `broken_2_round_up.js`: 9 pass / 1 fail; `broken_3_iron_rush_50.js`: 9 pass / 1 fail). Không có bản sai nào xanh.
