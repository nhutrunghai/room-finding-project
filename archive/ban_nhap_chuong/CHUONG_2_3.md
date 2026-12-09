# CHƯƠNG 2. CƠ SỞ LÝ THUYẾT VÀ CÔNG NGHỆ

## 2.1. Hệ thống thông tin địa lý

Hệ thống thông tin địa lý (Geographic Information System – GIS) là hệ thống dùng để thu thập, quản lý, xử lý, phân tích và trình bày dữ liệu gắn với vị trí trên bề mặt Trái Đất. Một đối tượng GIS thường gồm hai thành phần liên kết với nhau: **dữ liệu hình học** mô tả vị trí và hình dạng; **dữ liệu thuộc tính** mô tả đặc điểm của đối tượng.

Trong bài toán này, một phòng trọ được biểu diễn bằng hình học điểm và có các thuộc tính như mã phòng, tên mô tả, địa chỉ, giá thuê, diện tích và tình trạng. Trạm xe buýt cũng là đối tượng điểm; tuyến xe buýt là đối tượng đường; ranh giới khu vực được mô hình hóa bằng đối tượng vùng.

## 2.2. WebGIS

WebGIS là hệ thống cung cấp bản đồ và một số chức năng GIS qua môi trường web. Người dùng thao tác trên trình duyệt để di chuyển, phóng to/thu nhỏ bản đồ, bật tắt lớp, truy vấn đối tượng và xem kết quả. Trong phạm vi đề tài, ứng dụng là WebGIS phía trình duyệt: các tệp GeoJSON được tải về và thao tác bằng JavaScript; chưa có máy chủ GIS hoặc cơ sở dữ liệu không gian phía sau.

Quy trình hoạt động khái quát như sau:

1. Trình duyệt tải trang giao diện và thư viện bản đồ.
2. Ứng dụng tải các tệp GeoJSON chứa lớp phòng trọ, tuyến và khu vực.
3. Leaflet hiển thị dữ liệu trên nền bản đồ.
4. Khi người dùng thay đổi điều kiện tìm kiếm, ứng dụng lọc thuộc tính và thực hiện phép tính không gian.
5. Danh sách kết quả, ký hiệu trên bản đồ và các lớp phân tích được cập nhật.

## 2.3. Mô hình dữ liệu vector

Dữ liệu vector biểu diễn đối tượng địa lý bằng tọa độ và các hình học cơ bản. Đề tài sử dụng đủ ba loại hình học sau:

| Loại hình học | Biểu diễn trong đề tài | Ví dụ |
|---|---|---|
| Điểm (Point) | Một cặp tọa độ kinh độ, vĩ độ | Phòng trọ, trạm xe buýt, trường đại học |
| Đường (LineString) | Một chuỗi các đỉnh nối tiếp nhau | Tuyến xe buýt minh họa |
| Vùng (Polygon) | Một hoặc nhiều vòng khép kín | Polygon khu vực/phường minh họa |

Đối tượng điểm phù hợp khi kích thước không gian của đối tượng nhỏ hơn độ phân giải bản đồ hoặc mục tiêu chính là thể hiện vị trí. Đường mô tả đối tượng có chiều dài như tuyến giao thông. Polygon mô tả vùng có ranh giới khép kín. Hình học cần được gắn với thuộc tính và hệ tọa độ đúng để có thể hiển thị, đo đạc và truy vấn nhất quán.

## 2.4. Hệ tọa độ và phép chiếu

### 2.4.1. EPSG:4326

EPSG:4326 là hệ tọa độ địa lý WGS 84, biểu diễn vị trí bằng kinh độ và vĩ độ theo đơn vị độ. Đây là CRS dùng trong các tệp GeoJSON của dự án. Theo quy ước tọa độ GeoJSON, vị trí được ghi theo thứ tự **[kinh độ, vĩ độ]**.

EPSG:4326 thuận tiện cho lưu trữ, trao đổi dữ liệu và đầu vào/đầu ra của nhiều thư viện bản đồ web. Tuy nhiên, đơn vị độ không phải đơn vị tuyến tính cố định theo mặt đất; vì vậy không nên lấy hiệu số độ để diễn giải trực tiếp là khoảng cách mét.

### 2.4.2. Hiển thị trên bản đồ web

