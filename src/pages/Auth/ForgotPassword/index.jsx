import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from 'antd'
import { authMessage } from '../../../config/message'

const ForgotPassword = () => {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Email, 2: OTP, 3: New Password
  const [email, setEmail] = useState('')
  const [generatedOtp, setGeneratedOtp] = useState('')
  const [enteredOtp, setEnteredOtp] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

  // Step 1: Verify Email & Generate OTP
  const handleEmailSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem('auth_users') || '[]')
      const userExists = storedUsers.find((u) => u.email.toLowerCase() === email.toLowerCase())

      if (!userExists) {
        setLoading(false)
        authMessage.error('Email Not Found', 'No account is registered with this email address.')
      } else {
        // Generate random 6 digit OTP
        const otpCode = Math.floor(100000 + Math.random() * 900000).toString()
        setGeneratedOtp(otpCode)
        setLoading(false)
        authMessage.success(
          'OTP Sent Successfully',
          `Your 6-digit OTP verification code is ${otpCode}. (Simulated email)`
        )
        setStep(2)
      }
    }, 800)
  }

  // Step 2: Validate OTP
  const handleOtpSubmit = (e) => {
    e.preventDefault()
    setLoading(true)

    setTimeout(() => {
      if (enteredOtp.trim() === generatedOtp) {
        setLoading(false)
        authMessage.success('OTP Verified', 'Please set your new password.')
        setStep(3)
      } else {
        setLoading(false)
        authMessage.error('Invalid OTP', 'The OTP code you entered is incorrect. Please check and try again.')
      }
    }, 600)
  }

  // Step 3: Set New Password
  const handlePasswordSubmit = (e) => {
    e.preventDefault()

    if (password.length < 6) {
      authMessage.error('Validation Failed', 'Password must be at least 6 characters long.')
      return
    }

    if (password !== confirmPassword) {
      authMessage.error('Validation Failed', 'Passwords do not match. Please verify.')
      return
    }

    setLoading(true)

    setTimeout(() => {
      const storedUsers = JSON.parse(localStorage.getItem('auth_users') || '[]')
      const updatedUsers = storedUsers.map((u) => {
        if (u.email.toLowerCase() === email.toLowerCase()) {
          return { ...u, password: password }
        }
        return u
      })

      localStorage.setItem('auth_users', JSON.stringify(updatedUsers))
      setLoading(false)
      authMessage.success('Password Updated', 'Your password has been reset successfully. Redirecting to Login...')
      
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
      <div className="w-full max-w-[400px] bg-white border border-[#DEE2E7] rounded-lg p-7 shadow-xs">
        
        {step === 1 && (
          <>
            <h2 className="text-[#1C1C1C] text-[21px] font-bold text-left mb-2.5 leading-none">
              Reset Password
            </h2>
            <p className="text-[#8B96A5] text-[14px] text-left mb-6 font-normal leading-normal">
              Enter your email address and we'll send you an OTP code to reset your password.
            </p>

            <form onSubmit={handleEmailSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col text-left gap-1.5">
                <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
                  Email address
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

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 border-none font-semibold text-[15px] h-10.5 rounded-md leading-none shadow-xs mt-1"
              >
                Send OTP
              </Button>
            </form>
          </>
        )}

        {step === 2 && (
          <>
            <h2 className="text-[#1C1C1C] text-[21px] font-bold text-left mb-2.5 leading-none">
              Enter OTP
            </h2>
            <p className="text-[#8B96A5] text-[14px] text-left mb-6 font-normal leading-normal">
              We have sent a verification code to <span className="font-semibold text-[#1C1C1C]">{email}</span>. Please enter it below.
            </p>

            <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col text-left gap-1.5">
                <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
                  Verification Code
                </label>
                <input
                  type="text"
                  maxLength={6}
                  value={enteredOtp}
                  onChange={(e) => setEnteredOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full h-10 px-3 tracking-[6px] text-center font-bold bg-white border border-[#DEE2E7] rounded-md outline-none text-[16px] text-[#1C1C1C] placeholder-slate-400 placeholder:tracking-normal focus:border-[#0D6EFD] transition-all"
                  required
                />
              </div>

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 border-none font-semibold text-[15px] h-10.5 rounded-md leading-none shadow-xs mt-1"
              >
                Verify Code
              </Button>
            </form>
            
            <button
              onClick={() => setStep(1)}
              className="text-[#0D6EFD] hover:underline text-[13.5px] font-semibold bg-transparent border-none mt-4 cursor-pointer focus:outline-none"
            >
              Change Email
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <h2 className="text-[#1C1C1C] text-[21px] font-bold text-left mb-2.5 leading-none">
              New Password
            </h2>
            <p className="text-[#8B96A5] text-[14px] text-left mb-6 font-normal leading-normal">
              Create a new password that is at least 6 characters long.
            </p>

            <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4">
              
              {/* Password field */}
              <div className="flex flex-col text-left gap-1.5">
                <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
                  New Password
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

              {/* Confirm Password field */}
              <div className="flex flex-col text-left gap-1.5">
                <label className="text-[#1C1C1C] text-[14.5px] font-medium leading-none">
                  Confirm Password
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="w-full h-10 px-3 bg-white border border-[#DEE2E7] rounded-md outline-none text-[14px] text-[#1C1C1C] placeholder-[#8B96A5] focus:border-[#0D6EFD] transition-all"
                  required
                />
              </div>

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                className="w-full bg-[#0D6EFD] hover:bg-[#0D6EFD]/95 border-none font-semibold text-[15px] h-10.5 rounded-md leading-none shadow-xs mt-1"
              >
                Reset Password
              </Button>
            </form>
          </>
        )}

        {/* Divider line */}
        <div className="w-full border-t border-[#DEE2E7] my-6"></div>

        {/* Navigation bottom link */}
        <p className="text-[#505050] text-[14px] font-normal leading-none">
          Back to{' '}
          <Link
            to="/auth/login"
            className="text-[#0D6EFD] hover:underline font-semibold no-underline"
          >
            Login
          </Link>
        </p>
      </div>

    </div>
  )
}

export default ForgotPassword