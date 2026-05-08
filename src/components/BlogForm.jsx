import Input from "./ui/Input"
import Button from "./ui/Button"

const BlogForm = () => {

  const handleSubmit = (e) => {
    e.preventDefault()

    alert("Blog Added (Supabase tomorrow)")
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">

      <h2 className="text-2xl font-bold mb-6">
        Create New Blog
      </h2>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* Title */}
        <Input
          label="Blog Title"
          placeholder="Enter blog title"
          required
          minLength={5}
          maxLength={50}
        />

        {/* Body */}
        <div className="flex flex-col gap-2">

          <label className="text-sm font-medium text-gray-700">
            Blog Content
          </label>

          <textarea
            placeholder="Write your blog here..."
            required
            minLength={100}
            maxLength={3000}
            rows={6}
            className="
              w-full
              border
              border-gray-300
              rounded-lg
              px-4
              py-3
              outline-none
              resize-none
              focus:border-blue-500
              focus:ring-2
              focus:ring-blue-200
              transition
            "
          />

        </div>

        <Button type="submit">
          Publish Blog
        </Button>

      </form>

    </div>
  )
}

export default BlogForm