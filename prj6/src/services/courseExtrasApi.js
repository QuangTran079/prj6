const API_BASE_URL = "https://course365-api.onschoolbootcamp.edu.vn";

const faqsMock = [
  {
    id: 1,
    question: "Tôi có cần kiến thức trước khi tham gia khóa học không?",
    answer:
      "Các khóa học trình độ Beginner phù hợp với người mới bắt đầu. Với khóa học Intermediate hoặc Advanced, bạn nên đọc phần mô tả để biết kiến thức cần chuẩn bị.",
  },
  {
    id: 2,
    question: "Tôi có thể học trên điện thoại không?",
    answer:
      "Có. Bạn có thể truy cập nền tảng bằng trình duyệt trên điện thoại, máy tính bảng hoặc máy tính có kết nối Internet.",
  },
  {
    id: 3,
    question: "Làm thế nào để bắt đầu một bài học?",
    answer:
      "Đăng nhập vào tài khoản, mở trang chi tiết khóa học, chọn tab Curriculum và bấm vào bài học bạn muốn xem.",
  },
  {
    id: 4,
    question: "Tôi có thể xem lại các bài học không?",
    answer:
      "Có. Bạn có thể quay lại danh sách bài học và chọn nội dung muốn ôn tập bất cứ lúc nào trong quá trình học.",
  },
  {
    id: 5,
    question: "Tôi nên làm gì khi không hiểu nội dung bài học?",
    answer:
      "Bạn có thể xem lại bài học, ghi chú phần chưa hiểu và gửi câu hỏi qua form bình luận bên dưới khóa học để trao đổi.",
  },
];

// Giữ nguyên cách gọi getFAQs(signal) trong CourseFAQs.
export async function getFAQs(signal) {
  if (signal?.aborted) {
    throw new DOMException("Đã hủy tải FAQs.", "AbortError");
  }

  return faqsMock.map((faq) => ({ ...faq }));
}

// Giữ API gửi bình luận như bài trước.
export async function postComment(payload) {
  const response = await fetch(`${API_BASE_URL}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(
      `Không thể gửi bình luận. Mã lỗi: ${response.status}`
    );
  }
}