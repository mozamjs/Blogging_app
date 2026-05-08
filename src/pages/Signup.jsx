import { Link } from "react-router-dom"
import AuthLayout from "../components/ui/AuthLayout"
import Input from "../components/ui/Input"
import Button from "../components/ui/Button"

const Signup = () => {

  const handleSignup = (e) => {
    e.preventDefault()

    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (password !== confirmPassword) {
      alert("Passwords do not match")
      return
    }

    alert("Signup logic tomorrow with Supabase")
  }

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Signup to start blogging"
    >

      <form onSubmit={handleSignup} className="space-y-5">

        <Input
          label="First Name"
          placeholder="Enter first name"
          required
          minLength={3}
          maxLength={20}
        />

        <Input
          label="Last Name"
          placeholder="Enter last name"
          required
          minLength={1}
          maxLength={20}
        />

        <Input
          label="Email"
          type="email"
          placeholder="Enter email"
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter password"
          required
          minLength={8}
          name="password"
        />

        <Input
          label="Repeat Password"
          type="password"
          placeholder="Repeat password"
          required
          minLength={8}
          name="confirmPassword"
        />

        <Button type="submit">
          Signup
        </Button>

      </form>

      <p className="text-center mt-6 text-gray-600">
        Already have an account?{" "}
        
        <Link
          to="/login"
          className="text-blue-600 font-semibold"
        >
          Login
        </Link>
      </p>

    </AuthLayout>
  )
}

export default Signup