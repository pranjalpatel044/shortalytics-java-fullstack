const TextField = ({
  label,
  id,
  type,
  errors,
  register,
  required,
  message,
  className,
  min,
  value,
  placeholder,
}) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {/* Label */}
      <label
        htmlFor={id}
        className="font-medium text-slate-700 text-sm tracking-wide"
      >
        {label}
      </label>

      {/* Input */}
      <input
        type={type}
        id={id}
        placeholder={placeholder}
        defaultValue={value}
        className={`
          px-4 py-2.5 
          rounded-lg border transition-all 
          bg-white/90 text-slate-800 
          placeholder:text-slate-400 
          focus:ring-2 focus:ring-btnColor focus:border-btnColor
          shadow-sm
          ${
            errors[id]?.message
              ? "border-red-500 focus:ring-red-500 focus:border-red-500"
              : "border-slate-300"
          }
          ${className || ""}
        `}
        {...register(id, {
          required: { value: required, message },
          minLength: min
            ? { value: min, message: "Minimum 6 characters required" }
            : undefined,
          pattern:
            type === "email"
              ? {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email format",
                }
              : type === "url"
              ? {
                  value:
                    /^(https?:\/\/)?(([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})(:\d{2,5})?(\/[^\s]*)?$/,
                  message: "Enter a valid URL",
                }
              : undefined,
        })}
      />

      {/* Error Message */}
      {errors[id]?.message && (
        <p className="text-xs font-medium text-red-600 mt-1">
          {errors[id]?.message}
        </p>
      )}
    </div>
  );
};

export default TextField;
