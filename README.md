# WebGIS tìm kiếm và phân tích nhà trọ quanh trường đại học

Ứng dụng Leaflet/WebGIS tìm kiếm và phân tích phòng trọ quanh Trường Đại học Điện lực, Hoàng Quốc Việt, Hà Nội. Frontend ưu tiên lấy dữ liệu đã xử lý từ Backend GIS qua API, đồng thời có GeoJSON dự phòng để bản demo vẫn chạy khi backend tạm thời không truy cập được.

Người dùng có thể lọc theo từ khóa, loại tin, giá, diện tích, tình trạng, tiện ích, khoảng cách đến trường và khoảng cách tới trạm xe buýt; xem marker, tuyến đường, vùng polygon, buffer và heatmap. Popup phòng hiển thị ảnh, thông tin trích xuất, độ tin cậy AI/GPS, liên kết bài Facebook gốc và chỉ đường Google Maps.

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

## Nguồn dữ liệu và hệ quy chiếu

- Nguồn chính: `GET /api/v1/gis/posts?limit=all`, được cấu hình trong `app.js`.
- Nguồn dự phòng: `data/rooms.geojson` và `data/transport-areas.geojson`.
- `data/rooms.geojson` có 50 điểm phòng trọ mô phỏng để chạy demo offline.
- `data/transport-areas.geojson` có các tuyến xe buýt dạng `LineString` và polygon khu vực mô phỏng.
- Tọa độ trường và danh sách trạm xe buýt minh họa hiện được khai báo trong `app.js`.
- Dữ liệu GeoJSON trong thư mục `data/` chỉ dùng làm fallback/demo, không đại diện cho vị trí hoặc giá thuê chính thức.
- GeoJSON lưu tọa độ EPSG:4326 theo thứ tự `[kinh độ, vĩ độ]`. Ứng dụng chuyển sang WGS 84 / UTM zone 48N (EPSG:32648) để tính khoảng cách theo mét và kiểm tra điểm trong polygon.
- Khoảng cách tới trường và trạm là khoảng cách đường thẳng, chưa phải lộ trình đi bộ theo mạng lưới đường.

## Cấu trúc dự án

```text
index.html
style.css
app.js
src/gis/
  coordinate-transform.js
  buffer.js
  point-in-polygon.js
  spatial-filter.js
  heatmap.js
data/
  rooms.geojson
  transport-areas.geojson
media/
  logoo.webp
  webgis-overview.png
  webgis-filtered.png
  webgis-heatmap.png
GIS_TECHNIQUES.md
BAO_CAO.md
build_report.py
start.bat
archive/ban_nhap_chuong/
```

Khi thay dữ liệu mẫu bằng dữ liệu thực, cần ghi nguồn và ngày thu thập, xác minh tọa độ/thuộc tính, đồng thời dùng đúng tham số hệ quy chiếu của dữ liệu nguồn.
