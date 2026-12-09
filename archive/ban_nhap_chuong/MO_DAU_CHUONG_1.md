# MỞ ĐẦU

## 1. Lý do chọn đề tài

Nhu cầu tìm kiếm chỗ ở phù hợp là một trong những vấn đề thiết thực đối với sinh viên, đặc biệt là sinh viên học tập xa nhà. Khi lựa chọn phòng trọ, người thuê thường phải cân nhắc đồng thời nhiều yếu tố như khoảng cách đến trường, giá thuê, diện tích, tình trạng phòng và khả năng tiếp cận phương tiện giao thông công cộng. Tuy nhiên, thông tin phòng trọ thường được đăng tải trên nhiều kênh khác nhau, thiếu sự thống nhất về cách mô tả và khó so sánh trực quan theo vị trí. Người tìm phòng vì vậy có thể mất nhiều thời gian để tổng hợp thông tin và ước lượng khoảng cách giữa nơi ở với trường học hoặc trạm xe buýt.

Hệ thống thông tin địa lý trên nền tảng Web (WebGIS) cho phép tổ chức, hiển thị và truy vấn dữ liệu gắn với vị trí địa lý thông qua trình duyệt. Khi kết hợp dữ liệu phòng trọ với bản đồ, người dùng có thể quan sát mối liên hệ giữa giá thuê, vị trí, trường đại học và giao thông công cộng; đồng thời lọc các phòng theo tiêu chí cụ thể. Các phép phân tích không gian như vùng đệm quanh trường, vùng phục vụ quanh trạm xe buýt và bản đồ nhiệt cũng giúp thể hiện mức độ tập trung của các phòng trọ trong khu vực nghiên cứu.

Từ nhu cầu thực tế đó, đề tài **“Xây dựng hệ thống WebGIS hỗ trợ tìm kiếm và phân tích mật độ nhà trọ quanh khu vực trường đại học”** được lựa chọn. Đề tài tập trung xây dựng một ứng dụng WebGIS tương tác, sử dụng khu vực Đại học Bách khoa – Đại học Quốc gia Thành phố Hồ Chí Minh làm khu vực minh họa. Sản phẩm hướng đến việc trình bày cách tổ chức dữ liệu không gian, thực hiện truy vấn và trực quan hóa kết quả trên nền bản đồ web.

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

Khu vực minh họa là vùng lân cận Đại học Bách khoa – Đại học Quốc gia Thành phố Hồ Chí Minh, cơ sở đường Lý Thường Kiệt, Thành phố Hồ Chí Minh. Ứng dụng cho phép thay đổi bán kính phân tích quanh trường để minh họa việc lựa chọn đối tượng theo khoảng cách.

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

Hệ thống hiện là ứng dụng WebGIS tĩnh chạy qua máy chủ web cục bộ. Dữ liệu được đọc từ các tệp GeoJSON trong dự án và các thao tác lọc, phân tích được thực hiện ở phía trình duyệt. Ứng dụng tập trung vào một khu vực minh họa quanh Đại học Bách khoa – ĐHQG TP.HCM.

Dữ liệu phòng trọ, trạm xe buýt, tuyến xe buýt và polygon khu vực hiện có tính chất mô phỏng. Vì vậy, số lượng phòng nằm trong vùng, vị trí các cụm trên heatmap và khả năng tiếp cận trạm chỉ chứng minh luồng xử lý của ứng dụng; các kết quả này không được dùng để kết luận về hiện trạng thực tế. Hệ thống cũng chưa có cơ sở dữ liệu trực tuyến, tài khoản người dùng, chức năng đăng tin, kiểm chứng tin hoặc cập nhật tự động.

## 1.6. Tổng kết chương

Chương này đã giới thiệu bối cảnh và bài toán tìm kiếm nhà trọ quanh trường đại học, trình bày khái niệm WebGIS ở mức cần thiết cho đề tài, xác định mục tiêu, người dùng, yêu cầu và giới hạn của hệ thống. Trên cơ sở đó, các chương tiếp theo sẽ trình bày cơ sở lý thuyết, dữ liệu không gian, thiết kế hệ thống và cách triển khai các chức năng truy vấn, phân tích.
