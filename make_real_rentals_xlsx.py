from datetime import date
from pathlib import Path
from urllib.parse import quote_plus

from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.worksheet.table import Table, TableStyleInfo


ROOT = Path(__file__).resolve().parent
OUTPUT = ROOT.parent / "du_lieu_phong_tro_thuc_te_EPU.xlsx"
COLLECTED = date(2026, 12, 24)

records = [
    ["EPU-001", "CC homestay 238 Hoàng Quốc Việt, ưu tiên sinh viên", "Homestay/KTX", 1.75, "mỗi người/tháng", 10, "238 Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Hôm qua (theo danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-7/cc-cho-homestay-238-uu-tien-sinh-vien-chi-1-750tr-thang-full-tien-nghi-pr46560983", "Diện tích tin đăng ghi 10 m²; mô tả phòng ghép 4 người."],
    ["EPU-002", "Ký túc xá homestay Hoàng Quốc Việt, 1,75 triệu", "Homestay/KTX", 1.75, "mỗi người/tháng", 20, "Đường Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Đăng 23/12/2026 (trang tin)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-7/ky-tuc-xa-homestay-cau-giay-sach-ep-gia-re-vao-o-uoc-ngay-chi-hon-1tr7-th-pr46568163", "Mô tả ghi phòng 4–6 người; có thể cùng cơ sở với tin EPU-001, cần đối chiếu."],
    ["EPU-003", "Căn 1N1K ngõ 106 Hoàng Quốc Việt, full đồ", "Phòng/căn hộ dịch vụ", 8.2, "mỗi căn/tháng", 38, "Ngõ 106 Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Đăng gần đây (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-tp-ha-noi/cho-1n1k-38m2-ngo-106-cau-giay-full-o-may-giat-rieng-vao-o-ngay-pr46716865", "Tin mô tả căn 1 phòng ngủ, 1 phòng khách; giá/diện tích theo tin."],
    ["EPU-004", "Căn 2N1K Hoàng Quốc Việt, Cầu Giấy", "Phòng/căn hộ dịch vụ", 7.8, "mỗi căn/tháng", 35, "Đường Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Khoảng 4 ngày trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-tp-ha-noi/cho-2n1k-cau-giay-pr46708819", "Tin rao ghi 2 phòng ngủ, 1 phòng khách."],
    ["EPU-005", "Căn 2N1K 60 m² tại Hoàng Quốc Việt", "Phòng/căn hộ dịch vụ", 7.2, "mỗi căn/tháng", 60, "Đường Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Khoảng 1 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-tp-ha-noi/cho-2n1k-60m2-tai-viet-pr46693858", "Tin rao ghi 2 phòng ngủ, 1 phòng khách."],
    ["EPU-006", "Phòng gần Đại học Điện lực, ngõ 234 Hoàng Quốc Việt", "Phòng trọ", 2.7, "mỗi phòng/tháng", 18, "Ngõ 234 Hoàng Quốc Việt, gần Đại học Điện lực, Hà Nội", "Trang nguồn hiển thị tin; ngày đăng không rõ", "https://www.nhatot.com/thue-phong-tro-quan-cau-giay-ha-noi/136375812.htm", "Phần mô tả tin ghi 18 m²; trang so sánh giá ghi 15 m². Giữ số 18 m² theo mô tả và đánh dấu chênh lệch cần xác minh."],
    ["EPU-007", "Phòng ngõ 180 Hoàng Quốc Việt, full đồ", "Phòng trọ", 3.6, "mỗi phòng/tháng", 25, "Ngõ 180 Hoàng Quốc Việt, Hà Nội", "Khoảng 1 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-tp-ha-noi/cho-ngo-180-25-m2-full-o-chi-3-6-tr-th-pr46697595", "Tin ghi phòng khép kín, nội thất đầy đủ; còn trống cần liên hệ xác minh."],
    ["EPU-008", "Phòng 30 m² ngõ 26 Hoàng Quốc Việt", "Phòng/căn hộ dịch vụ", 7.3, "mỗi căn/tháng", 30, "Ngõ 26 Hoàng Quốc Việt, Hà Nội", "Khoảng 1 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-tp-ha-noi/cho-1pn-1-khach-30m2-full-o-ngo-26-o-ngay-pr46665555", "Tin rao ghi 1 phòng ngủ, 1 phòng khách; cần xác minh còn hiệu lực."],
    ["EPU-009", "Homestay ở ghép ngõ 24 Hoàng Quốc Việt", "Homestay/KTX", 1.5, "mỗi người/tháng", 15, "Ngõ 24 Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Khoảng 1 tháng trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-7/cho-homestay-o-ghep-tai-ngo-24-4-6ng-1-gia-1tr5-ng-ien-nuoc-share-pr46241931", "Tin ghi ở ghép 4–6 người/phòng; tiền điện nước thu riêng theo tin."],
    ["EPU-010", "Phòng khép kín, gác xép, điều hòa tại Hoàng Quốc Việt", "Phòng trọ", 1.8, "mỗi phòng/tháng", 15, "Đường Hoàng Quốc Việt, Hà Nội", "Khoảng 3 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-7/1tr8-vskk-gac-sec-co-ieu-hoa-nong-lanh-pr46617502", "Địa chỉ chi tiết không hiển thị trong tiêu đề; mở tin để kiểm tra."],
    ["EPU-011", "Phòng 25 m², ban công, gần phố Hoàng Quốc Việt", "Phòng trọ", 4.3, "mỗi phòng/tháng", 25, "Khu vực Hoàng Quốc Việt, Hà Nội", "Khoảng 3 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-7/4tr3-25m2-ban-cong-cua-so-sat-pho-o-to-o-cua-pr46613707", "Địa chỉ chi tiết không hiển thị trong tiêu đề; mở tin để kiểm tra."],
    ["EPU-012", "Phòng tại số 96, ngõ 2 Hoàng Quốc Việt", "Phòng trọ", 3.3, "mỗi phòng/tháng", 20, "Số 96, ngõ 2 Hoàng Quốc Việt, phường Nghĩa Đô, Hà Nội", "Khoảng 2 tuần trước (danh sách nguồn)", "https://batdongsan.com.vn/cho-thue-nha-tro-phong-tro-duong-hoang-quoc-viet-phuong-nghia-do-1-7/ia-chi-so-96-ngo-2-o-cau-giay-ha-n-pr46086222", "Địa chỉ, giá và diện tích được ghi ở tin đăng; tình trạng còn phòng chưa xác minh."],
]

