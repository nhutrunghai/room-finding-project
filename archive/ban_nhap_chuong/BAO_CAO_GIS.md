# Báo cáo kỹ thuật WebGIS nhà trọ quanh trường đại học

## 1. Mục tiêu

Xây dựng WebGIS hỗ trợ tìm kiếm nhà trọ và minh họa các thao tác truy vấn, phân tích không gian quanh Đại học Bách khoa – ĐHQG TP.HCM. Sản phẩm phục vụ trình diễn học tập; kết quả chưa đại diện hiện trạng cho thuê thực tế.

## 2. Dữ liệu và hệ quy chiếu

Ứng dụng có 50 điểm phòng trọ, các điểm trạm xe buýt, hai tuyến buýt dạng đường và một polygon ranh giới phường minh họa. Dữ liệu được tổ chức thành GeoJSON. GeoJSON dùng thứ tự tọa độ kinh độ, vĩ độ theo EPSG:4326; đây cũng là CRS dùng để trao đổi và hiển thị dữ liệu trên WebGIS.

Để tính khoảng cách và kiểm tra vị trí theo đơn vị mét, ứng dụng chuyển tọa độ sang WGS 84 / UTM zone 48N, EPSG:32648 bằng proj4.js. TP.HCM nằm trong vùng UTM 48N. Các phép đo trong giao diện là khoảng cách phẳng trên CRS chiếu này. EPSG:3405 không được khai báo vì tham số VN-2000 cần khớp kinh tuyến trục và cấu hình nguồn cụ thể; không nên gán CRS khi chưa biết tham số chính xác.

## 3. Các hình học vector

| Hình học | Lớp dữ liệu | Vai trò |
|---|---|---|
| Điểm | Phòng trọ, trường, trạm xe buýt | Vị trí đối tượng và điểm phân tích |
| Đường | Tuyến buýt minh họa (LineString) | Thể hiện mạng giao thông dạng tuyến |
| Vùng | Ranh giới phường minh họa (Polygon) | Phạm vi truy vấn điểm nằm trong vùng |

## 4. Truy vấn và phân tích không gian

### 4.1 Buffer và spatial query quanh trường

Người dùng chọn bán kính 1, 2, 3 hoặc 5 km. Ứng dụng tạo đường biên vùng đệm bằng cách lấy các điểm theo phương vị quanh tâm trong EPSG:32648, rồi chuyển các đỉnh trở lại EPSG:4326 để hiển thị. Với từng phòng, tính khoảng cách Euclid trong EPSG:32648 và chọn điểm có khoảng cách nhỏ hơn hoặc bằng bán kính. Danh sách, số lượng kết quả và điểm hiển thị được cập nhật theo truy vấn.

### 4.2 Buffer 300 m quanh trạm xe buýt

Khi bật bộ lọc trạm xe buýt, ứng dụng tính khoảng cách EPSG:32648 từ mỗi phòng đến các trạm và giữ lại phòng cách ít nhất một trạm không quá 300 m. Trên bản đồ cũng vẽ vòng tròn 300 m quanh trạm để minh họa vùng phục vụ.

### 4.3 Truy vấn điểm trong polygon

Lớp “Truy vấn trong vùng phường” áp dụng point-in-polygon cho điểm phòng và polygon phường minh họa. Việc kiểm tra dùng tọa độ đã chiếu sang EPSG:32648; khi bật, chỉ các phòng nằm trong polygon được đưa vào danh sách kết quả. Đây là một truy vấn không gian dạng overlay/chọn theo vùng.

### 4.4 Heatmap

Heatmap thể hiện tương đối vị trí các phòng mô phỏng còn trống có giá không quá 3 triệu đồng/tháng. Cường độ là trọng số giá rẻ tương đối và chỉ nhằm minh họa phân bố điểm; chưa phải phân tích kernel density thống kê.

## 5. Hướng dẫn trình diễn

Chạy `python -m http.server 8000` trong thư mục dự án rồi mở `http://localhost:8000`. Bật/tắt lớp đường và vùng, đổi bán kính trường, bật lọc trạm xe buýt, bật truy vấn trong vùng phường, tìm theo giá/diện tích/tình trạng và bật heatmap. Internet cần thiết cho Leaflet, proj4.js và nền OpenStreetMap.

## 6. Giới hạn và cải tiến dữ liệu

Tọa độ phòng, giá thuê, tình trạng, trạm xe buýt, tuyến buýt và polygon phường hiện đều là dữ liệu mô phỏng; không được trích từ Google Maps hoặc nguồn khảo sát có xác minh. Thay chúng bằng dữ liệu được khảo sát/cho phép sử dụng trước khi đưa ra kết luận thực tế. Khi nhập dữ liệu VN-2000, xác nhận datum, kinh tuyến trục, múi chiếu và đơn vị từ nguồn; chuyển đổi CRS đúng tham số thay vì đổi nhãn EPSG. Có thể cải tiến bằng dữ liệu GTFS tuyến/trạm, địa giới hành chính chính thức, ngày cập nhật tin và kiểm định tọa độ.
