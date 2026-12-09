# CHƯƠNG 6. PHÂN TÍCH KHÔNG GIAN VÀ KẾT QUẢ

## 6.1. Mục tiêu phân tích

Chương này trình bày các phép phân tích được triển khai trong WebGIS: tạo vùng đệm quanh trường, tìm phòng gần trạm xe buýt, truy vấn phòng theo polygon và trực quan hóa mật độ tương đối của phòng giá thấp bằng heatmap. Các phân tích được thực hiện trên dữ liệu mô phỏng trong dự án nhằm minh họa quy trình GIS.

Do dữ liệu đầu vào chưa được khảo sát hoặc xác minh thực tế, các con số và phân bố hiển thị chỉ dùng để kiểm tra chức năng. Không sử dụng chúng để kết luận mật độ nhà trọ hoặc mức giá thực tế quanh trường.

## 6.2. Phân tích vùng đệm quanh trường

### 6.2.1. Phương pháp

Người dùng chọn bán kính 1, 2, 3 hoặc 5 km. Tọa độ điểm trường được chuyển từ EPSG:4326 sang EPSG:32648. Ứng dụng tạo các đỉnh cách tâm theo bán kính đã chọn ở nhiều phương vị, sau đó chuyển các đỉnh về EPSG:4326 để dựng polygon vùng đệm trên bản đồ.

Đối với từng điểm phòng trọ, ứng dụng tính khoảng cách phẳng trong EPSG:32648:

\[
d = \sqrt{(x_p-x_s)^2 + (y_p-y_s)^2}
\]

Trong đó `(x_p, y_p)` là tọa độ phòng và `(x_s, y_s)` là tọa độ trường trong CRS chiếu. Phòng được chọn khi `d ≤ r`, với `r` là bán kính truy vấn tính bằng mét.

### 6.2.2. Kết quả thể hiện

Khi người dùng đổi bán kính, đường biên vùng đệm và danh sách marker thay đổi theo truy vấn. Giao diện hiển thị số phòng nằm trong vùng đệm và số phòng đáp ứng đồng thời các điều kiện lọc khác. Phép phân tích này minh họa cách dùng buffer kết hợp truy vấn không gian để tìm đối tượng gần một vị trí tham chiếu.

Do dữ liệu phòng và điểm trường của bản demo chưa được kiểm chứng, báo cáo không diễn giải số phòng như kết quả khảo sát thực tế. Khi có dữ liệu thật, cần nêu rõ ngày thu thập và bán kính được dùng trong từng kết quả.

## 6.3. Phân tích phòng gần trạm xe buýt

### 6.3.1. Phương pháp

Mỗi phòng được so sánh với toàn bộ các điểm trạm xe buýt. Tọa độ phòng và trạm được chuyển sang EPSG:32648, sau đó tính khoảng cách theo mét. Một phòng được coi là nằm trong vùng phục vụ minh họa nếu khoảng cách đến ít nhất một trạm không vượt quá 300 m.

Khi bật bộ lọc, ứng dụng hiển thị các điểm trạm và vòng tròn bán kính 300 m tương ứng trên bản đồ. Kết quả phòng cũng phải tiếp tục thỏa mãn bán kính trường và các bộ lọc thuộc tính đang bật.

### 6.3.2. Giới hạn diễn giải

Khoảng cách được tính là khoảng cách phẳng/đường chim bay, không phải chiều dài lộ trình đi bộ. Chưa xét đường bị chia cắt, lối sang đường, rào chắn, thời gian chờ hoặc tần suất xe. Các vị trí trạm hiện là dữ liệu mô phỏng, do đó bản đồ chỉ minh họa thao tác buffer và spatial query.

## 6.4. Truy vấn điểm trong vùng polygon

Ứng dụng cung cấp lớp polygon khu vực và tùy chọn chỉ hiển thị các phòng nằm trong vùng này. Điểm phòng và các đỉnh polygon được chuyển sang EPSG:32648 để thực hiện phép kiểm tra point-in-polygon. Khi bật truy vấn, các điểm ở bên ngoài polygon không xuất hiện trong danh sách và lớp marker kết quả.

