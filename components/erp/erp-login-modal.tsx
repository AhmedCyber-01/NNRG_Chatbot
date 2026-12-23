"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"

interface ERPLoginModalProps {
  isOpen: boolean
  onClose: () => void
}

export default function ERPLoginModal({ isOpen, onClose }: ERPLoginModalProps) {
  const [rollNumber, setRollNumber] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // This is a demo login, not real security. It only opens made-up records.
    const id = rollNumber.trim().toUpperCase()
    if (!id) {
      setError("Please enter your roll number")
      return
    }

    if (!password) {
      setError("Please enter your password")
      return
    }

    if (password.trim().toUpperCase() !== id) {
      setError("Invalid credentials. For the demo, the password is the same as the roll number")
      return
    }

    // Successful login - redirect to student dashboard
    setError("")
    setPassword("")
    router.push(`/erp/dashboard?id=${encodeURIComponent(id)}`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal" style={{ display: "flex" }}>
      <div className="modal-content">
        <div className="modal-header">
          <h2>NNRG ERP Login</h2>
          <button className="close-modal" aria-label="Close login" onClick={onClose}>
            &times;
          </button>
        </div>
        <div className="modal-body">
          {error && <div style={{ color: "#e74c3c", marginBottom: "15px", textAlign: "center" }}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="roll-number">Roll Number</label>
              <input
                type="text"
                id="roll-number"
                placeholder="Enter your roll number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              Login
            </button>
          </form>
          <div className="login-help">
            <p>Demo login: use DEMO001 to DEMO005 as both the roll number and the password.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
