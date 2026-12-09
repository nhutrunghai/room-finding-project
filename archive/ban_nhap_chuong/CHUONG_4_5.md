# CHƯƠNG 4. PHÂN TÍCH VÀ THIẾT KẾ HỆ THỐNG

## 4.1. Mục tiêu thiết kế

Hệ thống được thiết kế để người dùng có thể quan sát vị trí phòng trọ trên bản đồ, tìm kiếm và lọc theo các tiêu chí cơ bản, đồng thời thực hiện một số truy vấn không gian quanh trường đại học và trạm xe buýt. Thiết kế hướng đến một ứng dụng WebGIS gọn nhẹ, có thể chạy bằng máy chủ web tĩnh và đọc dữ liệu GeoJSON phía trình duyệt.

Các nguyên tắc thiết kế chính:

- Tách giao diện, xử lý ứng dụng và dữ liệu thành các tệp riêng.
- Dùng GeoJSON làm cấu trúc trao đổi dữ liệu không gian.
- Thống nhất dữ liệu đầu vào ở EPSG:4326; chuyển sang EPSG:32648 khi thực hiện phép đo theo mét.
- Cập nhật đồng bộ danh sách phòng và marker bản đồ khi điều kiện tìm kiếm thay đổi.
- Thể hiện rõ tình trạng dữ liệu mô phỏng trong giao diện và tài liệu.

## 4.2. Kiến trúc hệ thống

Ứng dụng được tổ chức theo mô hình phía trình duyệt, không yêu cầu máy chủ xử lý GIS chuyên dụng.

```text
┌──────────────────────────────────────────────────┐
│                    Người dùng                    │
│ Tìm kiếm · Bộ lọc · Bật/tắt lớp · Chọn đối tượng │
└────────────────────────┬─────────────────────────┘
                         │ thao tác giao diện
┌────────────────────────▼─────────────────────────┐
│                 Giao diện WebGIS                  │
│             index.html + style.css               │
└────────────────────────┬─────────────────────────┘
                         │ sự kiện và kết quả
┌────────────────────────▼─────────────────────────┐
│              Xử lý phía trình duyệt               │
│ app.js · lọc thuộc tính · Buffer · truy vấn vùng  │
│       Proj4js · Leaflet · Leaflet.heat            │
└───────────────┬───────────────────────┬──────────┘
                │ tải GeoJSON           │ tải tile nền
┌───────────────▼────────────┐  ┌───────▼───────────┐
│ data/*.geojson              │  │ OpenStreetMap     │
│ Dữ liệu chuyên đề của demo │  │ dịch vụ bản đồ nền│
└────────────────────────────┘  └───────────────────┘
```

### 4.2.1. Thành phần giao diện

- `index.html`: cấu trúc trang, thanh tìm kiếm, bộ lọc, bản đồ và các điều khiển lớp.
- `style.css`: bố cục, màu sắc, ký hiệu bản đồ và hiển thị thích ứng với kích thước màn hình.
- `app.js`: nạp dữ liệu, đăng ký sự kiện, tạo lớp Leaflet, lọc thuộc tính và thực hiện tính toán không gian.

### 4.2.2. Thư viện và dịch vụ ngoài

- Leaflet hiển thị bản đồ tương tác, marker, popup, lớp GeoJSON và vòng điều khiển zoom.
- Proj4js chuyển tọa độ giữa EPSG:4326 và EPSG:32648.
- Leaflet.heat tạo lớp heatmap.
- OpenStreetMap cung cấp lớp nền dạng tile.

Các thư viện được nạp qua CDN. GeoJSON nằm trong dự án và được tải qua HTTP bằng `fetch()`, do đó cần chạy ứng dụng qua máy chủ web tĩnh thay vì mở trực tiếp trang bằng giao thức `file://`.

## 4.3. Thiết kế dữ liệu

### 4.3.1. Các lớp không gian

| Tên lớp | Hình học | Nguồn hiện tại | Chức năng |
|---|---|---|---|
| Phòng trọ | Point | `data/rooms.geojson` | Hiển thị, tìm kiếm, lọc và phân tích khoảng cách |
| Trường đại học | Point | Tọa độ khai báo trong `app.js` | Tâm tạo vùng đệm và điểm tham chiếu |
| Trạm xe buýt | Point | Mảng dữ liệu trong `app.js` | Tạo buffer 300 m và truy vấn phòng gần trạm |
| Tuyến xe buýt | LineString | `data/transport-areas.geojson` | Hiển thị lớp đường giao thông minh họa |
| Khu vực/phường | Polygon | `data/transport-areas.geojson` | Hiển thị vùng và truy vấn điểm nằm trong vùng |

