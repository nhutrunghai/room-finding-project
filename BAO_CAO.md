# MỞ ĐẦU

## 1. Lý do chọn đề tài

Nhu cầu tìm kiếm chỗ ở phù hợp là một trong những vấn đề thiết thực đối với sinh viên, đặc biệt là sinh viên học tập xa nhà. Khi lựa chọn phòng trọ, người thuê thường phải cân nhắc đồng thời nhiều yếu tố như khoảng cách đến trường, giá thuê, diện tích, tình trạng phòng và khả năng tiếp cận phương tiện giao thông công cộng. Tuy nhiên, thông tin phòng trọ thường được đăng tải trên nhiều kênh khác nhau, thiếu sự thống nhất về cách mô tả và khó so sánh trực quan theo vị trí. Người tìm phòng vì vậy có thể mất nhiều thời gian để tổng hợp thông tin và ước lượng khoảng cách giữa nơi ở với trường học hoặc trạm xe buýt.

Hệ thống thông tin địa lý trên nền tảng Web (WebGIS) cho phép tổ chức, hiển thị và truy vấn dữ liệu gắn với vị trí địa lý thông qua trình duyệt. Khi kết hợp dữ liệu phòng trọ với bản đồ, người dùng có thể quan sát mối liên hệ giữa giá thuê, vị trí, trường đại học và giao thông công cộng; đồng thời lọc các phòng theo tiêu chí cụ thể. Các phép phân tích không gian như vùng đệm quanh trường, vùng phục vụ quanh trạm xe buýt và bản đồ nhiệt cũng giúp thể hiện mức độ tập trung của các phòng trọ trong khu vực nghiên cứu.

Từ nhu cầu thực tế đó, đề tài **“Xây dựng hệ thống WebGIS hỗ trợ tìm kiếm và phân tích mật độ nhà trọ quanh khu vực trường đại học”** được lựa chọn. Đề tài tập trung xây dựng một ứng dụng WebGIS tương tác, sử dụng khu vực Trường Đại học Điện lực, đường Hoàng Quốc Việt, Hà Nội làm khu vực minh họa. Sản phẩm hướng đến việc trình bày cách tổ chức dữ liệu không gian, thực hiện truy vấn và trực quan hóa kết quả trên nền bản đồ web.

## 2. Mục tiêu nghiên cứu

### 2.1. Mục tiêu tổng quát

Xây dựng hệ thống WebGIS hỗ trợ tìm kiếm, hiển thị và thực hiện một số phân tích không gian đối với dữ liệu nhà trọ quanh khu vực trường đại học.

### 2.2. Mục tiêu cụ thể

- Xây dựng các lớp dữ liệu vector dạng điểm, đường và vùng phục vụ bài toán, gồm phòng trọ và trạm xe buýt, tuyến xe buýt, cùng polygon khu vực hành chính minh họa.
- Tổ chức dữ liệu không gian ở định dạng GeoJSON với tọa độ địa lý EPSG:4326 để trao đổi và hiển thị trên bản đồ web.
- Xây dựng giao diện bản đồ tương tác cho phép phóng to, thu nhỏ, di chuyển bản đồ, xem thông tin đối tượng và bật/tắt lớp dữ liệu.
- Hỗ trợ tìm kiếm và lọc phòng trọ theo từ khóa, giá thuê, diện tích, tình trạng phòng và khoảng cách đến trường.
- Thực hiện truy vấn phòng nằm trong vùng đệm quanh trường và trong phạm vi 300 m tính từ trạm xe buýt.
- Minh họa truy vấn điểm nằm trong vùng polygon và hiển thị heatmap các phòng giá thấp.
- Mô tả rõ nguồn, hệ quy chiếu, phương pháp xử lý và giới hạn của dữ liệu sử dụng.

## 3. Đối tượng và phạm vi nghiên cứu

### 3.1. Đối tượng nghiên cứu

Đối tượng nghiên cứu là dữ liệu không gian và thuộc tính liên quan đến phòng trọ quanh trường đại học, cùng một số đối tượng hỗ trợ phân tích gồm trường đại học, trạm xe buýt, tuyến xe buýt và vùng nghiên cứu dạng polygon.

### 3.2. Phạm vi không gian

Khu vực minh họa là vùng lân cận Trường Đại học Điện lực, địa chỉ 236 Hoàng Quốc Việt, Hà Nội. Ứng dụng cho phép thay đổi bán kính phân tích quanh trường để minh họa việc lựa chọn đối tượng theo khoảng cách.

### 3.3. Phạm vi nội dung

Đề tài tập trung vào xây dựng ứng dụng WebGIS phía trình duyệt, tổ chức dữ liệu GeoJSON và thực hiện các chức năng tìm kiếm, lọc, hiển thị lớp bản đồ, tạo vùng đệm, truy vấn đối tượng trong vùng và trực quan hóa mật độ điểm. Đề tài chưa xây dựng hệ thống tài khoản, cơ sở dữ liệu máy chủ, quy trình cập nhật tin đăng tự động hoặc chức năng giao dịch cho thuê.

### 3.4. Phạm vi dữ liệu

Phiên bản hiện tại sử dụng 50 điểm phòng trọ cùng dữ liệu trạm, tuyến xe buýt và polygon khu vực **mô phỏng cho mục đích học tập**. Các tọa độ, mức giá, tình trạng phòng, tuyến và ranh giới chưa được xác minh bằng khảo sát thực địa hoặc đối chiếu với nguồn dữ liệu chính thức. Vì vậy, kết quả trong ứng dụng chỉ minh họa quy trình và chức năng kỹ thuật, không đại diện cho hiện trạng thị trường nhà trọ.

## 4. Câu hỏi nghiên cứu

- Có thể tổ chức dữ liệu phòng trọ và các đối tượng liên quan thành những lớp không gian nào để phục vụ tìm kiếm trên WebGIS?
- WebGIS có thể hỗ trợ người dùng lọc và quan sát phòng trọ theo giá, diện tích, tình trạng và khoảng cách đến trường như thế nào?
- Các phép phân tích vùng đệm và truy vấn theo vùng có thể được áp dụng ra sao để xác định phòng gần trường hoặc gần trạm xe buýt?
- Heatmap có thể hỗ trợ nhận biết khu vực tập trung các phòng giá thấp như thế nào, và cần lưu ý gì khi diễn giải kết quả từ dữ liệu mô phỏng?

## 5. Phương pháp nghiên cứu

- **Phương pháp tổng hợp tài liệu:** tìm hiểu các khái niệm GIS, WebGIS, dữ liệu vector, GeoJSON, hệ quy chiếu và các phép phân tích không gian được sử dụng trong đề tài.
- **Phương pháp xây dựng dữ liệu:** tổ chức các đối tượng thành dữ liệu GeoJSON gồm hình học và thuộc tính. Trong bản demo hiện tại, dữ liệu được tạo mô phỏng để kiểm tra luồng chức năng.
- **Phương pháp xử lý không gian:** lưu và trao đổi tọa độ ở EPSG:4326; chuyển sang WGS 84 / UTM zone 48N (EPSG:32648) để tính khoảng cách theo mét và kiểm tra quan hệ điểm nằm trong polygon.
- **Phương pháp phân tích:** tạo vùng đệm quanh trường và các trạm xe buýt, truy vấn điểm nhà trọ trong các vùng này, truy vấn điểm trong polygon và biểu diễn mật độ điểm bằng heatmap.
- **Phương pháp phát triển ứng dụng:** sử dụng HTML, CSS, JavaScript và Leaflet để xây dựng giao diện WebGIS; dùng GeoJSON làm nguồn dữ liệu phía trình duyệt và OpenStreetMap làm bản đồ nền.
- **Phương pháp đánh giá:** đối chiếu các chức năng đã xây dựng với mục tiêu đề tài, kiểm tra cấu trúc dữ liệu, hệ quy chiếu được sử dụng và khả năng thao tác trên giao diện.

## 6. Ý nghĩa của đề tài

### 6.1. Ý nghĩa thực tiễn

Ứng dụng minh họa cách tập hợp thông tin nhà trọ trên bản đồ để người dùng có thể quan sát vị trí, so sánh một số thuộc tính và tìm kiếm theo tiêu chí. Nếu được cập nhật bằng dữ liệu khảo sát đáng tin cậy, mô hình có thể làm cơ sở cho một công cụ hỗ trợ sinh viên tìm nơi ở phù hợp hơn.

### 6.2. Ý nghĩa học tập

