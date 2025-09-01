import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { LogIn, Eye, EyeOff, Shield } from 'lucide-react'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    const result = await login(formData.email, formData.password)
    
    if (result.success) {
      navigate('/admin')
    } else {
      setError(result.error)
    }
    
    setIsLoading(false)
  }

  // Demo credentials info
  const demoCredentials = [
    { email: 'admin@wildlife.com', password: 'admin123', role: 'Admin' }
  ]

  return (
    <div style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
    }}>
      <div className="container">
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'center' }}>
            {/* Login Form */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <div style={{ 
                  background: 'linear-gradient(135deg, #059669, #10b981)',
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <Shield size={24} color="white" />
                </div>
                <h2 style={{ color: '#2d5a27', marginBottom: '0.5rem' }}>Admin Login</h2>
                <p style={{ color: '#6b7280' }}>Access the wildlife tracking dashboard</p>
              </div>

              {error && (
                <div style={{ 
                  background: '#fee2e2', 
                  color: '#991b1b', 
                  padding: '1rem', 
                  borderRadius: '0.5rem',
                  marginBottom: '1rem',
                  textAlign: 'center'
                }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Password</label>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className="form-input"
                      placeholder="Enter your password"
                      required
                      style={{ paddingRight: '3rem' }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        position: 'absolute',
                        right: '1rem',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#6b7280'
                      }}
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={isLoading}
                  style={{ 
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem'
                  }}
                >
                  {isLoading ? (
                    <>
                      <div className="spinner" style={{ width: '16px', height: '16px', margin: 0 }}></div>
                      Signing In...
                    </>
                  ) : (
                    <>
                      <LogIn size={16} />
                      Sign In
                    </>
                  )}
                </button>
              </form>

              <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
                <Link 
                  to="/forgot-password" 
                  style={{ color: '#059669', textDecoration: 'none' }}
                >
                  Forgot your password?
                </Link>
              </div>
            </div>

            {/* Demo Information */}
            <div>
              <h3 style={{ color: '#2d5a27', marginBottom: '1.5rem' }}>
                Demo Access
              </h3>
              <p style={{ marginBottom: '2rem', color: '#6b7280' }}>
                Use these demo credentials to explore the wildlife tracking dashboard:
              </p>

              {demoCredentials.map((cred, index) => (
                <div key={index} className="card" style={{ marginBottom: '1rem', padding: '1.5rem' }}>
                  <h4 style={{ color: '#2d5a27', marginBottom: '1rem' }}>{cred.role} Account</h4>
                  <div style={{ marginBottom: '0.5rem' }}>
                    <strong>Email:</strong> 
                    <code style={{ 
                      background: '#f3f4f6', 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '0.25rem',
                      marginLeft: '0.5rem'
                    }}>
                      {cred.email}
                    </code>
                  </div>
                  <div>
                    <strong>Password:</strong> 
                    <code style={{ 
                      background: '#f3f4f6', 
                      padding: '0.25rem 0.5rem', 
                      borderRadius: '0.25rem',
                      marginLeft: '0.5rem'
                    }}>
                      {cred.password}
                    </code>
                  </div>
                  <button
                    onClick={() => setFormData({ email: cred.email, password: cred.password })}
                    className="btn btn-secondary"
                    style={{ marginTop: '1rem', fontSize: '0.875rem' }}
                  >
                    Use These Credentials
                  </button>
                </div>
              ))}

              <div style={{ 
                background: '#eff6ff', 
                padding: '1.5rem', 
                borderRadius: '0.75rem',
                border: '1px solid #dbeafe',
                marginTop: '2rem'
              }}>
                <h4 style={{ color: '#1e40af', marginBottom: '1rem' }}>Features Available:</h4>
                <ul style={{ color: '#1e40af', paddingLeft: '1.5rem' }}>
                  <li>Real-time animal tracking</li>
                  <li>Health monitoring dashboard</li>
                  <li>Population analytics</li>
                  <li>Alert management</li>
                  <li>Data export capabilities</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login