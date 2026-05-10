import { Link, useParams } from "react-router-dom"



const AuthorBlogs = () => {

  // Get URL Parameter
  const { id } = useParams();

  //Dummy Author Data
  const authors = [

    {
      id: "1",
      name: "Elon Musk",
      email: "elon@gmail.com",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlwXvBEBhYcvQSnryo6KjcY99TMREok9bb7o5Cdx8WSQ&s",

      blogs: [

        {
          id: 101,
          title: "Introducing Whisper",
          date: "August 17th, 2023",
          content:
            "Whisper is an automatic speech recognition system trained on multilingual and multitask supervised data.",
        },

      ],
    },

    {
      id: "2",
      name: "Inzamam Malik",
      email: "inzamam@gmail.com",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",

      blogs: [

        {
          id: 201,
          title:
            "An Action Button Could Be Coming to the iPhone 15",
          date: "August 16th, 2023",
          content:
            "Apple may add an Action button to upcoming iPhones for quick shortcuts.",
        },

        {
          id: 202,
          title:
            "What Is the Event Loop and How Does It Improve App Performance?",
          date: "August 15th, 2023",
          content:
            "The event loop allows JavaScript to handle asynchronous tasks efficiently.",
        },

      ],
    },

  ];


  //Find current author
  const author = authors.find(
    (item) => item.id === id
  );


  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Back Button */}
      <Link
        to="/"
        className="
          inline-block
          mb-8
          text-blue-600
          font-semibold
        "
      >
        ← Back to Home
      </Link>

      {/* Author Info */}
      <div className="bg-white rounded-2xl shadow-md p-6 mb-20">

        <div className="flex items-center gap-5">
          {/* image */}
          <img
            src={author.image}
            alt={author.name}
            className="w-24 h-24 rounded-full object-cover"
          />

          {/*info */}
          <div>

            <h1 className="text-3xl font-bold">
              {author.name}
            </h1>

            <p className="text-gray-500 mt-2">
              {author.email}
            </p>

          </div>

        </div>

      </div>

      {/* Blogs */}
      <div>

        <h2 className="text-3xl font-bold mv-6  mb-5">
            All Blogs
        </h2>

        <div className="space-y-6">
          {author.blogs.map((blog)=>(

              <div
                kay ={blog.id}
                className="
                  bg-white
                  rounded-2xl
                  shadow-md
                  p-5
                "
              >

                {/* Title  */}
                <h2 className="text-2xl font-bold">
                  {blog.title}
                </h2>

                {/* Date  */}
                <p className="text-sm text-gray-500 mt-2">
                  {blog.date}
                </p>

                {/* Content */}
                <p className="mt-4 text-gray-700 leading-7">
                  {blog.content}
                </p>

              </div>

           ))}

        </div>
     
      </div>

    </div>
  )
}

export default AuthorBlogs