Đề tài tạo cơ hội vận dụng kiến thức về dữ liệu vector, hệ quy chiếu, GeoJSON, bản đồ web và truy vấn không gian vào một bài toán cụ thể. Sản phẩm cũng giúp minh họa mối liên hệ giữa dữ liệu điểm, đường, vùng và các phép phân tích GIS.

## 7. Sản phẩm dự kiến

- Một ứng dụng WebGIS chạy trên trình duyệt, có thể thao tác tìm kiếm, lọc, phóng to/thu nhỏ và xem thông tin đối tượng.
- Các lớp dữ liệu mẫu dạng điểm, đường và vùng được tổ chức bằng GeoJSON.
- Các chức năng phân tích gồm vùng đệm quanh trường, truy vấn nhà trọ gần trạm xe buýt, truy vấn điểm trong polygon và heatmap phòng giá thấp.
- Báo cáo mô tả cơ sở lý thuyết, dữ liệu, thiết kế, chức năng, kết quả và giới hạn của sản phẩm.

## 8. Bố cục báo cáo

- **Mở đầu:** trình bày lý do chọn đề tài, mục tiêu, phạm vi, phương pháp và ý nghĩa nghiên cứu.
- **Chương 1 – Tổng quan đề tài:** giới thiệu WebGIS và bài toán tìm nhà trọ, khảo sát cách tiếp cận hiện có, xác định yêu cầu và giới hạn hệ thống.
- **Chương 2 – Cơ sở lý thuyết và công nghệ:** trình bày GIS/WebGIS, mô hình dữ liệu vector, hệ quy chiếu, GeoJSON, Buffer, truy vấn không gian và công nghệ sử dụng.
- **Chương 3 – Khảo sát, thu thập và xử lý dữ liệu:** mô tả khu vực nghiên cứu, các lớp dữ liệu, nguồn dữ liệu, cấu trúc thuộc tính và quy trình chuẩn hóa.
- **Chương 4 – Phân tích và thiết kế hệ thống:** trình bày yêu cầu, kiến trúc, thiết kế dữ liệu, giao diện và quy trình xử lý.
- **Chương 5 – Xây dựng chức năng truy vấn:** trình bày các chức năng tìm kiếm và lọc phòng trọ.
- **Chương 6 – Phân tích không gian và kết quả:** trình bày vùng đệm, truy vấn theo khoảng cách/vùng và heatmap.
- **Chương 7 – Cài đặt, trình diễn và đánh giá:** hướng dẫn chạy, đánh giá kết quả, nêu giới hạn và hướng phát triển.
- **Kết luận và kiến nghị:** tổng kết kết quả và đề xuất hoàn thiện hệ thống.

# CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI

## 1.1. Tổng quan về WebGIS

Hệ thống thông tin địa lý (GIS) là tập hợp phương pháp và công cụ phục vụ việc thu thập, lưu trữ, quản lý, phân tích và trình bày dữ liệu có tham chiếu đến vị trí địa lý. Khác với dữ liệu thông thường, dữ liệu GIS mô tả đồng thời hình học của đối tượng và các thuộc tính gắn với đối tượng đó. Ví dụ, một phòng trọ có thể được biểu diễn bằng một điểm trên bản đồ, kèm theo địa chỉ, giá thuê, diện tích và tình trạng cho thuê.

WebGIS là hệ thống cung cấp một phần hoặc toàn bộ chức năng GIS thông qua môi trường web. Người dùng truy cập hệ thống bằng trình duyệt, thao tác trực tiếp với bản đồ và nhận kết quả mà không cần cài đặt phần mềm GIS chuyên dụng trên thiết bị. Một ứng dụng WebGIS thường gồm bản đồ nền, các lớp dữ liệu chuyên đề, công cụ tương tác và các chức năng truy vấn hoặc phân tích.

Trong đề tài này, Leaflet được sử dụng để hiển thị bản đồ và lớp dữ liệu trên trình duyệt. Các lớp dữ liệu chuyên đề được lưu ở định dạng GeoJSON; bản đồ nền được cung cấp bởi OpenStreetMap. Ứng dụng thực hiện lọc dữ liệu và một số phép tính không gian ở phía trình duyệt nhằm phục vụ bản demo.

## 1.2. Tổng quan bài toán tìm kiếm nhà trọ quanh trường đại học

