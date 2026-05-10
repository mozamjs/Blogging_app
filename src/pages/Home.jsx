import { useState } from "react"
import { Link } from "react-router-dom";

const Home = () => {

  //Greeting Logic

  const currentHour = new Date().getHours();

  let greeting = "";

  if (currentHour < 12) {
    greeting = "Good Morning";
  } else if (currentHour < 17) {
    greeting = "Good Afternoon";
  } else if (currentHour < 21) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }


  //Dumy Blogs

  const [blogs] = useState([

    {
      id: 1,
      title: "Introducing Whisper",
      author: "Elon Musk",
      date: "August 17th, 2023",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlwXvBEBhYcvQSnryo6KjcY99TMREok9bb7o5Cdx8WSQ&s",
      content:
        "Whisper is an automatic speech recognition system trained on multilingual and multitask supervised data collected from the web. It enables transcription in multiple languages and translation into English.",
    },

    {
      id: 2,
      title:
        "An Action Button Could Be Coming to the iPhone 15",
      author: "Inzamam Malik",
      date: "August 16th, 2023",
      image:
        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
      content:
        "Apple could be putting an Action button on your next iPhone. The button may allow users to run functions quickly without navigating apps.",
    },

    {
      id: 3,
      title:
        "What Is the Event Loop and How Does It Improve App Performance?",
      author: "Inzamam Malik",
      date: "August 15th, 2023",
      image:
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      content:
        "JavaScript is a single-threaded language, but the event loop allows asynchronous behavior. This improves app performance and user experience.",
    },

  ]);


  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Greeting */}

      <div className="mb-10">

        <h1 className="text-4xl font-bold text-gray-800">
          {greeting} Readers!
        </h1>

        <p className="text-gray-500 mt-2">
          Explore all blogs form out community
        </p>

      </div>

      {/* All Blogs */}

      <div>

        <h2 className="text-3xl font-bold mb-6">
          All Blogs
        </h2>

        <div className="space-y-6">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="
                  bg-white
                  rounded-2xl
                  shadow-md
                  p-5
                "
            >
              {/* Top */}
              <div className="flex gap-5 items-start">

                {/* image */}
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

                {/* Title + Author */}

                <div>

                  <h1 className="text-xl font-bold">
                    {blog.title}
                  </h1>

                  <p className="text-sm text-gray-500 mt-1">
                    {blog.author} - {blog.date}
                  </p>

                </div>

              </div>

              {/* content */}

              <p className="mt-4 text-gray-700 leading-7">
                {blog.content}
              </p>

              <Link
                to={`/author/${blog.id}`}
                className="
                          inline-block  
                          mt-5
                          text-blue-600
                          hover:text-blue-800
                          font-semibold
                        "
              >
                see all from this user
              </Link>

            </div>
          ))}


        </div>

      </div>




    </div>

  )
}

export default Home