Leaflet nhận tọa độ địa lý dạng vĩ độ, kinh độ để xác định vị trí đối tượng. Lớp nền XYZ của OpenStreetMap sử dụng phép chiếu Web Mercator, EPSG:3857. Leaflet thực hiện việc chiếu để đặt các đối tượng địa lý lên bản đồ nền. Do đó, EPSG:4326 là CRS của dữ liệu trao đổi/đầu vào, còn bản đồ nền web thường được phân phối theo EPSG:3857.

### 2.4.3. EPSG:32648 cho phép tính theo mét

Để tính khoảng cách trong khu vực Thành phố Hồ Chí Minh, ứng dụng chuyển tọa độ từ EPSG:4326 sang **WGS 84 / UTM zone 48N, EPSG:32648** bằng thư viện Proj4js. UTM biểu diễn vị trí trên mặt phẳng theo đơn vị mét, phù hợp hơn cho các phép tính cục bộ như khoảng cách và tạo vùng đệm.

Ứng dụng tính khoảng cách Euclid trên tọa độ UTM cho truy vấn khoảng cách đến trường và trạm xe buýt. Đây là phép đo phẳng trong hệ chiếu đã chọn; sai số chiếu trong phạm vi nghiên cứu nhỏ so với độ chính xác của dữ liệu mô phỏng. Nếu sử dụng dữ liệu VN-2000, cần xác định đúng datum, kinh tuyến trục, múi chiếu và tham số chuyển đổi từ nguồn dữ liệu. Không thể chỉ đổi mã EPSG hoặc gán nhãn CRS để thay thế cho phép chuyển đổi.

## 2.5. Định dạng GeoJSON

GeoJSON là định dạng dữ liệu không gian dựa trên JSON, thường dùng để truyền dữ liệu vector trên web. Một `Feature` chứa `geometry` và `properties`; một `FeatureCollection` chứa danh sách các đối tượng. Dự án dùng các kiểu hình học `Point`, `LineString` và `Polygon`.

Ví dụ rút gọn của một phòng trọ:

```json
{
  "type": "Feature",
  "properties": {
    "id": "PT001",
    "name": "Phòng trọ minh họa",
    "price": 2.2,
    "area": 18,
    "status": "available"
  },
  "geometry": {
    "type": "Point",
    "coordinates": [106.6588, 10.7724]
  }
}
```

Trong ví dụ, `price` có đơn vị triệu đồng/tháng, `area` có đơn vị m², `status` nhận giá trị `available` hoặc `occupied`; `coordinates` theo thứ tự kinh độ, vĩ độ. Khi đưa dữ liệu thực vào, cần duy trì nhất quán về kiểu dữ liệu, đơn vị và CRS.

## 2.6. Các phép phân tích không gian

### 2.6.1. Vùng đệm (Buffer)

Buffer là vùng được tạo xung quanh một đối tượng theo khoảng cách xác định. Buffer quanh điểm tạo thành vùng xấp xỉ hình tròn; bán kính được tính theo đơn vị của CRS phẳng. Trong đề tài, các phép tính buffer được thực hiện trong EPSG:32648 để khoảng cách dùng đơn vị mét.

Ứng dụng tạo buffer bán kính lựa chọn quanh trường và buffer 300 m quanh các điểm trạm xe buýt. Để hiển thị trên bản đồ, các đỉnh vùng đệm được chuyển về EPSG:4326. Vòng tròn hiển thị là đường biên đa giác xấp xỉ được tạo từ các điểm phương vị quanh tâm.

### 2.6.2. Truy vấn theo khoảng cách

Truy vấn theo khoảng cách chọn các đối tượng nằm trong một ngưỡng xác định tính từ đối tượng tham chiếu. Với mỗi phòng, chương trình chuyển tọa độ phòng và tâm phân tích sang EPSG:32648, tính khoảng cách và so sánh với bán kính. Phòng có khoảng cách nhỏ hơn hoặc bằng bán kính được chọn.

Đề tài áp dụng truy vấn này cho hai trường hợp: phòng nằm trong bán kính quanh trường; phòng nằm cách ít nhất một trạm xe buýt không quá 300 m. Kết quả được kết hợp với các điều kiện thuộc tính như giá, diện tích và tình trạng phòng.

### 2.6.3. Truy vấn điểm nằm trong vùng

Point-in-polygon kiểm tra một điểm có nằm bên trong polygon hay không. Ứng dụng dùng phép kiểm tra này để minh họa lựa chọn các phòng trọ trong polygon khu vực. Tọa độ điểm và các đỉnh polygon được chuyển sang hệ tọa độ phẳng trước khi kiểm tra.

