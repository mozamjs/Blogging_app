const Input = ({
  type = "text",
  placeholder,
  label,
  ...props
}) => {
  return (
    <div className="flex flex-col gap-2">
      
      <label className="text-sm font-medium text-gray-700">
        {label}
      </label>

      <input
        type={type}
        placeholder={placeholder}
        className="
          w-full
          border
          border-gray-300
          rounded-lg
          px-4
          py-3
          outline-none
          focus:border-blue-500
          focus:ring-2
          focus:ring-blue-200
          transition
        "
        {...props}
      />
    </div>
  )
}

export default Input