Các lớp phòng trọ, tuyến và polygon được tổ chức dưới dạng GeoJSON. Điểm trường và trạm buýt đang khai báo trực tiếp trong JavaScript; nếu hệ thống được mở rộng, nên tách chúng thành GeoJSON riêng để việc cập nhật dữ liệu không phụ thuộc vào mã giao diện.

### 4.3.2. Thuộc tính phòng trọ

Mỗi phòng trọ có mã định danh, tên, địa chỉ mô tả, giá thuê, diện tích và tình trạng. Giá được quy ước theo triệu đồng/tháng; diện tích theo mét vuông; tình trạng sử dụng hai giá trị `available` và `occupied`. Hình học điểm dùng tọa độ GeoJSON theo thứ tự `[kinh độ, vĩ độ]` trong EPSG:4326.

## 4.4. Thiết kế giao diện

Giao diện gồm hai khu vực chính:

1. **Bảng điều khiển bên trái:** phần giới thiệu, ô tìm kiếm, bộ lọc ngân sách, diện tích, tình trạng, bán kính từ trường, bộ lọc gần trạm xe buýt, số lượng và danh sách phòng phù hợp, thông tin thống kê truy vấn.
2. **Bản đồ bên phải:** nền OpenStreetMap, điểm trường, marker nhà trọ, các lớp đường/vùng, điều khiển heatmap, điều khiển bật/tắt lớp và chú giải.

Khi chọn một phòng trong danh sách, bản đồ di chuyển đến marker và mở popup thông tin. Khi chọn marker, popup và trạng thái chọn trên danh sách được cập nhật. Trên màn hình nhỏ, bản đồ được đưa lên trước và bảng điều khiển xuống phía dưới để thuận tiện thao tác.

## 4.5. Luồng xử lý chính

### 4.5.1. Nạp dữ liệu

Khi tải trang, ứng dụng khởi tạo bản đồ và các layer group, sau đó tải `rooms.geojson` và `transport-areas.geojson`. Các phòng hợp lệ được giữ trong bộ nhớ phía trình duyệt. Đối tượng đường và vùng được tạo thành các lớp Leaflet riêng, cho phép hiển thị hoặc ẩn theo lựa chọn của người dùng.

### 4.5.2. Tìm kiếm và lọc

Mỗi thay đổi trong ô tìm kiếm hoặc các bộ lọc gọi quy trình render. Quy trình lần lượt:

1. Đọc từ khóa và tiêu chí thuộc tính.
2. Kiểm tra giá, diện tích, trạng thái và nội dung tên/địa chỉ/mã.
3. Chuyển tọa độ phòng và điểm tham chiếu sang EPSG:32648 khi cần truy vấn khoảng cách.
4. Áp dụng điều kiện bán kính trường, vùng trạm xe buýt hoặc polygon nếu các tùy chọn đó đang bật.
5. Tạo lại marker và danh sách theo tập kết quả.
6. Cập nhật bộ đếm và thông tin thống kê trên giao diện.

### 4.5.3. Các layer bản đồ

Các lớp đối tượng được quản lý riêng để có thể cập nhật độc lập: lớp phòng trọ, lớp trạm, lớp đường, lớp polygon, vùng đệm trường, vùng đệm trạm và heatmap. Bản đồ nền là lớp tile ngoài. Việc phân lớp giúp người trình diễn bật/tắt nội dung chuyên đề mà không cần nạp lại trang.

## 4.6. Yêu cầu vận hành

Ứng dụng cần trình duyệt hiện đại có JavaScript và kết nối Internet để tải thư viện CDN, bản đồ nền và font chữ. Máy chủ tĩnh có thể chạy bằng Python:

```powershell
python -m http.server 8000
```

Sau đó mở `http://localhost:8000`. Nếu không tải được GeoJSON, ứng dụng hiển thị hướng dẫn kiểm tra máy chủ cục bộ; nếu không có Internet, lớp nền và thư viện CDN có thể không hiển thị.

## 4.7. Tổng kết chương

