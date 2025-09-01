import React, { useState } from 'react'
import { Mail, Phone, MapPin, Send, Clock, Globe } from 'lucide-react'
import axios from '../config/axios'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus(null)

    try {
      await axios.post('/api/contact', formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error('Error sending message:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)', 
        color: 'white', 
        padding: '4rem 0' 
      }}>
        <div className="container">
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem', textAlign: 'center' }}>
            Contact Us
          </h1>
          <p style={{ fontSize: '1.3rem', textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            Get in touch with our team for questions, partnerships, or support
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 0' }}>
        <div className="grid grid-2" style={{ gap: '4rem' }}>
          {/* Contact Information */}
          <div>
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#2d5a27' }}>
              Get In Touch
            </h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.1rem', lineHeight: '1.6' }}>
              We'd love to hear from you. Whether you have questions about our wildlife 
              tracking system, want to collaborate, or need technical support, our team 
              is here to help.
            </p>

            <div style={{ marginBottom: '3rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  background: '#10b981', 
                  padding: '0.75rem', 
                  borderRadius: '50%', 
                  marginRight: '1rem' 
                }}>
                  <Mail size={20} color="white" />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Email</h4>
                  <p style={{ color: '#6b7280' }}>contact@wildlifetracker.com</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  background: '#10b981', 
                  padding: '0.75rem', 
                  borderRadius: '50%', 
                  marginRight: '1rem' 
                }}>
                  <Phone size={20} color="white" />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Phone</h4>
                  <p style={{ color: '#6b7280' }}>7708552461</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  background: '#10b981', 
                  padding: '0.75rem', 
                  borderRadius: '50%', 
                  marginRight: '1rem' 
                }}>
                  <MapPin size={20} color="white" />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Address</h4>
                  <p style={{ color: '#6b7280' }}>
                    123 Conservation Drive<br />
                    Wildlife Park, CA 90210
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{ 
                  background: '#10b981', 
                  padding: '0.75rem', 
                  borderRadius: '50%', 
                  marginRight: '1rem' 
                }}>
                  <Clock size={20} color="white" />
                </div>
                <div>
                  <h4 style={{ marginBottom: '0.25rem' }}>Office Hours</h4>
                  <p style={{ color: '#6b7280' }}>
                    Monday - Friday: 9:00 AM - 6:00 PM<br />
                    Saturday: 10:00 AM - 4:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Emergency Contact */}
            <div style={{ 
              background: '#fef3c7', 
              padding: '1.5rem', 
              borderRadius: '0.75rem',
              border: '1px solid #f59e0b'
            }}>
              <h4 style={{ color: '#92400e', marginBottom: '0.5rem' }}>
                Emergency Wildlife Situations
              </h4>
              <p style={{ color: '#92400e', marginBottom: '0.5rem' }}>
                For urgent wildlife emergencies, call our 24/7 hotline:
              </p>
              <p style={{ color: '#92400e', fontWeight: 'bold', fontSize: '1.1rem' }}>
                7708552461
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="card">
            <h3 style={{ marginBottom: '1.5rem', color: '#2d5a27' }}>Send us a Message</h3>
            
            {submitStatus === 'success' && (
              <div style={{ 
                background: '#dcfce7', 
                color: '#166534', 
                padding: '1rem', 
                borderRadius: '0.5rem',
                marginBottom: '1rem'
              }}>
                Thank you! Your message has been sent successfully.
              </div>
            )}

            {submitStatus === 'error' && (
              <div style={{ 
                background: '#fee2e2', 
                color: '#991b1b', 
                padding: '1rem', 
                borderRadius: '0.5rem',
                marginBottom: '1rem'
              }}>
                Sorry, there was an error sending your message. Please try again.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  className="form-input"
                  rows="5"
                  required
                  style={{ resize: 'vertical' }}
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ 
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}
              >
                {isSubmitting ? (
                  <>
                    <div className="spinner" style={{ width: '16px', height: '16px', margin: 0 }}></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* FAQ Section */}
        <div style={{ marginTop: '4rem' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2d5a27' }}>
            Frequently Asked Questions
          </h2>
          <div className="grid grid-2">
            <div className="card">
              <h4 style={{ marginBottom: '1rem', color: '#2d5a27' }}>
                How does the tracking system work?
              </h4>
              <p>
                Our system uses GPS collars and sensors to monitor animal movements, 
                health indicators, and environmental conditions in real-time.
              </p>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '1rem', color: '#2d5a27' }}>
                Is the tracking harmful to animals?
              </h4>
              <p>
                No, our tracking devices are designed to be lightweight, comfortable, 
                and non-invasive. They're approved by wildlife conservation authorities.
              </p>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '1rem', color: '#2d5a27' }}>
                Can I access the tracking data?
              </h4>
              <p>
                Research institutions and conservation organizations can request access 
                to anonymized data for scientific purposes.
              </p>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '1rem', color: '#2d5a27' }}>
                How can I support your mission?
              </h4>
              <p>
                You can support us through donations, volunteering, or partnering 
                with us on conservation projects.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact