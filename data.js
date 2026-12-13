/* =========================================================
   NGÂN HÀNG CÂU HỎI 4 MÔN HỌC KỲ I · NĂM 3 (OnHK1Y2)
   Bạn hãy dán toàn bộ mảng câu hỏi của từng môn vào đúng
   các trường mcq, shortAnswers, essays tương ứng bên dưới.
   ========================================================= */

window.STUDY_DATA = {
  subjects: [
    {
      id: "pos351",
      code: "POS 351",
      name: "Chủ nghĩa xã hội khoa học",
      subtitle: "Sứ mệnh lịch sử giai cấp công nhân, thời kỳ quá độ, dân chủ XHCN & vấn đề dân tộc – tôn giáo.",
      mcq: [
        {
          id: "pos-q1",
          chapter: "Chương 2: Sứ mệnh lịch sử của giai cấp công nhân",
          question: "Điều kiện khách quan quy định sứ mệnh lịch sử của giai cấp công nhân là gì?",
          options: [
            "Số lượng giai cấp công nhân chiếm tuyệt đối trong dân cư ngay từ đầu",
            "Địa vị kinh tế - xã hội và đặc điểm chính trị - xã hội của giai cấp công nhân",
            "Sự giúp đỡ trực tiếp từ các tổ chức quốc tế",
            "Trình độ học vấn đại học của toàn bộ đội ngũ công nhân"
          ],
          answer: 1,
          explanation: "Địa vị kinh tế (đại diện cho lực lượng sản xuất tiên tiến) và đặc điểm chính trị - xã hội (tính tổ chức, kỷ luật cao, tinh thần cách mạng triệt để) là hai điều kiện khách quan quyết định sứ mệnh lịch sử của giai cấp công nhân."
        },
        {
          id: "pos-q2",
          chapter: "Chương 3: Chủ nghĩa xã hội và thời kỳ quá độ",
          question: "Đặc điểm nổi bật của thời kỳ quá độ lên chủ nghĩa xã hội trên lĩnh vực kinh tế là gì?",
          options: [
            "Chỉ tồn tại duy nhất thành phần kinh tế nhà nước",
            "Xóa bỏ hoàn toàn quan hệ hàng hóa - tiền tệ",
            "Tồn tại nền kinh tế nhiều thành phần, trong đó có những thành phần đối lập",
            "Kinh tế tư nhân giữ vai trò chủ đạo tuyệt đối"
          ],
          answer: 2,
          explanation: "Trong thời kỳ quá độ, cơ cấu kinh tế tất yếu tồn tại nhiều thành phần kinh tế đan xen và vận động theo định hướng xã hội chủ nghĩa."
        }
      ],
      shortAnswers: [
        {
          id: "pos-s1",
          chapter: "Chương 2",
          question: "Nêu 2 điều kiện chủ quan để giai cấp công nhân thực hiện thắng lợi sứ mệnh lịch sử.",
          answer: "1) Sự phát triển của bản thân giai cấp công nhân cả về số lượng và chất lượng; 2) Đảng Cộng sản là nhân tố chủ quan quan trọng nhất, giữ vai trò lãnh đạo.",
          keywords: ["Số lượng & chất lượng", "Đảng Cộng sản lãnh đạo", "Liên minh công - nông - trí"]
        }
      ],
      essays: [
        {
          id: "pos-e1",
          title: "Phân tích đặc điểm của giai cấp công nhân Việt Nam và nội dung sứ mệnh lịch sử hiện nay.",
          rubric: [
            "Khái niệm và đặc điểm ra đời: Ra đời trước giai cấp tư sản dân tộc đầu thế kỷ XX, gắn bó mật thiết với giai cấp nông dân.",
            "Biến đổi hiện nay: Tăng nhanh về số lượng, đa dạng cơ cấu ngành nghề, hình thành đội ngũ công nhân tri thức làm chủ công nghệ.",
            "Nội dung sứ mệnh: Đi đầu trong sự nghiệp công nghiệp hóa, hiện đại hóa đất nước gắn với phát triển kinh tế tri thức và bảo vệ vững chắc Tổ quốc."
          ],
          note: "Cần nhấn mạnh vai trò lãnh đạo của Đảng Cộng sản Việt Nam và khối đại đoàn kết toàn dân tộc."
        }
      ]
    },

    {
      id: "dtecs231",
      code: "DTE CS 231",
      name: "Mạng máy tính & Quản trị hệ thống",
      subtitle: "Mô hình OSI/TCP-IP, định tuyến, chia mạng con Subnetting, dịch vụ mạng và giám sát hạ tầng Linux.",
      mcq: [
        {
          id: "cs231-q1",
          chapter: "Chương 1: Kiến trúc mạng & Phân tầng",
          question: "Giao thức nào hoạt động ở tầng Transport (Tầng 4) đảm bảo truyền dữ liệu tin cậy, hướng kết nối?",
          options: [
            "UDP (User Datagram Protocol)",
            "ICMP (Internet Control Message Protocol)",
            "TCP (Transmission Control Protocol)",
            "ARP (Address Resolution Protocol)"
          ],
          answer: 2,
          explanation: "TCP thiết lập kết nối thông qua bắt tay 3 bước (Three-way Handshake), đánh số thứ tự gói tin và xác nhận ACK để đảm bảo độ tin cậy."
        },
        {
          id: "cs231-q2",
          chapter: "Chương 3: Địa chỉ IP & Subnetting",
          question: "Mạng con sử dụng Subnet Mask 255.255.255.224 (/27) cung cấp tối đa bao nhiêu địa chỉ IP khả dụng cho Host?",
          options: [
            "32 địa chỉ",
            "30 địa chỉ",
            "62 địa chỉ",
            "14 địa chỉ"
          ],
          answer: 1,
          explanation: "Prefix /27 để lại 32 - 27 = 5 bit cho phần Host. Số IP khả dụng là 2^5 - 2 = 30 địa chỉ (trừ địa chỉ mạng và địa chỉ Broadcast)."
        }
      ],
      shortAnswers: [
        {
          id: "cs231-s1",
          chapter: "Quản trị Linux",
          question: "Phân biệt chức năng của tệp /etc/passwd và /etc/shadow trên hệ thống Linux.",
          answer: "/etc/passwd lưu thông tin tài khoản người dùng (UID, GID, Home directory, Shell) và mọi user đều đọc được; /etc/shadow lưu mật khẩu đã băm (hash) và chính sách hết hạn mật khẩu, chỉ user root mới có quyền đọc.",
          keywords: ["/etc/passwd (thông tin user)", "/etc/shadow (mật khẩu băm)", "Phân quyền root"]
        }
      ],
      essays: [
        {
          id: "cs231-e1",
          title: "Trình bày quá trình bắt tay 3 bước (3-Way Handshake) của TCP và ý nghĩa trong bảo mật mạng.",
          rubric: [
            "Bước 1 (SYN): Client gửi gói tin cờ SYN=1 kèm số thứ tự ban đầu seq=x tới Server.",
            "Bước 2 (SYN-ACK): Server phản hồi gói cờ SYN=1, ACK=1 với seq=y và ack=x+1.",
            "Bước 3 (ACK): Client gửi gói ACK=1 với seq=x+1, ack=y+1 để hoàn tất thiết lập phiên.",
            "Liên hệ bảo mật: Giải thích cơ chế tấn công SYN Flood làm cạn kiệt bảng kết nối nửa mở (Half-open connections) và giải pháp SYN Cookies."
          ],
          note: "Vẽ sơ đồ mũi tên trao đổi gói tin giữa Client và Server sẽ giúp bài làm rõ ràng hơn."
        }
      ]
    },

    {
      id: "cr250",
      code: "CR 250",
      name: "Mật mã học & An toàn dữ liệu",
      subtitle: "Mã hóa đối xứng (AES), bất đối xứng (RSA/ECC), hàm băm mật mã, chữ ký số và hạ tầng khóa công khai PKI.",
      mcq: [
        {
          id: "cr250-q1",
          chapter: "Chương 2: Mã hóa đối xứng",
          question: "Chế độ hoạt động (Block Cipher Mode) nào của AES KHÔNG nên sử dụng vì giữ nguyên mẫu dữ liệu trùng lặp giữa các khối bản rõ?",
          options: [
            "GCM (Galois/Counter Mode)",
            "CBC (Cipher Block Chaining)",
            "ECB (Electronic Codebook)",
            "CTR (Counter Mode)"
          ],
          answer: 2,
          explanation: "Chế độ ECB mã hóa độc lập từng khối 128-bit với cùng một khóa nên hai khối bản rõ giống nhau sẽ cho ra hai khối bản mã giống hệt nhau, làm lộ cấu trúc dữ liệu."
        },
        {
          id: "cr250-q2",
          chapter: "Chương 4: Hàm băm & Chữ ký số",
          question: "Trong quy trình tạo chữ ký số (Digital Signature), người gửi dùng khóa nào để ký lên giá trị băm (Hash) của thông điệp?",
          options: [
            "Khóa công khai của người gửi",
            "Khóa bí mật (Private Key) của người gửi",
            "Khóa công khai của người nhận",
            "Khóa phiên đối xứng (Session Key)"
          ],
          answer: 1,
          explanation: "Người gửi ký bằng Private Key của chính mình để đảm bảo tính xác thực (Authentication) và chống chối bỏ (Non-repudiation); người nhận dùng Public Key của người gửi để kiểm tra."
        }
      ],
      shortAnswers: [
        {
          id: "cr250-s1",
          chapter: "Hàm băm",
          question: "Nêu 3 tính chất an toàn cốt lõi của một hàm băm mật mã (Cryptographic Hash Function).",
          answer: "1) Kháng tiền ảnh (Pre-image resistance - một chiều); 2) Kháng tiền ảnh thứ hai (Second pre-image resistance); 3) Kháng xung đột mạnh (Collision resistance - khó tìm 2 đầu vào khác nhau có cùng giá trị băm).",
          keywords: ["Pre-image resistance", "Second pre-image", "Collision resistance"]
        }
      ],
      essays: [
        {
          id: "cr250-e1",
          title: "So sánh mã hóa đối xứng (AES) và mã hóa bất đối xứng (RSA), giải thích mô hình mã hóa lai (Hybrid Encryption).",
          rubric: [
            "Mã hóa đối xứng (AES): Dùng chung 1 khóa bí mật, tốc độ rất nhanh, phù hợp mã hóa dữ liệu lớn nhưng khó khăn trong khâu phân phối khóa an toàn.",
            "Mã hóa bất đối xứng (RSA): Dùng cặp khóa Public/Private, giải quyết bài toán trao đổi khóa và chữ ký số nhưng tốc độ tính toán chậm.",
            "Mô hình mã hóa lai (TLS/HTTPS): Dùng RSA/ECDH để trao đổi an toàn khóa phiên (Session Key), sau đó dùng AES-GCM với khóa phiên đó để mã hóa toàn bộ luồng dữ liệu."
          ],
          note: "Nêu rõ độ dài khóa khuyến nghị hiện nay (AES-256, RSA-2048 trở lên)."
        }
      ]
    },

    {
      id: "cmucs376",
      code: "CMU-CS 376",
      name: "Bảo mật Web, API & Kiểm thử xâm nhập",
      subtitle: "OWASP Top 10, SQL Injection, XSS, CSRF, Broken Access Control (IDOR) và quy trình Pentest thực chiến.",
      mcq: [
        {
          id: "cs376-q1",
          chapter: "Module 1: Injection & Server-Side Flaws",
          question: "Biện pháp phòng chống lỗ hổng SQL Injection triệt để và chuẩn xác nhất ở tầng lập trình ứng dụng là gì?",
          options: [
            "Lọc bỏ từ khóa SELECT và UNION bằng biểu thức chính quy phía Client",
            "Sử dụng Prepared Statements (Parameterized Queries)",
            "Ẩn thông báo lỗi cơ sở dữ liệu trên giao diện người dùng",
            "Mã hóa Base64 toàn bộ tham số đầu vào trước khi nối chuỗi SQL"
          ],
          answer: 1,
          explanation: "Prepared Statements tách biệt hoàn toàn cấu trúc câu lệnh SQL với dữ liệu tham số truyền vào, khiến trình biên dịch CSDL luôn coi đầu vào là dữ liệu thuần túy thay vì mã thực thi."
        },
        {
          id: "cs376-q2",
          chapter: "Module 2: Authentication & Access Control",
          question: "Lỗ hổng cho phép người dùng thay đổi tham số `user_id=105` thành `user_id=106` trên API để xem hồ sơ của người khác thuộc nhóm nào?",
          options: [
            "Cross-Site Request Forgery (CSRF)",
            "IDOR (Insecure Direct Object Reference / Broken Access Control)",
            "Server-Side Request Forgery (SSRF)",
            "DOM-based Cross-Site Scripting (XSS)"
          ],
          answer: 1,
          explanation: "IDOR xảy ra khi ứng dụng tin tưởng định danh đối tượng do người dùng cung cấp mà không kiểm tra quyền sở hữu (Authorization) ở phía Server."
        }
      ],
      shortAnswers: [
        {
          id: "cs376-s1",
          chapter: "Client-Side Security",
          question: "Nêu cơ chế hoạt động của thuộc tính Cookie `HttpOnly` và `SameSite=Strict` trong bảo vệ phiên đăng nhập.",
          answer: "`HttpOnly` ngăn không cho mã JavaScript (`document.cookie`) truy cập cookie, giúp giảm thiểu rủi ro đánh cắp token qua XSS; `SameSite=Strict` ngăn trình duyệt gửi kèm cookie trong các yêu cầu liên trang (cross-site), giúp phòng chống tấn công CSRF.",
          keywords: ["HttpOnly chống XSS", "SameSite=Strict chống CSRF", "Session Token"]
        }
      ],
      essays: [
        {
          id: "cs376-e1",
          title: "Phân tích các lỗ hổng phổ biến trên JWT (JSON Web Token) và cách cấu hình xác thực API an toàn.",
          rubric: [
            "Cấu trúc JWT: Gồm 3 phần Header.Payload.Signature mã hóa Base64Url; Payload chỉ mã hóa chứ không bảo mật nội dung nếu không mã hóa JWE.",
            "Các lỗ hổng thường gặp: Tấn công thuật toán `alg: none`, nhầm lẫn thuật toán RS256 sang HS256, sử dụng Secret Key yếu dễ bị brute-force, không thu hồi token khi đăng xuất.",
            "Giải pháp khắc phục: Cố định danh sách thuật toán cho phép ở Server, dùng khóa bí mật đủ mạnh, thiết lập thời gian sống ngắn (`exp`) kết hợp cơ chế Refresh Token Rotation."
          ],
          note: "Có thể liên hệ thực tế khi kiểm thử API với Burp Suite Repeater / JWT Editor."
        }
      ]
    }
  ]
};