### 2.6.4. Heatmap

Heatmap biểu diễn mật độ tương đối của các điểm bằng vùng màu liên tục. Trong ứng dụng, các phòng mô phỏng còn trống có giá không quá 3 triệu đồng/tháng được đưa vào lớp heatmap; mức giá rẻ hơn nhận trọng số lớn hơn. Lớp này giúp quan sát khu vực có nhiều điểm giá thấp tập trung.

Heatmap của bản demo là trực quan hóa mật độ điểm có trọng số, không phải kết quả phân tích mật độ kernel đã hiệu chỉnh thống kê. Cách thể hiện phụ thuộc bán kính làm mờ, cường độ và dữ liệu đầu vào; không nên diễn giải màu sắc như mật độ thị trường chính xác.

## 2.7. Công nghệ sử dụng

| Công nghệ | Vai trò trong hệ thống |
|---|---|
| HTML | Cấu trúc trang và các thành phần giao diện |
| CSS | Bố cục, màu sắc, kiểu hiển thị và đáp ứng kích thước màn hình |
| JavaScript | Tải GeoJSON, xử lý sự kiện, lọc và phân tích dữ liệu phía trình duyệt |
| Leaflet | Bản đồ tương tác, lớp điểm/đường/vùng, marker, popup và điều khiển bản đồ |
| Proj4js | Chuyển tọa độ EPSG:4326 ↔ EPSG:32648 để tính toán theo mét |
| Leaflet.heat | Hiển thị lớp heatmap |
| GeoJSON | Lưu và trao đổi dữ liệu vector của đề tài |
| OpenStreetMap | Cung cấp lớp nền bản đồ trực tuyến |

Các thư viện JavaScript và bản đồ nền trong cấu hình hiện tại được tải từ CDN khi có kết nối Internet. Ứng dụng được chạy qua máy chủ web tĩnh cục bộ để trình duyệt có thể tải các tệp GeoJSON bằng `fetch()`.

## 2.8. Tổng kết chương

Chương này đã trình bày mô hình GIS/WebGIS, ba loại hình học vector, cách tổ chức GeoJSON, hệ quy chiếu sử dụng và các phép phân tích chính. EPSG:4326 được dùng cho dữ liệu trao đổi, EPSG:32648 được dùng cho phép đo theo mét, còn nền OpenStreetMap được hiển thị theo Web Mercator. Các khái niệm này là cơ sở cho việc mô tả dữ liệu và quy trình xử lý ở Chương 3.

# CHƯƠNG 3. KHẢO SÁT, THU THẬP VÀ XỬ LÝ DỮ LIỆU

## 3.1. Khu vực nghiên cứu

Khu vực minh họa của đề tài nằm quanh Đại học Bách khoa – Đại học Quốc gia Thành phố Hồ Chí Minh, cơ sở đường Lý Thường Kiệt, Thành phố Hồ Chí Minh. Điểm trường được sử dụng làm tâm cho truy vấn khoảng cách và tạo vùng đệm. Các phòng trọ mẫu được phân bố trong một phạm vi lân cận để trình diễn bộ lọc và phân tích.

Phạm vi bản đồ nền có thể thay đổi theo thao tác zoom và pan. Phạm vi truy vấn phòng được xác định bằng bán kính người dùng chọn trên giao diện, gồm 1, 2, 3 hoặc 5 km. Đây là phạm vi xử lý của ứng dụng, không phải ranh giới hành chính hoặc ranh giới khảo sát chính thức.

## 3.2. Danh mục và nguồn dữ liệu

| Lớp dữ liệu | Hình học | Số lượng trong bản demo | Nguồn và tình trạng |
|---|---|---:|---|
| Phòng trọ | Point | 50 | Tạo mô phỏng trong `data/rooms.geojson`; không phải tin đăng hoặc khảo sát xác minh |
| Trạm xe buýt | Point | 6 | Tọa độ khai báo mô phỏng trong `app.js`; chưa đối chiếu với trạm thực tế |
| Tuyến xe buýt | LineString | 2 | Hình học mô phỏng trong `data/transport-areas.geojson`; không phải dữ liệu GTFS chính thức |
| Khu vực/phường | Polygon | 1 | Polygon mô phỏng trong `data/transport-areas.geojson`; không phải địa giới hành chính chính thức |
| Trường đại học | Point | 1 | Điểm tham chiếu khai báo trong `app.js` để minh họa khu vực phân tích; cần xác minh tọa độ nếu dùng trong nghiên cứu thực tế |
| Bản đồ nền | Tile raster trực tuyến | — | OpenStreetMap qua dịch vụ tile; dùng để định hướng và hiển thị nền |

