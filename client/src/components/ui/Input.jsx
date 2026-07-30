function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
}) {
  return (
    <div className="mb-6">
      <label
        htmlFor={name}
        className="block mb-2 text-sm md:text-base font-semibold text-green-900"
      >
        {label}
        {required && <span className="text-red-600 ml-1">*</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className="
          w-full
          rounded-xl
          border
          border-gray-300
          bg-white
          px-4
          py-4
          text-gray-800
          outline-none
          transition-all
          duration-300
          focus:border-green-700
          focus:ring-4
          focus:ring-green-100
          disabled:bg-gray-100
        "
      />
    </div>
  );
}

export default Input;