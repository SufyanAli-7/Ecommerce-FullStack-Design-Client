import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Checkbox } from 'antd'
import { authMessage } from '../../../config/message'

const Login = () => {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    // Simulate short network delay
    setTimeout(() => {
      // Validate credentials using local storage
      const storedUsers = JSON.parse(localStorage.getItem('auth_users') || '[]')
      const matchedUser = storedUsers.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      )

      if (matchedUser) {
        // Save current user state
        localStorage.setItem(
          'auth_current_user',
          JSON.stringify({ name: matchedUser.name, email: matchedUser.email })
        )
        authMessage.success('Login Successful', 'Welcome back to our shop!')
        setTimeout(() => {
          setLoading(false)
          navigate('/')
        }, 1500)
      } else {
        setLoading(false)
        authMessage.error('Login Failed', 'Invalid email or password. Please try again.')
      }
    }, 800)
  }

  return (
    <div className="w-full min-h-screen bg-[#F7FAFC] flex flex-col justify-center items-center px-4 py-12 select-none font-sans">
      
      {/* Brand logo container */}
      <div className="flex items-center gap-2.5 justify-center mb-6 select-none cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-10 h-10 bg-[#0D6EFD] rounded-lg flex items-center justify-center shadow-xs">
          <svg className="w-5.5 h-5.5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-[#8CB7F5] hover:text-[#0D6EFD] transition-colors">
          Brand
        </span>
      </div>

      {/* Main card */}
      <div className="w-full max-w-[400px] bg-white border border-[#DEE2E7] rounded-lg p-7 shadow-xs">
        <h2 className="text-[#1C1C1C] text-[22px] font-bold text-left mb-6 leading-none">
          Sign in
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Email input field */}
          <div className="flex flex-col text-left gap-1.5">
            <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or username"
              className="w-full h-10 px-3 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
              required
            />
          </div>

          {/* Password input field */}
          <div className="flex flex-col text-left gap-1.5">
            <div className="flex justify-between items-center">
              <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
                Password
              </label>
              <Link
                to="/auth/forgot-password"
                className="text-[#0D6EFD] hover:underline text-[13.5px] font-medium no-underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full h-10 pl-3 pr-12 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 text-[#8B96A5] hover:text-[#1C1C1C] text-[13.5px] font-semibold bg-transparent border-none cursor-pointer select-none focus:outline-none"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Remember me check row */}
          <div className="flex items-center text-left my-1 select-none">
            <Checkbox
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="font-sans text-[14px] text-[#1C1C1C]"
            >
              Remember me
            </Checkbox>
          </div>

          {/* Action Login button */}
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 border-none font-semibold text-[15px] h-10.5 rounded-md leading-none shadow-xs mt-1"
          >
            Log in
          </Button>

        </form>

        {/* Divider line */}
        <div className="w-full border-t border-[#DEE2E7] my-6"></div>

        {/* Navigation bottom line */}
        <p className="text-[#505050] text-[14px] font-normal leading-none">
          Don't have an account?{' '}
          <Link
            to="/auth/register"
            className="text-[#0D6EFD] hover:underline font-semibold no-underline"
          >
            Register
          </Link>
        </p>
      </div>

    </div>
  )
}

export default Login