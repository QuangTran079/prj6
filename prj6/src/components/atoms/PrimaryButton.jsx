import { Link } from "react-router-dom";
import "../../styles/PrimaryButton.css";

function PrimaryButton({
  children,
  to,
  variant = "solid",
  className = "",
  type = "button",
  ...props
}) {
  const buttonClass =
    `primary-button primary-button--${variant} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={buttonClass} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={buttonClass} {...props}>
      {children}
    </button>
  );
}

export default PrimaryButton;