Việc lựa chọn phòng trọ là bài toán có nhiều tiêu chí. Người thuê thường quan tâm đến giá thuê, diện tích, tình trạng còn phòng, khoảng cách đến trường và khả năng tiếp cận phương tiện công cộng. Các tiêu chí này vừa gồm thuộc tính mô tả vừa phụ thuộc vào vị trí địa lý.

Khi thông tin được trình bày chủ yếu dưới dạng danh sách hoặc bài đăng riêng lẻ, người tìm phòng khó hình dung sự phân bố của các lựa chọn, so sánh vị trí giữa nhiều phòng và đánh giá khoảng cách một cách thống nhất. Bản đồ có thể bổ sung góc nhìn không gian bằng cách đặt các vị trí phòng trọ cùng trường học, trạm xe buýt và tuyến giao thông trong một giao diện chung.

Với WebGIS, người dùng có thể lọc các phòng thỏa điều kiện thuộc tính, giới hạn kết quả theo bán kính quanh trường, kiểm tra phòng gần trạm xe buýt và xem phân bố các phòng giá thấp. Đây là bài toán phù hợp để minh họa khả năng kết hợp truy vấn thuộc tính với truy vấn không gian.

## 1.3. Khảo sát cách tiếp cận hiện có

Người tìm nhà hiện có thể tham khảo tin đăng trên các trang rao vặt, mạng xã hội, bản đồ trực tuyến hoặc thông tin do người quen cung cấp. Các kênh này có thể cung cấp thông tin hữu ích, nhưng thông tin về giá, tình trạng phòng và vị trí thường do nhiều người đăng với cách trình bày khác nhau. Việc đối chiếu đồng thời các tiêu chí và đánh giá phân bố theo khoảng cách vì thế có thể đòi hỏi người dùng tự tổng hợp.

Các bản đồ trực tuyến thông dụng hỗ trợ tra cứu địa điểm và chỉ đường, nhưng không nhất thiết tích hợp một bộ dữ liệu phòng trọ đã chuẩn hóa cùng các bộ lọc và phân tích chuyên biệt cho đề tài. Sản phẩm trong đề tài tập trung minh họa một giao diện bản đồ có lớp phòng trọ riêng và các thao tác truy vấn không gian cơ bản. Đây là phạm vi thử nghiệm học tập, không nhằm khẳng định hệ thống thay thế các nền tảng rao vặt hoặc bản đồ đang được sử dụng.

## 1.4. Đối tượng sử dụng và yêu cầu hệ thống

### 1.4.1. Đối tượng sử dụng

- **Sinh viên hoặc người tìm phòng:** tìm và so sánh các phòng theo vị trí, giá, diện tích, tình trạng và khoảng cách.
- **Người quản lý dữ liệu hoặc người trình diễn:** quan sát các lớp bản đồ, điều chỉnh tiêu chí truy vấn và minh họa kết quả phân tích.
- **Giảng viên/người đánh giá:** xem xét cách tổ chức dữ liệu không gian, hệ quy chiếu, các phép phân tích và mức độ hoàn thiện của sản phẩm demo.

### 1.4.2. Yêu cầu chức năng

1. Hiển thị bản đồ nền và các lớp dữ liệu điểm, đường, vùng.
2. Hiển thị vị trí phòng trọ với thông tin giá thuê, diện tích, tình trạng và địa chỉ mô tả.
3. Tìm kiếm phòng theo tên, mã hoặc khu vực.
4. Lọc phòng theo mức giá tối đa, diện tích tối thiểu và tình trạng.
5. Lọc phòng nằm trong bán kính lựa chọn quanh trường.
6. Tạo và hiển thị vùng đệm 300 m quanh trạm xe buýt; hỗ trợ truy vấn phòng nằm trong phạm vi này.
7. Bật/tắt lớp tuyến xe buýt và polygon khu vực; hỗ trợ truy vấn điểm nằm trong polygon.
8. Hiển thị heatmap các phòng trọ giá thấp theo dữ liệu được nạp.
9. Cập nhật danh sách và số lượng kết quả phù hợp với điều kiện truy vấn.

### 1.4.3. Yêu cầu phi chức năng