Chức năng này minh họa truy vấn không gian dạng chọn điểm theo vùng. Polygon hiện có không phải ranh giới phường chính thức, vì vậy không được dùng để báo cáo số lượng phòng theo đơn vị hành chính thực tế.

## 6.5. Heatmap phòng giá thấp

### 6.5.1. Quy tắc tạo heatmap

Lớp heatmap sử dụng các phòng có tình trạng `available` và giá thuê không quá 3 triệu đồng/tháng. Mỗi điểm nhận trọng số dựa trên giá: trong ngưỡng đã chọn, giá thấp hơn nhận trọng số tương đối cao hơn. Leaflet.heat nội suy hiệu ứng màu quanh các điểm theo tham số bán kính và độ mờ của lớp.

### 6.5.2. Cách đọc kết quả

Vùng có màu đậm hơn cho biết có sự tập trung tương đối cao hơn của các điểm đầu vào theo thiết lập trực quan hiện tại. Heatmap hỗ trợ nhận diện nhanh cụm điểm trong bản demo; màu sắc không biểu thị số phòng chính xác tại một vùng diện tích cố định.

Đây không phải phân tích Kernel Density Estimation đã hiệu chỉnh thống kê. Kết quả phụ thuộc vào tập điểm, trọng số giá, mức zoom và tham số hiển thị. Muốn so sánh mật độ giữa các khu vực hoặc thời điểm cần chuẩn hóa dữ liệu và dùng phương pháp phân tích phù hợp.

## 6.6. Đánh giá các chức năng phân tích

| Chức năng | Đầu vào | Kết quả trên ứng dụng | Giới hạn hiện tại |
|---|---|---|---|
| Buffer trường và truy vấn khoảng cách | Điểm trường, điểm phòng, bán kính | Polygon vùng đệm, danh sách phòng trong ngưỡng | Tọa độ mô phỏng; khoảng cách đường chim bay |
| Buffer trạm và truy vấn 300 m | Điểm trạm, điểm phòng | Vòng đệm quanh trạm và các phòng gần ít nhất một trạm | Trạm mô phỏng; chưa phân tích theo mạng đường |
| Point-in-polygon | Điểm phòng, polygon khu vực | Lọc các điểm nằm trong vùng | Polygon mô phỏng, không phải địa giới chính thức |
| Heatmap giá thấp | Điểm phòng, giá và tình trạng | Lớp mật độ tương đối có trọng số | Dùng để trực quan hóa; chưa phải KDE thống kê |

## 6.7. Tổng kết chương

Các chức năng phân tích trong đề tài gồm buffer quanh trường, buffer 300 m quanh trạm, truy vấn điểm nằm trong polygon và heatmap phòng giá thấp. Các phép đo khoảng cách và kiểm tra vùng dùng tọa độ EPSG:32648, còn hình học hiển thị trên bản đồ được chuyển về EPSG:4326. Kết quả chứng minh các thao tác kỹ thuật trên dữ liệu mẫu; mức độ đại diện thực tế phụ thuộc vào chất lượng dữ liệu đầu vào.

# CHƯƠNG 7. CÀI ĐẶT, TRÌNH DIỄN VÀ ĐÁNH GIÁ

## 7.1. Môi trường triển khai

Ứng dụng là trang web tĩnh, gồm HTML, CSS, JavaScript và các tệp GeoJSON. Không cần cài đặt cơ sở dữ liệu hoặc máy chủ GIS. Cần có Python 3 (hoặc một máy chủ tĩnh tương đương) và trình duyệt web hiện đại. Kết nối Internet được dùng để tải thư viện từ CDN, font chữ và tile nền OpenStreetMap.

## 7.2. Hướng dẫn cài đặt và chạy

