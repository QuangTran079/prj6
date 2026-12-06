const API_BASE_URL = "https://course365-api.onschoolbootcamp.edu.vn";

export async function getFAQs(signal) {
  const response = await fetch(`${API_BASE_URL}/faqs`, { signal });

  if (!response.ok) {
    throw new Error(`Không thể tải FAQs. Mã lỗi: ${response.status}`);
  }

  const result = await response.json();

  const faqs = [
    result,
    result?.data,
    result?.faqs,
    result?.data?.faqs,
    result?.content,
  ].find(Array.isArray);

  if (!faqs) {
    throw new Error("API không trả về danh sách FAQ hợp lệ.");
  }

  const ids = new Set();

  for (const faq of faqs) {
    if (
      !faq ||
      faq.id == null ||
      typeof faq.question !== "string" ||
      typeof faq.answer !== "string"
    ) {
      throw new Error("FAQ cần có các trường id, question và answer.");
    }

    const id = String(faq.id);

    if (ids.has(id)) {
      throw new Error("Danh sách FAQ có ID bị trùng.");
    }

    ids.add(id);
  }

  return faqs;
}

export async function postComment(payload) {
  const response = await fetch(`${API_BASE_URL}/comment`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Không thể gửi bình luận. Mã lỗi: ${response.status}`);
  }

}