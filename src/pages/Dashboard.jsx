import BlogForm from "../components/BlogForm"
import BlogCard from "../components/BlogCard"

const Dashboard = () => {

  // Dummy blog data
  const blogs = [
    {
      id: 1,
      title: "Learning React JS",
      content:
        "React is a powerful JavaScript library for building user interfaces. It allows developers to create reusable UI components and manage application state efficiently.",
      date: "May 9, 2026",
    },

    {
      id: 2,
      title: "Tailwind CSS is Awesome",
      content:
        "Tailwind CSS makes styling modern applications much easier. Instead of writing custom CSS repeatedly, utility classes help build responsive designs rapidly.",
      date: "May 8, 2026",
    },
  ]

  return (
    <div className="max-w-6xl mx-auto py-10 px-4">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-4xl font-bold text-gray-800">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Manage your blogs here
          </p>
        </div>

        <button
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-5
            py-3
            rounded-xl
            transition
            cursor-pointer
          "
        >
          Logout
        </button>

      </div>

      {/* Blog Form */}
      <BlogForm />

      {/* Blog List */}
      <div className="mt-10">

        <h2 className="text-3xl font-bold mb-6">
          Your Blogs
        </h2>

        <div className="grid gap-6">

          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              title={blog.title}
              content={blog.content}
              date={blog.date}
            />
          ))}

        </div>

      </div>

    </div>
  )
}

export default Dashboard