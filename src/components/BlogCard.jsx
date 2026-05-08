const BlogCard = ({
  title,
  content,
  date,
}) => {

  const handleDelete = () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    )

    if (confirmDelete) {
      alert("Delete functionality tomorrow")
    }
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      {/* Top */}
      <div className="flex justify-between items-start gap-4">

        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {title}
          </h2>

          <p className="text-sm text-gray-500 mt-1">
            {date}
          </p>
        </div>

      </div>

      {/* Content */}
      <p className="text-gray-700 mt-4 leading-7">
        {content}
      </p>

      {/* Buttons */}
      <div className="flex gap-3 mt-6">

        <button
          className="
            bg-yellow-500
            hover:bg-yellow-600
            text-white
            px-4
            py-2
            rounded-lg
            transition
            cursor-pointer
          "
        >
          Edit
        </button>

        <button
          onClick={handleDelete}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded-lg
            transition
            cursor-pointer
          "
        >
          Delete
        </button>

      </div>

    </div>
  )
}

export default BlogCard