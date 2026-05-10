import { Link } from "react-router-dom"
import AuthLayout from "../components/ui/AuthLayout"
import Input from "../components/ui/Input"
import Button from "../components/ui/Button"


import { supabase } from "../config/supabase"

const Login = () => {

  const handleLogin = (e) => {
    e.preventDefault()

    alert("Login logic tomorrow with Supabase")
  }


    console.log(supabase);

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to continue"
    >

      <form onSubmit={handleLogin} className="space-y-5">

        <Input
          label="Email"
          type="email"
          placeholder="Enter your email"
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          required
          minLength={8}
        />

        <Button type="submit">
          Login
        </Button>

      </form>

      <p className="text-center mt-6 text-gray-600">
        Don’t have an account?{" "}
        
        <Link
          to="/signup"
          className="text-blue-600 font-semibold"
        >
          Signup
        </Link>
      </p>

    </AuthLayout>
  )
}

export default Login