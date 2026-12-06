import { useEffect, useState } from "react";

import FAQItem from "../molecules/FAQItem";
import PrimaryButton from "../atoms/PrimaryButton";
import { getFAQs } from "../../services/courseExtrasApi";

import "../../styles/CourseFAQs.css";

function CourseFAQs() {
  const [faqs, setFaqs] = useState([]);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadFAQs() {
      setStatus("loading");
      setError("");

      try {
        const data = await getFAQs(controller.signal);

        if (!active) return;

        setFaqs(data);
        setStatus("succeeded");
      } catch (error) {
        if (!active || controller.signal.aborted) return;

        setError(error.message || "Không thể tải FAQs.");
        setStatus("failed");
      }
    }

    loadFAQs();

    return () => {
      active = false;
      controller.abort();
    };
  }, [retryCount]);

  return (
    <div className="course-faqs" aria-busy={status === "loading"}>
      {status === "loading" && (
        <p className="course-faqs__message" role="status">
          Đang tải câu hỏi thường gặp...
        </p>
      )}

      {status === "failed" && (
        <div className="course-faqs__error">
          <p role="alert">{error}</p>

          <PrimaryButton
            onClick={() => setRetryCount((count) => count + 1)}
          >
            Thử lại
          </PrimaryButton>
        </div>
      )}

      {status === "succeeded" && faqs.length === 0 && (
        <p className="course-faqs__message">
          Chưa có câu hỏi thường gặp.
        </p>
      )}

      {status === "succeeded" &&
        faqs.map((faq) => (
          <FAQItem
            key={faq.id}
            question={faq.question}
            answer={faq.answer}
          />
        ))}
    </div>
  );
}

export default CourseFAQs;