1. Mở PowerShell tại thư mục dự án.
2. Khởi động máy chủ web tĩnh:

   ```powershell
   python -m http.server 8000
   ```

3. Mở trình duyệt và truy cập <http://localhost:8000>.
4. Để dừng máy chủ, quay lại cửa sổ PowerShell và nhấn `Ctrl+C`.

Có thể dùng tiện ích Live Server của Visual Studio Code thay thế. Không nên mở `index.html` trực tiếp bằng `file://`, vì trình duyệt có thể chặn việc tải GeoJSON qua `fetch()`.

## 7.3. Kịch bản trình diễn

1. Mở trang và quan sát lớp nền, vị trí trường và các điểm phòng trọ.
2. Bật/tắt lớp tuyến buýt và polygon khu vực trong bảng “Loại hình học”.
3. Tìm theo mã, tên hoặc địa chỉ mô tả; quan sát danh sách và marker cập nhật.
4. Thay đổi ngân sách, diện tích tối thiểu và tình trạng phòng.
5. Đổi bán kính quanh trường; quan sát vùng đệm, số lượng và các phòng trong ngưỡng.
6. Bật “Gần trạm xe buýt” để hiển thị trạm và vòng đệm 300 m, đồng thời lọc danh sách.
7. Bật “Truy vấn trong vùng phường” để minh họa phép kiểm tra điểm trong polygon.
8. Bật “Heatmap giá rẻ” để quan sát phân bố tương đối của các phòng mẫu còn trống có giá thấp.
9. Chọn một phòng trên danh sách để xem popup và vị trí trên bản đồ.

## 7.4. Đánh giá mức độ đáp ứng mục tiêu

| Mục tiêu/yêu cầu | Mức độ đáp ứng trong bản demo |
|---|---|
| Hiển thị điểm, đường và vùng vector | Có điểm phòng/trường/trạm, tuyến LineString và polygon khu vực; các lớp đường/vùng có thể bật/tắt |
| Thống nhất CRS dữ liệu web | GeoJSON sử dụng EPSG:4326; tọa độ chuyển sang EPSG:32648 cho tính toán mét |
| Truy vấn theo bán kính quanh trường | Có lựa chọn bán kính, hiển thị buffer và lọc phòng theo khoảng cách |
| Tìm phòng gần trạm trong 300 m | Có lọc khoảng cách đến ít nhất một trạm và hiển thị vùng đệm 300 m |
| Truy vấn theo vùng | Có tùy chọn point-in-polygon với lớp polygon |
| Trực quan hóa tập trung phòng giá thấp | Có lớp heatmap cho phòng còn trống trong ngưỡng giá cấu hình |
| Giao diện demo tương tác | Có tìm kiếm, bộ lọc, popup, pan/zoom và danh sách kết quả |
| Độ tin cậy kết quả thực địa | Chưa đáp ứng; dữ liệu chuyên đề hiện là dữ liệu mô phỏng |

## 7.5. Ưu điểm

- Sản phẩm chạy trên trình duyệt và có thể trình diễn trực tiếp.
- Dữ liệu được phân thành các lớp có hình học điểm, đường và vùng.
- Có sự kết hợp giữa lọc thuộc tính và truy vấn không gian.
- CRS và đơn vị tính khoảng cách được mô tả rõ; phép đo theo mét dùng UTM Zone 48N.
- Giao diện thể hiện đồng thời bản đồ, danh sách và thông tin chi tiết đối tượng.
- Cấu trúc dữ liệu GeoJSON thuận tiện thay thế dữ liệu mẫu bằng bộ dữ liệu khác.

## 7.6. Hạn chế

