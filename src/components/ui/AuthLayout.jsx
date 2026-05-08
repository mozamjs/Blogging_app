const AuthLayout = ({ children, title, subtitle }) => {
  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4">
      
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-800">
            {title}
          </h1>

          <p className="text-gray-500 mt-2">
            {subtitle}
          </p>
        </div>

        {children}

      </div>
    </div>
  )
}

export default AuthLayout