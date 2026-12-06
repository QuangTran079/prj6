import { useId, useState } from "react";

import "../../styles/FAQItem.css";

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);
  const id = useId();

  const questionId = `${id}-question`;
  const answerId = `${id}-answer`;

  return (
    <div className={`faq-item ${isOpen ? "faq-item--open" : ""}`}>
      <h3 className="faq-item__heading">
        <button
          id={questionId}
          type="button"
          className="faq-item__button"
          aria-expanded={isOpen}
          aria-controls={answerId}
          onClick={() => setIsOpen((previous) => !previous)}
        >
          <span>{question}</span>

          <svg
            className="faq-item__arrow"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>

      <div
        id={answerId}
        className="faq-item__answer"
        aria-labelledby={questionId}
        hidden={!isOpen}
      >
        <p>{answer}</p>
      </div>
    </div>
  );
}

export default FAQItem;