- Dữ liệu phòng, trạm, tuyến, polygon và điểm trường chưa được xác minh thực tế.
- Ứng dụng chưa có cơ sở dữ liệu tập trung, tài khoản, phân quyền, nhập liệu trực tuyến hoặc cập nhật tự động.
- Tải toàn bộ dữ liệu về trình duyệt nên phù hợp với demo nhỏ; chưa tối ưu cho bộ dữ liệu quy mô lớn.
- Tìm phòng gần trạm dùng khoảng cách đường chim bay, chưa dùng mạng lưới đường hoặc thời gian di chuyển.
- Heatmap mang tính trực quan hóa tương đối, chưa phải mô hình mật độ thống kê.
- Các thư viện và lớp nền hiện tải trực tuyến, nên phụ thuộc kết nối Internet và dịch vụ bên ngoài.

## 7.7. Hướng phát triển

- Khảo sát vị trí phòng, giá, diện tích và tình trạng; lưu nguồn và thời điểm xác minh.
- Thay điểm trạm/tuyến bằng dữ liệu giao thông công cộng có nguồn rõ ràng; cập nhật polygon địa giới chính thức khi được phép sử dụng.
- Đưa các điểm trường, trạm và cấu hình CRS vào các tệp dữ liệu riêng thay vì khai báo trong mã JavaScript.
- Xây dựng backend và cơ sở dữ liệu không gian như PostgreSQL/PostGIS khi cần nhiều dữ liệu hoặc nhiều người dùng.
- Bổ sung nhập GeoJSON/CSV, kiểm tra hình học, quản lý cập nhật và lọc nâng cao.
- Tính khả năng tiếp cận theo mạng đường, khoảng cách đi bộ hoặc thời gian di chuyển.
- Nếu cần phân tích mật độ định lượng, áp dụng phương pháp kernel density với tham số, đơn vị diện tích, chuẩn hóa và đánh giá phù hợp.
- Bổ sung kiểm thử trên nhiều trình duyệt, thiết bị, kích thước dữ liệu và điều kiện mạng.

## 7.8. Tổng kết chương

Chương này đã nêu môi trường và cách chạy ứng dụng, kịch bản trình diễn, mức độ đáp ứng yêu cầu, ưu điểm, hạn chế và hướng phát triển. WebGIS hiện đáp ứng mục tiêu minh họa các chức năng tìm kiếm và phân tích không gian. Để trở thành công cụ hỗ trợ tìm nhà trọ thực tế, bước quan trọng tiếp theo là thu thập, xác minh và duy trì dữ liệu có nguồn rõ ràng.

# KẾT LUẬN VÀ KIẾN NGHỊ

## 1. Kết luận

Đề tài đã xây dựng một ứng dụng WebGIS hỗ trợ tìm kiếm và minh họa phân tích nhà trọ quanh khu vực trường đại học. Sản phẩm tổ chức dữ liệu không gian thành các lớp điểm, đường và vùng; sử dụng GeoJSON cho dữ liệu chuyên đề; hiển thị bằng Leaflet trên nền OpenStreetMap.

Ứng dụng có các chức năng tìm kiếm theo từ khóa, lọc theo giá thuê, diện tích và tình trạng, truy vấn phòng theo khoảng cách đến trường, lọc phòng trong phạm vi 300 m quanh trạm xe buýt, truy vấn điểm trong polygon và hiển thị heatmap các phòng mẫu giá thấp. Tọa độ được lưu/trao đổi ở EPSG:4326 và chuyển sang EPSG:32648 để tính toán khoảng cách theo mét trong phạm vi nghiên cứu.

Về mặt học tập, sản phẩm minh họa được quy trình kết hợp dữ liệu thuộc tính với dữ liệu không gian trong một ứng dụng web tương tác. Tuy nhiên, dữ liệu phòng trọ, trạm, tuyến, polygon và điểm trường của bản hiện tại là mô phỏng hoặc chưa được xác minh. Do đó, sản phẩm chứng minh khả năng triển khai chức năng, chưa cung cấp cơ sở để kết luận về hiện trạng nhà trọ thực tế.

## 2. Kiến nghị