**Lưu ý về nguồn:** dữ liệu phòng trọ, trạm, tuyến, polygon và điểm trường trong bản demo chưa được thu thập hoặc xác minh theo một cuộc khảo sát thực địa. Chúng được dùng để trình diễn cấu trúc dữ liệu và chức năng WebGIS. OpenStreetMap chỉ là nguồn nền bản đồ trong ứng dụng; điều đó không có nghĩa các thuộc tính phòng trọ trong GeoJSON được lấy từ OpenStreetMap.

## 3.3. Cấu trúc dữ liệu thuộc tính

### 3.3.1. Lớp phòng trọ

Lớp phòng trọ nằm trong tệp `data/rooms.geojson`. Mỗi phòng là một GeoJSON Feature kiểu Point với các thuộc tính chính:

| Trường | Kiểu | Mô tả |
|---|---|---|
| `id` | Chuỗi | Mã duy nhất của phòng, ví dụ `PT001` |
| `name` | Chuỗi | Tên mô tả phòng trọ |
| `address` | Chuỗi | Địa chỉ/khu vực mô tả phục vụ giao diện |
| `price` | Số | Giá thuê, đơn vị triệu đồng/tháng |
| `area` | Số | Diện tích phòng, đơn vị m² |
| `status` | Chuỗi | Tình trạng phòng: `available` hoặc `occupied` |
| `busNearby` | Boolean | Thuộc tính mô phỏng có sẵn trong dữ liệu; phép lọc trên ứng dụng hiện tính lại bằng khoảng cách đến các trạm mẫu |
| `geometry.coordinates` | Mảng số | Tọa độ `[kinh độ, vĩ độ]` theo EPSG:4326 |

### 3.3.2. Lớp tuyến và khu vực

Tệp `data/transport-areas.geojson` là một `FeatureCollection`, gồm hai Feature `LineString` mô tả tuyến xe buýt mẫu và một Feature `Polygon` mô tả khu vực mẫu. Các thuộc tính gồm `id`, `name`, `kind` và `source`. Giá trị `source: simulated` giúp nhận biết các hình học này là dữ liệu mô phỏng.

Các điểm trường và trạm xe buýt hiện được khai báo trong mã JavaScript thay vì nằm trong GeoJSON riêng. Khi mở rộng đề tài, nên chuyển chúng thành một lớp GeoJSON độc lập để thống nhất quản lý, cập nhật và kiểm tra nguồn dữ liệu.

## 3.4. Quy trình xây dựng và xử lý dữ liệu

Quy trình dữ liệu trong bản demo gồm các bước:

1. **Xác định lớp cần có:** phòng trọ, điểm trường, trạm xe buýt, tuyến xe buýt và vùng phân tích.
2. **Tạo dữ liệu minh họa:** tạo 50 Feature Point có thuộc tính giá, diện tích, tình trạng; khai báo các điểm trạm; tạo hai LineString và một Polygon.
3. **Chuẩn hóa cấu trúc:** lưu các lớp tệp GeoJSON dạng Feature hoặc FeatureCollection; sử dụng mã đối tượng và tên trường thống nhất.
4. **Chuẩn hóa đơn vị:** giá ghi bằng triệu đồng/tháng, diện tích ghi bằng m²; trạng thái giới hạn ở `available` và `occupied`.
5. **Gán và thống nhất CRS:** tọa độ trong GeoJSON theo EPSG:4326, thứ tự `[longitude, latitude]`. Đây là hệ tọa độ địa lý cho lưu trữ và trao đổi trong ứng dụng.
6. **Nạp dữ liệu vào WebGIS:** JavaScript dùng `fetch()` để tải các tệp; Leaflet tạo các lớp điểm, đường, vùng và marker trên bản đồ.
7. **Chiếu phục vụ phân tích:** tọa độ được chuyển sang EPSG:32648 bằng Proj4js khi tính khoảng cách, tạo buffer và kiểm tra điểm nằm trong polygon.
8. **Kiểm tra cấu trúc:** kiểm tra JSON có thể phân tích, kiểu hình học đúng, tọa độ là mảng số và các trường dùng cho bộ lọc có mặt.

