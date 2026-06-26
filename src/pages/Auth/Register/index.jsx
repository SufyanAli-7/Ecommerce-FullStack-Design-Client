import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Checkbox } from 'antd'
import { authMessage } from '../../../config/message'

const Register = () => {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()

    // Valdidations
    if (password.length < 6) {
      authMessage.error('Validation Failed', 'Password must be at least 6 characters long.')
      return
    }

    if (password !== confirmPassword) {
      authMessage.error('Validation Failed', 'Passwords do not match. Please verify.')
      return
    }

    if (!termsAccepted) {
      authMessage.warning('Terms & Conditions', 'You must agree with the terms and conditions to proceed.')
      return
    }

    setLoading(true)

    setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem('auth_users') || '[]')
      
      // Check if user already exists
      const userExists = storedUsers.some((u) => u.email.toLowerCase() === email.toLowerCase())
      if (userExists) {
        setLoading(false)
        authMessage.error('Registration Failed', 'This email is already registered. Try logging in.')
        return
      }

      // Add new user
      const newUser = { name, email, password }
      storedUsers.push(newUser)
      localStorage.setItem('auth_users', JSON.stringify(storedUsers))

      setLoading(false)
      authMessage.success('Registration Successful', 'Your account has been created! Redirecting to login...')
      
      setTimeout(() => {
        navigate('/auth/login')
      }, 1500)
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
      <div className="w-full max-w-[420px] bg-white border border-[#DEE2E7] rounded-lg p-7 shadow-xs">
        <h2 className="text-[#1C1C1C] text-[22px] font-bold text-left mb-6 leading-none">
          Register
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          
          {/* Full Name input field */}
          <div className="flex flex-col text-left gap-1.5">
            <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. John Doe"
              className="w-full h-10 px-3 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
              required
            />
          </div>

          {/* Email input field */}
          <div className="flex flex-col text-left gap-1.5">
            <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. john@example.com"
              className="w-full h-10 px-3 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
              required
            />
          </div>

          {/* Password input field */}
          <div className="flex flex-col text-left gap-1.5">
            <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
              Password
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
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

          {/* Confirm Password input field */}
          <div className="flex flex-col text-left gap-1.5">
            <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
              Confirm Password
            </label>
            <input
              type={showPassword ? 'text' : 'password'}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className="w-full h-10 px-3 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
              required
            />
          </div>

          {/* Terms checkbox row */}
          <div className="flex items-center text-left my-1 select-none">
            <Checkbox
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="font-sans text-[14px] text-[#1C1C1C]"
            >
              I agree with{' '}
              <a href="#" onClick={(e) => e.preventDefault()} className="text-[#0D6EFD] hover:underline no-underline font-medium">
                Terms and Conditions
              </a>
            </Checkbox>
          </div>

          {/* Action Register button */}
          <Button
            type="primary"
            htmlType="submit"
            loading={loading}
            className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 border-none font-semibold text-[15px] h-10.5 rounded-md leading-none shadow-xs mt-1"
          >
            Register account
          </Button>

        </form>

        {/* Divider line */}
        <div className="w-full border-t border-[#DEE2E7] my-6"></div>

        {/* Navigation bottom line */}
        <p className="text-[#505050] text-[14px] font-normal leading-none">
          Already have an account?{' '}
          <Link
            to="/auth/login"
            className="text-[#0D6EFD] hover:underline font-semibold no-underline"
          >
            Log in
          </Link>
        </p>
      </div>

    </div>
  )
}

export default Register