- Thu thập dữ liệu thực tế theo quy trình có thể kiểm tra, ghi rõ nguồn, thời điểm và phương pháp xác minh.
- Kiểm tra tọa độ và hệ quy chiếu từ dữ liệu gốc; sử dụng tham số chuyển đổi phù hợp khi làm việc với VN-2000.
- Bổ sung dữ liệu trạm/tuyến và ranh giới hành chính từ nguồn có thẩm quyền hoặc giấy phép sử dụng phù hợp.
- Cập nhật dữ liệu định kỳ để phản ánh thay đổi về giá và tình trạng phòng.
- Mở rộng ứng dụng bằng cơ sở dữ liệu không gian, công cụ quản trị và phân tích khả năng tiếp cận theo mạng lưới giao thông.
- Khi báo cáo kết quả định lượng, chỉ diễn giải trong giới hạn độ chính xác, độ đầy đủ và thời điểm của dữ liệu.

# TÀI LIỆU THAM KHẢO

Danh mục dưới đây liệt kê tài liệu công nghệ và định dạng được sử dụng; khi hoàn thiện báo cáo theo quy định của đơn vị đào tạo, cần chuẩn hóa cách trích dẫn và bổ sung ngày truy cập.

1. Leaflet, *Leaflet Documentation*, <https://leafletjs.com/reference.html>.
2. Open Geospatial Consortium, *RFC 7946: The GeoJSON Format*, <https://www.rfc-editor.org/rfc/rfc7946>.
3. EPSG Geodetic Parameter Dataset, *EPSG:4326 – WGS 84* và *EPSG:32648 – WGS 84 / UTM zone 48N*, <https://epsg.org/>.
4. Proj4js, *Proj4js Documentation*, <https://proj4js.org/>.
5. OpenStreetMap contributors, *Copyright and License*, <https://www.openstreetmap.org/copyright>.
6. Leaflet.heat, *Leaflet.heat source repository and usage documentation*, <https://github.com/Leaflet/Leaflet.heat>.

# PHỤ LỤC A. CẤU TRÚC TỆP TRONG SẢN PHẨM

```text
index.html                      Giao diện ứng dụng
style.css                       Kiểu hiển thị
app.js                          Nạp dữ liệu, truy vấn và phân tích
data/rooms.geojson              50 điểm phòng trọ mô phỏng
data/transport-areas.geojson    Tuyến buýt và polygon mô phỏng
README.md                       Hướng dẫn chạy và giới hạn dữ liệu
BAO_CAO_GIS.md                  Báo cáo kỹ thuật tổng quan
MO_DAU_CHUONG_1.md              Mở đầu và Chương 1
CHUONG_2_3.md                   Chương 2 và Chương 3
CHUONG_4_5.md                   Chương 4 và Chương 5
CHUONG_6_7_KET_LUAN.md          Chương 6, Chương 7 và phần cuối báo cáo
```

# PHỤ LỤC B. THUẬT NGỮ VÀ VIẾT TẮT

| Thuật ngữ | Giải thích |
|---|---|
| GIS | Geographic Information System – Hệ thống thông tin địa lý |
| WebGIS | Hệ thống thông tin địa lý được cung cấp qua môi trường web |
| CRS | Coordinate Reference System – Hệ quy chiếu/hệ tọa độ tham chiếu |
| GeoJSON | Định dạng JSON dùng để mã hóa dữ liệu không gian địa lý |
| Buffer | Vùng đệm tạo quanh một đối tượng theo khoảng cách xác định |
| Spatial query | Truy vấn lựa chọn đối tượng dựa trên quan hệ/vị trí không gian |
| Heatmap | Bản đồ nhiệt biểu diễn cường độ/mật độ tương đối bằng màu sắc |
| UTM | Universal Transverse Mercator – Hệ tọa độ chiếu ngang đồng góc |
| EPSG:4326 | Hệ tọa độ địa lý WGS 84, tọa độ kinh độ/vĩ độ |
| EPSG:32648 | WGS 84 / UTM zone 48N, hệ tọa độ phẳng theo mét |