- Giao diện dễ hiểu, có nhãn tiếng Việt và hoạt động trên trình duyệt máy tính hoặc thiết bị di động.
- Các lớp dữ liệu phải có cấu trúc và hệ tọa độ được mô tả rõ ràng.
- Kết quả phân tích phải gắn với tiêu chí và đơn vị đo cụ thể.
- Ứng dụng cần có hướng dẫn chạy và thông báo khi không tải được dữ liệu.
- Báo cáo phải phân biệt rõ dữ liệu mô phỏng với dữ liệu thực tế đã xác minh.

## 1.5. Phạm vi và giới hạn của hệ thống

Hệ thống hiện là ứng dụng WebGIS tĩnh chạy qua máy chủ web cục bộ. Dữ liệu được đọc từ các tệp GeoJSON trong dự án và các thao tác lọc, phân tích được thực hiện ở phía trình duyệt. Ứng dụng tập trung vào khu vực minh họa quanh Trường Đại học Điện lực, Hoàng Quốc Việt, Hà Nội.

Dữ liệu phòng trọ, trạm xe buýt, tuyến xe buýt và polygon khu vực hiện có tính chất mô phỏng. Vì vậy, số lượng phòng nằm trong vùng, vị trí các cụm trên heatmap và khả năng tiếp cận trạm chỉ chứng minh luồng xử lý của ứng dụng; các kết quả này không được dùng để kết luận về hiện trạng thực tế. Hệ thống cũng chưa có cơ sở dữ liệu trực tuyến, tài khoản người dùng, chức năng đăng tin, kiểm chứng tin hoặc cập nhật tự động.

## 1.6. Tổng kết chương

Chương này đã giới thiệu bối cảnh và bài toán tìm kiếm nhà trọ quanh trường đại học, trình bày khái niệm WebGIS ở mức cần thiết cho đề tài, xác định mục tiêu, người dùng, yêu cầu và giới hạn của hệ thống. Trên cơ sở đó, các chương tiếp theo sẽ trình bày cơ sở lý thuyết, dữ liệu không gian, thiết kế hệ thống và cách triển khai các chức năng truy vấn, phân tích.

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

Để tính khoảng cách trong khu vực Hà Nội, ứng dụng chuyển tọa độ từ EPSG:4326 sang **WGS 84 / UTM zone 48N, EPSG:32648** bằng thư viện Proj4js. UTM biểu diễn vị trí trên mặt phẳng theo đơn vị mét, phù hợp hơn cho các phép tính cục bộ như khoảng cách và tạo vùng đệm.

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
    "coordinates": [105.7859, 21.0472]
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

Khu vực minh họa của đề tài nằm quanh Trường Đại học Điện lực, địa chỉ 236 Hoàng Quốc Việt, Hà Nội. Điểm trường được sử dụng làm tâm cho truy vấn khoảng cách và tạo vùng đệm. Các phòng trọ mô phỏng được phân bố trong một phạm vi lân cận để trình diễn bộ lọc và phân tích.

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

Mỗi kết quả có tên phòng, trạng thái, địa chỉ, giá thuê, diện tích và khoảng cách tới trường. Liên kết địa chỉ mở vị trí phòng trong Google Maps; popup có liên kết xem vị trí và yêu cầu chỉ đường đi bộ đến phòng. Danh sách có thể sắp xếp theo giá thấp, khoảng cách tới trường hoặc diện tích lớn. Người dùng có thể chọn tối đa ba phòng để đối chiếu đồng thời giá thuê, diện tích, khoảng cách, tình trạng và khả năng gần trạm mẫu. Biểu đồ cột phân nhóm giá được tính lại theo tập kết quả sau khi áp dụng bộ lọc. Marker trên bản đồ dùng nhãn giá để hỗ trợ so sánh nhanh. Khi người dùng chọn phần còn lại của thẻ phòng, bản đồ pan đến vị trí tương ứng và mở popup. Chọn marker cũng làm nổi bật thẻ phòng trong danh sách. Tọa độ phòng và thuộc tính đều là dữ liệu mô phỏng.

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
8. Đổi tiêu chí sắp xếp, chọn hai hoặc ba thẻ để so sánh, rồi quan sát biểu đồ giá thay đổi theo bộ lọc.

## 5.10. Giới hạn chức năng truy vấn

