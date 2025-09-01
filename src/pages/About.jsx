import React from 'react'
import { Shield, Eye, Heart, Users, Award, Globe } from 'lucide-react'

const About = () => {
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
            About Wildlife Tracker
          </h1>
          <p style={{ fontSize: '1.3rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            Dedicated to protecting and monitoring wildlife through advanced tracking technology 
            and real-time data analysis.
          </p>
        </div>
      </div>

      <div className="container" style={{ padding: '4rem 0' }}>
        {/* Mission Section */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#2d5a27' }}>
            Our Mission
          </h2>
          <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
            We are committed to wildlife conservation through innovative tracking solutions. 
            Our platform provides real-time monitoring, health assessment, and population 
            management tools to help protect endangered species and maintain ecological balance.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-3" style={{ marginBottom: '4rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <Eye size={48} color="#059669" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Real-time Tracking</h3>
            <p>Monitor animal movements and behaviors with GPS tracking and advanced sensors.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <Heart size={48} color="#059669" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Health Monitoring</h3>
            <p>Track vital signs and health indicators to ensure animal welfare and early intervention.</p>
          </div>

          <div className="card" style={{ textAlign: 'center' }}>
            <Shield size={48} color="#059669" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ marginBottom: '1rem', color: '#2d5a27' }}>Conservation</h3>
            <p>Support conservation efforts with data-driven insights and population management.</p>
          </div>
        </div>

        {/* Statistics */}
        <div style={{ 
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', 
          padding: '3rem', 
          borderRadius: '1rem',
          marginBottom: '4rem'
        }}>
          <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#2d5a27' }}>
            Our Impact
          </h2>
          <div className="grid grid-4">
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#059669' }}>500+</div>
              <p>Animals Tracked</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#059669' }}>15</div>
              <p>Species Monitored</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#059669' }}>24/7</div>
              <p>Monitoring</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', color: '#059669' }}>98%</div>
              <p>Accuracy Rate</p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#2d5a27' }}>
            Our Team
          </h2>
          <div className="grid grid-3">
            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #059669, #10b981)',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Users size={40} color="white" />
              </div>
              <h4 style={{ marginBottom: '0.5rem' }}>Dr. Sarah Johnson</h4>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Wildlife Biologist</p>
              <p>Leading expert in animal behavior and conservation with 15+ years of experience.</p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #059669, #10b981)',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Award size={40} color="white" />
              </div>
              <h4 style={{ marginBottom: '0.5rem' }}>Mark Thompson</h4>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Technology Director</p>
              <p>Specialist in IoT and tracking systems with a passion for wildlife conservation.</p>
            </div>

            <div className="card" style={{ textAlign: 'center' }}>
              <div style={{ 
                width: '100px', 
                height: '100px', 
                borderRadius: '50%', 
                background: 'linear-gradient(135deg, #059669, #10b981)',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Globe size={40} color="white" />
              </div>
              <h4 style={{ marginBottom: '0.5rem' }}>Dr. Emily Chen</h4>
              <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Data Scientist</p>
              <p>Expert in machine learning and data analysis for wildlife population studies.</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div style={{ 
          textAlign: 'center', 
          padding: '3rem', 
          background: 'linear-gradient(135deg, #2d5a27, #4a7c59)',
          color: 'white',
          borderRadius: '1rem'
        }}>
          <h2 style={{ marginBottom: '1rem' }}>Join Our Conservation Efforts</h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>
            Help us protect wildlife for future generations through technology and dedication.
          </p>
          <a href="/contact" className="btn btn-primary" style={{ 
            background: 'white', 
            color: '#2d5a27',
            textDecoration: 'none'
          }}>
            Get Involved
          </a>
        </div>
      </div>
    </div>
  )
}

export default About