wb = Workbook()
ws = wb.active
ws.title = "Tin phòng trọ"
headers = ["Mã tham chiếu", "Tiêu đề tin", "Loại hình", "Giá (triệu đồng/tháng)", "Cách tính giá theo tin", "Diện tích (m²)", "Địa chỉ theo tin", "Ngày đăng hiển thị", "Tình trạng xác minh", "Ghi chú", "Mở tin gốc", "Google Maps (tìm địa chỉ)", "Vĩ độ", "Kinh độ", "Ngày thu thập"]
ws.append(headers)

for row in records:
    ref, title, kind, price, basis, area, address, posted, source, note = row
    maps_url = "https://www.google.com/maps/search/?api=1&query=" + quote_plus(address)
    ws.append([ref, title, kind, price, basis, area, address, posted,
               "Tin xuất hiện trên trang nguồn; chưa xác minh phòng còn trống",
               note, "Mở tin", "Mở địa chỉ", None, None, COLLECTED])
    r = ws.max_row
    ws.cell(r, 11).hyperlink = source
    ws.cell(r, 12).hyperlink = maps_url
    ws.cell(r, 11).style = "Hyperlink"
    ws.cell(r, 12).style = "Hyperlink"

ws.freeze_panes = "A2"
ws.auto_filter.ref = ws.dimensions
ws.row_dimensions[1].height = 34
for cell in ws[1]:
    cell.fill = PatternFill("solid", fgColor="194D3A")
    cell.font = Font(name="Aptos", size=10, bold=True, color="FFFFFF")
    cell.alignment = Alignment(vertical="center", horizontal="center", wrap_text=True)

widths = {"A": 14, "B": 48, "C": 24, "D": 20, "E": 22, "F": 15, "G": 52,
          "H": 31, "I": 48, "J": 58, "K": 16, "L": 24, "M": 12, "N": 12, "O": 17}
for col, width in widths.items():
    ws.column_dimensions[col].width = width

