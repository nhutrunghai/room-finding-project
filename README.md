# WebGIS tìm kiếm và phân tích nhà trọ quanh trường đại học

Ứng dụng Leaflet minh họa việc tìm kiếm phòng trọ quanh Trường Đại học Điện lực, Hoàng Quốc Việt, Hà Nội. Người dùng có thể lọc theo từ khóa, giá, diện tích, tình trạng, khoảng cách đến trường và khoảng cách tới trạm xe buýt; xem các lớp điểm, tuyến đường, vùng polygon và heatmap. Địa chỉ trên thẻ mở Google Maps tại tọa độ phòng; popup có liên kết chỉ đường đi bộ. Dữ liệu phòng, giá và giao thông là mô phỏng.

## Chạy ứng dụng

Trong PowerShell, chuyển đến thư mục dự án và chạy máy chủ tĩnh:

```powershell
python -m http.server 8000
```

Mở <http://localhost:8000> trong trình duyệt. Có thể dùng VS Code Live Server thay thế. Không mở `index.html` trực tiếp bằng `file://`, vì trình duyệt có thể chặn ứng dụng tải các tệp GeoJSON.

Ứng dụng cần Internet để tải thư viện Leaflet, Proj4js, Leaflet.heat, font chữ và bản đồ nền OpenStreetMap.

## Báo cáo

`BAO_CAO.md` là nguồn Markdown chính của toàn bộ báo cáo. Các bản chương trước được lưu trong `archive/ban_nhap_chuong/` để tham khảo; khi chỉnh nội dung báo cáo, hãy sửa `BAO_CAO.md`.

Tạo bản Word có trang bìa, mục lục tự động và ảnh chụp giao diện bằng:

```powershell
python build_report.py
```

Lệnh tạo/cập nhật `bao_cao.docx`. Mục lục Word có thể cần cập nhật lần đầu bằng `Ctrl+A`, rồi `F9`.

Nếu máy chưa có thư viện tạo DOCX, cài một lần bằng `python -m pip install python-docx`.

## Các chức năng chính

- Tìm phòng theo tên, địa chỉ hoặc mã; lọc theo giá thuê, diện tích và tình trạng.
- Lọc phòng trong bán kính 1, 2, 3 hoặc 5 km từ trường.
- Bật lọc phòng cách các trạm xe buýt không quá 300 m.
- Bật/tắt lớp tuyến xe buýt và polygon khu vực; truy vấn điểm phòng nằm trong polygon.
- Hiển thị heatmap tương đối cho các phòng mô phỏng còn trống có giá không quá 3 triệu đồng/tháng.
- Xem tổng số phòng phù hợp, giá trung vị, khoảng cách trung vị tới trường và số phòng trong kết quả cách trạm không quá 300 m. Các chỉ số được tính trên bộ lọc hiện tại.
- Sắp xếp phòng theo giá thấp, khoảng cách tới trường hoặc diện tích lớn.
- Chọn tối đa ba phòng để so sánh giá, diện tích, khoảng cách tới trường, tình trạng và gần trạm.
- Xem biểu đồ phân bố giá của các phòng trong kết quả lọc hiện tại.

## Dữ liệu và hệ quy chiếu

- `data/rooms.geojson` có 50 điểm phòng trọ mô phỏng.
- `data/transport-areas.geojson` có hai tuyến xe buýt dạng `LineString` và một polygon khu vực mô phỏng.
- Tọa độ trạm xe buýt và điểm trường hiện được khai báo trong `app.js`.
- Tất cả dữ liệu vị trí chuyên đề hiện là dữ liệu minh họa, chưa được xác minh bằng khảo sát thực địa hoặc nguồn dữ liệu chính thức. Giá thuê và tình trạng phòng không phản ánh tin đăng thực tế.
- GeoJSON lưu tọa độ EPSG:4326 theo thứ tự `[kinh độ, vĩ độ]`. Ứng dụng chuyển sang WGS 84 / UTM zone 48N (EPSG:32648) để tính khoảng cách theo mét và kiểm tra điểm trong polygon. Lớp nền OpenStreetMap được hiển thị qua Leaflet.
- Khoảng cách tới trường và trạm là khoảng cách đường chim bay, không phải lộ trình đi bộ. Heatmap chỉ trực quan hóa tương đối các điểm mẫu, không phải ước lượng mật độ thống kê.

## Cấu trúc dự án

```text
index.html
style.css
app.js
data/rooms.geojson
data/transport-areas.geojson
```

Khi thay dữ liệu mẫu bằng dữ liệu thực, cần ghi nguồn và ngày thu thập, xác minh tọa độ/thuộc tính, đồng thời dùng đúng tham số hệ quy chiếu của dữ liệu nguồn.