Chương này đã mô tả kiến trúc ứng dụng phía trình duyệt, các lớp dữ liệu, cấu trúc giao diện và luồng nạp/lọc dữ liệu. Thiết kế tách riêng phần hiển thị, xử lý và dữ liệu để thuận tiện trình diễn và thay thế dữ liệu. Chương tiếp theo trình bày cụ thể các chức năng truy vấn thuộc tính và không gian.

# CHƯƠNG 5. XÂY DỰNG CHỨC NĂNG TRUY VẤN

## 5.1. Mục tiêu chức năng

Chức năng truy vấn giúp người dùng tìm tập phòng trọ phù hợp từ dữ liệu hiện có. Hệ thống kết hợp tìm kiếm văn bản, điều kiện thuộc tính và điều kiện không gian. Kết quả được trình bày đồng thời dưới dạng danh sách và marker trên bản đồ.

## 5.2. Tìm kiếm theo từ khóa

Ô tìm kiếm nhận nội dung tên phòng, mã phòng hoặc địa chỉ mô tả. Ứng dụng đưa chuỗi tìm kiếm và trường dữ liệu về dạng chữ thường theo ngôn ngữ tiếng Việt để so khớp không phân biệt chữ hoa/chữ thường. Kết quả được cập nhật ngay trong khi người dùng nhập.

Phím tắt `Ctrl+K` (hoặc `⌘K` trên một số hệ điều hành) đưa con trỏ đến ô tìm kiếm. Phím `Escape` xóa từ khóa và đưa danh sách về trạng thái tìm kiếm không có từ khóa.

## 5.3. Lọc theo thuộc tính

### 5.3.1. Lọc theo giá thuê

Thanh ngân sách xác định giá thuê tối đa. Một phòng được giữ lại nếu giá trong thuộc tính `price` nhỏ hơn hoặc bằng ngưỡng đã chọn. Nhãn cạnh thanh trượt hiển thị mức giá đang áp dụng.

### 5.3.2. Lọc theo diện tích

Danh sách chọn diện tích tối thiểu. Phòng được giữ lại nếu thuộc tính `area` lớn hơn hoặc bằng giá trị được chọn. Người dùng có thể chọn mọi diện tích hoặc các ngưỡng 15, 20, 25 và 30 m².

### 5.3.3. Lọc theo tình trạng

Người dùng có thể xem tất cả phòng, chỉ phòng còn trống (`available`) hoặc chỉ phòng đã thuê (`occupied`). Tình trạng được thể hiện bằng nhãn riêng trên danh sách và popup.

### 5.3.4. Kết hợp điều kiện

Các bộ lọc được kết hợp theo phép AND. Một phòng chỉ xuất hiện nếu đồng thời thỏa mãn tất cả điều kiện thuộc tính và không gian đang bật. Nếu không có đối tượng phù hợp, giao diện hiển thị thông báo để người dùng điều chỉnh tiêu chí.

## 5.4. Truy vấn phòng trong bán kính quanh trường

Người dùng lựa chọn bán kính 1, 2, 3 hoặc 5 km tính từ điểm trường. Với mỗi phòng, ứng dụng chuyển tọa độ phòng và tọa độ trường từ EPSG:4326 sang EPSG:32648, rồi tính khoảng cách phẳng:

\[
d = \sqrt{(x_{phòng}-x_{trường})^2 + (y_{phòng}-y_{trường})^2}
\]

Trong đó `x`, `y` có đơn vị mét. Phòng được đưa vào kết quả nếu `d` nhỏ hơn hoặc bằng bán kính lựa chọn. Ứng dụng cũng vẽ đường biên vùng đệm tương ứng lên bản đồ. Vùng đệm hiển thị là polygon xấp xỉ được tạo từ các điểm theo phương vị quanh tâm, còn điều kiện chọn phòng được tính từ khoảng cách trong CRS chiếu.

Thông tin khoảng cách từ phòng đến trường được hiển thị trên thẻ kết quả và popup. Khi thay đổi bán kính, số lượng kết quả và marker được cập nhật lại.

## 5.5. Truy vấn phòng gần trạm xe buýt

Khi bật “Gần trạm xe buýt”, ứng dụng kiểm tra khoảng cách từ từng phòng đến toàn bộ các điểm trạm trong dữ liệu. Khoảng cách được tính trong EPSG:32648. Phòng được chọn nếu tồn tại ít nhất một trạm thỏa điều kiện:

\[
\min_{i=1..n} d(phòng, trạm_i) \leq 300\text{ m}
\]