Với dữ liệu thực, cần thay bước tạo mô phỏng bằng thu thập từ nguồn được phép sử dụng hoặc khảo sát thực địa; lưu thêm nguồn, ngày thu thập, phương pháp xác minh và độ chính xác vị trí. Cần kiểm tra lỗi trùng mã, tọa độ ngoài khu vực, giá/diện tích bất hợp lý, trạng thái thiếu và hình học không hợp lệ trước khi phân tích.

## 3.5. Chuyển đổi hệ quy chiếu và kiểm tra tọa độ

Tọa độ đầu vào của các lớp trong GeoJSON dùng EPSG:4326 và thứ tự kinh độ trước, vĩ độ sau. Khi đưa vào Leaflet, thứ tự được đổi thành `[vĩ độ, kinh độ]` theo dạng `LatLng` mà Leaflet sử dụng. Khi cần tính theo mét, hàm xử lý chuyển `[kinh độ, vĩ độ]` từ EPSG:4326 sang EPSG:32648; kết quả có đơn vị mét.

Vùng đệm được xây dựng bằng các điểm nằm quanh tâm ở các hướng khác nhau trong hệ tọa độ UTM. Sau đó, các đỉnh được chuyển ngược về EPSG:4326 để hiển thị như một Polygon GeoJSON trên bản đồ. Truy vấn khoảng cách cũng dùng tọa độ UTM, tránh so sánh trực tiếp chênh lệch kinh/vĩ độ.

Khi có dữ liệu thực, cần xác định CRS gốc từ nguồn. Nếu nguồn đã ở VN-2000 hoặc một hệ chiếu khác, phải thực hiện phép biến đổi tọa độ bằng tham số phù hợp. Việc chỉ khai báo lại mã CRS mà không biến đổi tọa độ sẽ làm sai vị trí và kết quả đo.

## 3.6. Chất lượng và giới hạn dữ liệu

Trong trạng thái hiện tại, dữ liệu phù hợp để kiểm tra các thao tác giao diện và thuật toán ở mức minh họa, nhưng không đủ cơ sở cho kết luận thị trường hoặc giao thông thực tế. Các giới hạn chính gồm:

- Vị trí phòng, mức giá, diện tích và tình trạng là dữ liệu mô phỏng, không phản ánh tin đăng tại thời điểm cụ thể.
- Trạm và tuyến xe buýt là hình học mẫu; chưa đối chiếu với vị trí, tuyến đang vận hành hoặc lịch trình thực tế.
- Polygon khu vực chỉ dùng để minh họa truy vấn điểm trong vùng, không thể xem là ranh giới hành chính chính thức.
- Điểm trường trong ứng dụng là điểm tham chiếu phục vụ demo; cần xác minh bằng nguồn tọa độ đáng tin cậy trước khi đo đạc thực tế.
- Heatmap phụ thuộc vào tập điểm mẫu và tham số hiển thị; không thể dùng để suy rộng mật độ phòng trọ ngoài dữ liệu đầu vào.
- Bản đồ nền phụ thuộc kết nối Internet và dịch vụ tile OpenStreetMap; ứng dụng hiện chưa lưu bản đồ nền ngoại tuyến.

Do đó, khi trình bày kết quả, cần gọi các đối tượng này là “dữ liệu minh họa/mô phỏng”. Muốn chuyển đề tài thành ứng dụng hỗ trợ quyết định thực tế, cần thu thập và kiểm chứng dữ liệu, lưu ngày cập nhật, ghi nhận nguồn, đánh giá sai số vị trí và cập nhật thường xuyên.

## 3.7. Tổng kết chương

Chương này đã mô tả khu vực minh họa, danh mục các lớp không gian, cấu trúc thuộc tính và quy trình xử lý dữ liệu của hệ thống. Dữ liệu được trao đổi ở EPSG:4326, chuyển sang EPSG:32648 khi cần phép tính theo mét. Các giới hạn về nguồn và độ tin cậy của dữ liệu cũng được nêu rõ để phân biệt khả năng kỹ thuật của WebGIS với mức độ đại diện thực tế của kết quả. Trên cơ sở dữ liệu này, chương tiếp theo có thể trình bày kiến trúc, yêu cầu và thiết kế giao diện của hệ thống.
