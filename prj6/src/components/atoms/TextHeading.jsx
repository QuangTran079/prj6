import "../../styles/TextHeading.css";

function TextHeading({
  children,
  as: Heading = "h2",
  className = "",
  ...props
}) {
  return (
    <Heading className={`text-heading ${className}`.trim()} {...props}>
      {children}
    </Heading>
  );
}

export default TextHeading;
