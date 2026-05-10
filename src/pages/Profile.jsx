import { useState } from "react"

const Profile = () => {

  const [firstName, setFirstName] = useState("Elon");
  const [lastName, setLastName] = useState("Musk");
  const [email] = useState("elon@gmail.com");
  const [password, setPassword] = useState("");
  const [image, setImage] = useState(
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlwXvBEBhYcvQSnryo6KjcY99TMREok9bb7o5Cdx8WSQ&s"
  );

  //Handle Image
  const handleImage = (e) => {

    const file = e.target.file[0];

    if(file){
      setImage(URL.createObjectURL(file))
    }
  }
  // Handle submit 
  const handleSubmit = (e) => {
    e.preventDefault();

    alert("profile Updated");
  }

  return (

    <div className="max-w-3xl mx-auto px-4 py-10">

      {/* Heading */}
      <div className="mb-10">

        <h1 className="text-4xl font-bold">
          Profile
        </h1>

        <p className="text-gray-500 mt-2">
          Update your profile information
        </p>

      </div>

      {/* Card */}
      <div
        className="
          bg-white
          shadow-lg
          rounded-2xl
          p-6
        "
      >

        {/* Profile Image */}
        <div className="flex flex-col items-center">

          <img
            src={image}
            alt="profile"
            className="
              w-28
              h-28
              rounded-full
              object-cover
            "
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImage}
            className="
              mt-5
              ml-23
              cursor-pointer
            "
          />

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-10 space-y-5"
        >

          {/* First Name */}
          <div>

            <label className="block mb-2 font-medium">
              First Name
            </label>

            <input
              type="text"
              value={firstName}
              onChange={(e) =>
                setFirstName(e.target.value)
              }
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
              minLength={3}
              maxLength={20}
            />

          </div>

          {/* Last Name */}
          <div>

            <label className="block mb-2 font-medium">
              Last Name
            </label>

            <input
              type="text"
              value={lastName}
              onChange={(e) =>
                setLastName(e.target.value)
              }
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
              minLength={1}
              maxLength={20}
            />

          </div>

          {/* Email */}
          <div>

            <label className="block mb-2 font-medium">
              Email
            </label>

            <input
              type="email"
              value={email}
              readOnly
              className="
                w-full
                border
                rounded-lg
                px-4
                py-3
                bg-gray-100
                text-gray-500
                cursor-not-allowed
              "
            />

          </div>

          {/* Password */}
          <div>

            <label className="block mb-2 font-medium">
              New Password
            </label>

            <input
              type="password"
              placeholder="Enter new password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="
                w-full
                border
                rounded-lg
                px-4
                py-3
                outline-none
                focus:border-blue-500
              "
              minLength={8}
            />

          </div>

          {/* Button */}
          <button
            type="submit"
            className="
              w-full
              bg-blue-600
              hover:bg-blue-700
              text-white
              py-3
              rounded-xl
              transition
              cursor-pointer
            "
          >
            Save Changes
          </button>

        </form>

      </div>

    </div>

  );
};


export default Profile