for r in range(2, ws.max_row + 1):
    ws.row_dimensions[r].height = 44
    ws.cell(r, 4).number_format = "0.00"
    ws.cell(r, 6).number_format = "0"
    ws.cell(r, 15).number_format = "dd/mm/yyyy"
    for c in range(1, len(headers) + 1):
        cell = ws.cell(r, c)
        cell.alignment = Alignment(vertical="top", wrap_text=True)
        if r % 2 == 0:
            cell.fill = PatternFill("solid", fgColor="F1F6F2")

table = Table(displayName="TinTroEPU", ref=ws.dimensions)
table.tableStyleInfo = TableStyleInfo(name="TableStyleMedium4", showFirstColumn=False,
                                      showLastColumn=False, showRowStripes=True, showColumnStripes=False)
ws.add_table(table)

notes = wb.create_sheet("Nguồn và lưu ý")
notes_rows = [
    ["Mục", "Nội dung"],
    ["Khu vực", "Các tin được tìm quanh đường Hoàng Quốc Việt và khu vực gần Trường Đại học Điện lực, Hà Nội."],
    ["Ngày thu thập", "24/12/2026. Thời điểm đăng được chép theo cách trang nguồn hiển thị (ví dụ: hôm nay, 3 ngày trước); có thể thay đổi khi tin được gia hạn."],
    ["Nguồn chính", "Batdongsan.com.vn và Nhà Tốt (một tin ngõ 234). Mỗi dòng có liên kết tới trang tin; mở link để kiểm tra nội dung và trạng thái mới nhất."],
    ["Giá", "Giá được ghi bằng triệu đồng/tháng. Cột 'Cách tính giá theo tin' phân biệt giá theo người ở ghép với giá theo phòng/căn; không so sánh hai loại này như cùng một đơn vị."],
    ["Tình trạng phòng", "Trang rao có thể còn hiển thị nhưng phòng đã được thuê. File không khẳng định phòng còn trống; hãy liên hệ người đăng và xác nhận trước khi dùng."],
    ["Tọa độ", "Tin rao không cung cấp tọa độ điểm phòng có thể xác minh. Cột vĩ độ/kinh độ để trống; liên kết Google Maps chỉ tìm địa chỉ văn bản, chưa phải ghim chính xác cửa phòng."],
    ["Trùng tin", "Một số tin homestay có cùng khu vực/người đăng nhưng khác mã tin và thông số; cần đối chiếu để tránh đếm trùng một cơ sở."],
    ["Dùng trong WebGIS", "Có thể dùng bảng làm nguồn nhập liệu sau khi kiểm tra lại tin và geocode địa chỉ. Chỉ chuyển thành GeoJSON Point khi tọa độ đã được xác minh hoặc ghi rõ là tọa độ gần đúng."],
    ["Quyền sử dụng", "Đây là bản tổng hợp dữ liệu thuộc tính và liên kết nguồn phục vụ học tập. Không sao chép ảnh, số điện thoại hoặc thông tin cá nhân từ tin đăng khi chưa được phép."],
]
for row in notes_rows:
    notes.append(row)
notes.freeze_panes = "A2"
notes.column_dimensions["A"].width = 25
notes.column_dimensions["B"].width = 115
for cell in notes[1]:
    cell.fill = PatternFill("solid", fgColor="194D3A")
    cell.font = Font(name="Aptos", size=11, bold=True, color="FFFFFF")
for r in range(2, notes.max_row + 1):
    notes.row_dimensions[r].height = 42
    for c in (1, 2):
        notes.cell(r, c).alignment = Alignment(vertical="top", wrap_text=True)
    notes.cell(r, 1).font = Font(name="Aptos", bold=True, color="194D3A")
    if r % 2 == 0:
        for c in (1, 2):
            notes.cell(r, c).fill = PatternFill("solid", fgColor="F1F6F2")

wb.properties.title = "Tin phòng trọ thật quanh Đại học Điện lực"
wb.properties.subject = "Tổng hợp tin rao công khai và nguồn kiểm tra"
wb.properties.creator = "WebGIS nhà trọ EPU"
wb.save(OUTPUT)
print(f"Created {OUTPUT} with {len(records)} listing rows")