- Tìm kiếm văn bản là so khớp chuỗi đơn giản, chưa hỗ trợ gợi ý địa chỉ hoặc tìm kiếm gần đúng.
- Khoảng cách đến trường và trạm là khoảng cách đường chim bay, không phải thời gian hoặc lộ trình di chuyển thực tế.
- Dữ liệu trạm và polygon đang mô phỏng; độ chính xác kết quả không thể suy rộng ra thực địa.
- Hệ thống tải toàn bộ dữ liệu GeoJSON vào trình duyệt, phù hợp bộ dữ liệu demo nhỏ; dữ liệu lớn nên được truy vấn qua dịch vụ bản đồ hoặc máy chủ cơ sở dữ liệu không gian.
- Một số thư viện và lớp nền cần Internet do được nạp từ CDN/dịch vụ bên ngoài.

## 5.11. Tổng kết chương

Chương này đã mô tả các truy vấn theo từ khóa, thuộc tính, khoảng cách quanh trường, vùng 300 m quanh trạm xe buýt và vùng polygon. Kết quả truy vấn được phản ánh đồng thời trên danh sách, bộ đếm và bản đồ. Các phép tính khoảng cách dùng EPSG:32648; dữ liệu mô phỏng được nêu rõ là giới hạn quan trọng khi đánh giá kết quả.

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

### 6.6.1. Chỉ số tổng quan theo bộ lọc hiện tại

Bên cạnh lớp bản đồ, ứng dụng tính bốn chỉ số trên tập phòng đang thỏa mãn tất cả điều kiện lọc: số phòng phù hợp, giá thuê trung vị, khoảng cách trung vị đến trường và số phòng trong tập kết quả nằm cách trạm xe buýt không quá 300 m. Khi không có phòng phù hợp, các giá trị trung vị được để trống thay vì gán bằng 0. Giao diện ghi rõ các tiêu chí đang áp dụng để người xem hiểu phạm vi của các con số.

Với bộ lọc mặc định của dữ liệu mô phỏng (giá tối đa 5 triệu đồng/tháng, mọi diện tích, mọi tình trạng, bán kính trường 2 km), ứng dụng trả về 40 phòng; giá trung vị 2,8 triệu đồng/tháng; khoảng cách trung vị 1,01 km; trong đó 11 phòng cách một trạm mẫu không quá 300 m. Đây là kết quả minh họa của dữ liệu mô phỏng, không đại diện thị trường thực tế.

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
10. Thử ba tiêu chí sắp xếp, chọn từ hai đến ba phòng để đối chiếu và quan sát biểu đồ phân bố giá.

### 7.3.1. Giao diện và thống kê kết quả

Hình 7.1 minh họa bản đồ, bộ lọc và các chỉ số tổng quan trên kết quả mặc định. Các giá trị trong ảnh được tính trực tiếp từ dữ liệu mô phỏng đi kèm dự án.

![Hình 7.1. Giao diện WebGIS và các chỉ số trên tập kết quả đang lọc.](media/webgis-overview.png)

### 7.3.2. Tìm kiếm và lọc thuộc tính

Hình 7.2 minh họa danh sách đã sắp xếp theo khoảng cách và bảng đối chiếu hai phòng. Bảng so sánh giá, diện tích, khoảng cách đến trường, tình trạng và gần trạm mẫu.

![Hình 7.2. Sắp xếp và so sánh hai phòng trọ.](media/webgis-filtered.png)

### 7.3.3. Heatmap phòng giá thấp

Hình 7.3 minh họa lớp heatmap khi bật trên bản đồ. Biểu đồ phân bố giá phía danh sách tổng hợp số phòng theo năm khoảng giá và thay đổi cùng các bộ lọc; heatmap thể hiện phân bố tương đối của các điểm phòng mẫu còn trống có giá thấp, không phải mật độ khảo sát thực tế.

![Hình 7.3. Heatmap các phòng trọ mô phỏng giá thấp.](media/webgis-heatmap.png)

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
index.html                       Giao diện ứng dụng
style.css                        Kiểu hiển thị
app.js                           Nạp dữ liệu, truy vấn và phân tích
data/rooms.geojson               50 điểm phòng trọ mô phỏng
data/transport-areas.geojson     Tuyến buýt và polygon mô phỏng
media/                           Ảnh chụp giao diện đưa vào báo cáo
BAO_CAO.md                       Nguồn Markdown chính của toàn báo cáo
build_report.py                  Tạo DOCX có bìa, mục lục và hình minh họa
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
