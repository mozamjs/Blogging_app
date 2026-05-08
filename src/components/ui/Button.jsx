const Button = ({
  children,
  type = "button",
}) => {
  return (
    <button
      type={type}
      className="
        w-full
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-semibold
        py-3
        rounded-lg
        transition
        cursor-pointer
      "
    >
      {children}
    </button>
  )
}

export default Button