Đồng thời, bản đồ hiển thị các điểm trạm và vòng tròn bán kính 300 m quanh mỗi trạm. Truy vấn hiện tại dùng khoảng cách đường chim bay, không tính khoảng cách đi bộ theo mạng lưới đường. Các trạm trong bản demo là dữ liệu mô phỏng, nên kết quả chỉ minh họa thao tác.

## 5.6. Truy vấn phòng trong polygon khu vực

Tùy chọn “Truy vấn trong vùng phường” bật phép kiểm tra điểm nằm trong polygon. Tọa độ phòng và các đỉnh polygon được chuyển sang EPSG:32648; phép kiểm tra point-in-polygon xác định phòng thuộc bên trong hay bên ngoài vùng. Khi bật truy vấn, các kết quả ngoài polygon bị loại khỏi danh sách và khỏi lớp marker.

Polygon trong dự án là hình học minh họa, không phải ranh giới hành chính chính thức. Chức năng này chứng minh truy vấn theo quan hệ không gian; muốn sử dụng trong phân tích thực tế cần nạp polygon có nguồn và độ chính xác đã xác minh.

## 5.7. Hiển thị kết quả truy vấn

Mỗi kết quả có tên phòng, trạng thái, địa chỉ, giá thuê, diện tích và khoảng cách tới trường. Marker trên bản đồ dùng nhãn giá để hỗ trợ so sánh nhanh. Khi người dùng chọn thẻ phòng, bản đồ pan đến vị trí tương ứng và mở popup. Chọn marker cũng làm nổi bật thẻ phòng trong danh sách.

Bộ đếm trên giao diện cho biết số phòng thỏa mãn bộ lọc hiện tại. Khối thống kê bổ sung tổng số phòng trong buffer trường, số phòng trong buffer trạm và số kết quả của truy vấn hiện tại. Các con số này được tính trực tiếp từ tập dữ liệu mô phỏng đã nạp.

## 5.8. Đặt lại điều kiện truy vấn

Nút “Đặt lại” xóa từ khóa và đưa các điều khiển về trạng thái mặc định: giá tối đa 5 triệu đồng/tháng, mọi diện tích, tất cả tình trạng, bán kính 2 km và tắt lọc trạm xe buýt. Vùng đệm trường và danh sách kết quả được cập nhật theo các giá trị này.

## 5.9. Ví dụ kịch bản trình diễn

1. Mở ứng dụng và quan sát các phòng trên bản đồ.
2. Nhập một phần mã hoặc tên phòng để tìm kiếm.
3. Giảm ngân sách và chọn diện tích tối thiểu để thu hẹp kết quả.
4. Chọn bán kính 1 km rồi 2 km để quan sát thay đổi vùng đệm và số lượng phòng.
5. Bật lọc gần trạm xe buýt để áp dụng truy vấn khoảng cách 300 m.
6. Bật lớp đường, vùng và tùy chọn truy vấn trong polygon để minh họa đủ hình học và truy vấn theo vùng.
7. Chọn một thẻ phòng để xem vị trí và thông tin popup.

## 5.10. Giới hạn chức năng truy vấn

- Tìm kiếm văn bản là so khớp chuỗi đơn giản, chưa hỗ trợ gợi ý địa chỉ hoặc tìm kiếm gần đúng.
- Khoảng cách đến trường và trạm là khoảng cách đường chim bay, không phải thời gian hoặc lộ trình di chuyển thực tế.
- Dữ liệu trạm và polygon đang mô phỏng; độ chính xác kết quả không thể suy rộng ra thực địa.
- Hệ thống tải toàn bộ dữ liệu GeoJSON vào trình duyệt, phù hợp bộ dữ liệu demo nhỏ; dữ liệu lớn nên được truy vấn qua dịch vụ bản đồ hoặc máy chủ cơ sở dữ liệu không gian.
- Một số thư viện và lớp nền cần Internet do được nạp từ CDN/dịch vụ bên ngoài.

## 5.11. Tổng kết chương

Chương này đã mô tả các truy vấn theo từ khóa, thuộc tính, khoảng cách quanh trường, vùng 300 m quanh trạm xe buýt và vùng polygon. Kết quả truy vấn được phản ánh đồng thời trên danh sách, bộ đếm và bản đồ. Các phép tính khoảng cách dùng EPSG:32648; dữ liệu mô phỏng được nêu rõ là giới hạn quan trọng khi đánh giá kết quả.
