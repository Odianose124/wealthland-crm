function Button({
  children,
  type = "button",
  variant = "primary",
  onClick,
  disabled = false,
  className = "",
}) {
  const variants = {
    primary:
      "bg-green-700 hover:bg-green-800 text-white shadow-lg hover:shadow-xl",

    secondary:
      "bg-white border border-green-700 text-green-700 hover:bg-green-50",

    outline:
      "border-2 border-green-700 text-green-700 hover:bg-green-700 hover:text-white",

    gold:
      "bg-yellow-500 hover:bg-yellow-600 text-white shadow-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full
        py-4
        rounded-xl
        font-semibold
        text-base
        transition-all
        duration-300
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${variants[variant]}
        ${className}
      `}
    >
      {children}
    </button>
  );
}

export default Button;