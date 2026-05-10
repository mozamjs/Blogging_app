import { useState } from "react";

const Dashboard = () => {

  // Form states
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");

  // Blogs state
  const [blogs, setBlogs] = useState([]);

  // Edit state
  const [editId, setEditId] = useState(null);

  // Handle Image
  const handleImage = (e) => {

    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }

  };

  // Add / Update Blog
  const handleSubmit = (e) => {

    e.preventDefault();

    // Edit Blog
    if (editId !== null) {

      const updatedBlogs = blogs.map((blog) =>

        blog.id === editId
          ? {
            ...blog,
            title,
            content,
            image,
          }
          : blog

      );

      setBlogs(updatedBlogs);

      setEditId(null);

    } else {

      // New Blog
      const newBlog = {
        id: Date.now(),
        title,
        content,
        image,
        date: new Date().toLocaleDateString(),
      };

      setBlogs([newBlog, ...blogs]);

    }

    // Clear Form
    setTitle("");
    setContent("");
    setImage("");

  };

  // Delete Blog
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete?"
    );

    if (confirmDelete) {

      const filteredBlogs = blogs.filter(
        (blog) => blog.id !== id
      );

      setBlogs(filteredBlogs);

    }

  };

  // Edit Blog
  const handleEdit = (blog) => {

    setTitle(blog.title);
    setContent(blog.content);
    setImage(blog.image);

    setEditId(blog.id);

  };

  return (

    <div className="max-w-5xl mx-auto p-4 py-10">

      {/* Heading */}
      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Create and manage your blogs
        </p>

      </div>

      {/* Form */}
      <div className="bg-white shadow-lg rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-6">

          {editId !== null
            ? "Update Blog"
            : "Create Blog"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* Title */}
          <div>

            <label className="block mb-2 font-medium">
              Blog Title
            </label>

            <input
              type="text"
              placeholder="Enter blog title"
              className="
                w-full
                border
                rounded-lg
                px-4
                py-3
                outline-none
                focus:border-blue-500
              "
              required
              minLength={5}
              maxLength={50}
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

          </div>

          {/* Content */}
          <div>

            <label className="block mb-2 font-medium">
              Blog Content
            </label>

            <textarea
              placeholder="Write blog content..."
              rows={6}
              className="
                w-full
                border
                rounded-lg
                px-4
                py-3
                outline-non
                resize-none
                focus:border-blue-500
              "
              required
              minLength={20}
              maxLength={3000}
              value={content}
              onChange={(e) =>
                setContent(e.target.value)
              }
            />

          </div>

          {/* Image */}
          <div>

            <label className="block mb-2 font-medium">
              Upload Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleImage}
              className="cursor-pointer"
            />

          </div>

          {/* Preview Image */}
          {image && (

            <img
              src={image}
              alt="preview"
              className="
                w-24
                h-24
                object-cover
                rounded-xl
              "
            />

          )}

          {/* Button */}
          <button
            type="submit"
            className="
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-6
              py-3
              rounded-xl
              transition
              cursor-pointer
            "
          >

            {editId !== null
              ? "Update Blog"
              : "Publish Blog"}

          </button>

        </form>

      </div>

      {/* Blog List */}
      <div className="mt-10 space-y-6">

        <h2 className="text-3xl font-bold">
          My Blogs
        </h2>

        {blogs.length === 0 ? (

          <p className="text-gray-500">
            No blogs yet
          </p>

        ) : (

          blogs.map((blog) => (

            <div
              key={blog.id}
              className="
                    bg-white
                    p-5
                    rounded-2xl
                    shadow-md
                  "
            >

              {/* Top Row */}
              <div className="flex gap-4 items-start">

                {/* Image */}
                {blog.image && (

                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="
                              w-16
                              h-16
                              object-cover
                              rounded-md
                              flex-shrink-0
                            "
                  />

                )}

                {/* Title + Date */}
                <div>

                  <h2 className="text-lg font-bold">
                    {blog.title}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {blog.date}
                  </p>

                </div>

              </div>

              {/* Content */}
              <p className="mt-4 text-sm text-gray-700 leading-6">
                {blog.content}
              </p>

              {/* Buttons */}
              <div className="flex gap-5 mt-5">

                <button
                  onClick={() => handleEdit(blog)}
                  className="
                        bg-blue-600
                        hover:bg-blue-700
                        text-white
                        px-6
                        py-3
                        rounded-xl
                        transition
                        cursor-pointer
                      "
                >
                  Edit
                </button>

                <button
                  onClick={() =>
                    handleDelete(blog.id)
                  }
                  className="
                        bg-red-500
                        hover:bg-red-600
                        text-white
                        px-4
                        py-2
                        rounded-lg
                        cursor-pointer
                      "
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );
};

export default Dashboard;