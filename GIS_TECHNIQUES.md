# Các kỹ thuật GIS trong WebGIS phòng trọ

Tài liệu này mô tả những phần xử lý không gian chính để dùng khi thuyết
trình. Dữ liệu bản đồ hiển thị trên Leaflet dùng EPSG:4326, còn các phép
đo theo mét dùng WGS 84 / UTM Zone 48N, EPSG:32648.

## 1. Mô hình dữ liệu không gian

- `data/rooms.geojson`: các điểm phòng trọ dạng `Point`.
- `data/transport-areas.geojson`: tuyến xe buýt dạng `LineString` và vùng
  nghiên cứu dạng `Polygon`.
- Tọa độ GeoJSON lưu theo thứ tự `[longitude, latitude]`.

## 2. Chuyển hệ quy chiếu

Leaflet hiển thị tọa độ địa lý theo EPSG:4326. Khi cần đo khoảng cách hoặc
tạo vùng đệm, ứng dụng chuyển sang EPSG:32648 để đơn vị tính là mét.

Mã nguồn: `src/gis/coordinate-transform.js`.

## 3. Tính khoảng cách không gian

Khoảng cách giữa hai điểm được tính bằng khoảng cách Euclid trong hệ UTM:

```text
d = sqrt((x2 - x1)^2 + (y2 - y1)^2)
```

Ứng dụng dùng phép tính này để:

- lọc phòng trong bán kính quanh Trường Đại học Điện lực;
- tìm phòng trong vùng 300 m quanh trạm xe buýt;
- sắp xếp phòng theo khoảng cách;
- hiển thị khoảng cách trong danh sách và popup.

Mã nguồn: `src/gis/coordinate-transform.js` và `src/gis/buffer.js`.

## 4. Truy vấn điểm trong vùng

Ứng dụng dùng thuật toán ray-casting để kiểm tra một điểm có nằm trong
polygon hay không. Khi bật `Truy vấn trong vùng phường`, chỉ những phòng
nằm trong polygon nghiên cứu mới được giữ lại.

Mã nguồn: `src/gis/point-in-polygon.js`.

## 5. Vùng đệm

Vùng đệm quanh trường được dựng trong hệ UTM theo bán kính người dùng chọn,
sau đó chuyển ngược về EPSG:4326 để vẽ thành polygon trên Leaflet.

Các vùng đệm 300 m quanh trạm xe buýt được vẽ bằng `L.circle`.

Mã nguồn: `src/gis/buffer.js`.

## 6. Lọc không gian kết hợp thuộc tính

Một kết quả phòng chỉ được hiển thị khi đồng thời thỏa mãn:

- nằm trong bán kính quanh trường;
- phù hợp giá tối đa;
- đạt diện tích tối thiểu;
- đúng trạng thái phòng;
- phù hợp từ khóa;
- tùy chọn nằm gần trạm xe buýt;
- tùy chọn nằm trong polygon.

Mã nguồn: `src/gis/spatial-filter.js`.

## 7. Các lớp bản đồ

Leaflet được dùng để hiển thị:

- lớp nền OpenStreetMap;
- marker phòng trọ;
- marker trường và trạm xe buýt;
- lớp tuyến đường;
- lớp polygon khu vực;
- vùng đệm;
- marker cluster;
- heatmap các phòng giá thấp.

## 8. Dữ liệu live và dữ liệu dự phòng

Frontend ưu tiên gọi:

```text
GET /api/v1/gis/posts?limit=all
```

Nếu backend không truy cập được, ứng dụng dùng `data/rooms.geojson` để vẫn
chạy được bản demo. Khi thuyết trình cần phân biệt rõ dữ liệu live từ
backend và dữ liệu minh họa dự phòng.

## 9. Giới hạn cần nêu trong báo cáo

- Khoảng cách hiện tại là khoảng cách đường thẳng, chưa phải khoảng cách
  theo mạng lưới đường đi bộ.
- Một số tuyến và trạm xe buýt trong dữ liệu mẫu là dữ liệu minh họa.
- Heatmap hiện dùng để trực quan hóa phân bố điểm giá thấp, chưa phải
  mô hình ước lượng mật độ thống kê.
