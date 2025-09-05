import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

import { useEffect } from 'react';
const Registration = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors = {};
    
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    
    if (!formData.pinCode.trim()) {
      newErrors.pinCode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(formData.pinCode)) {
      newErrors.pinCode = 'PIN code must be 6 digits';
    }
    
    if (!formData.bloodGroup) {
      newErrors.bloodGroup = 'Blood group is required';
    }
    
    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = 'Emergency contact is required';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      newErrors.password = 'Password must contain uppercase, lowercase, and number';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };


  const handleCancel = () => {
    navigate('/');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Here you would typically send data to your backend
      console.log('Registration data:', formData);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/login');
      }, 2000);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 flex items-center justify-center">
      {showSuccess && (
        <motion.div 
          initial={{ opacity: 0, y: -50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -50, scale: 0.9 }}
          className="fixed top-8 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-4 bg-white border-2 border-green-300 shadow-2xl px-8 py-5 rounded-2xl backdrop-blur-sm"
          style={{ 
            background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
            boxShadow: '0 20px 25px -5px rgba(34, 197, 94, 0.1), 0 10px 10px -5px rgba(34, 197, 94, 0.04)'
          }}
        >
          <div className="flex items-center justify-center w-12 h-12 bg-green-500 rounded-full">
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
              <path d="M8 12.5l3 3 5-5" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-green-800 font-bold text-lg">Success!</span>
            <span className="text-green-700 font-medium text-sm">Account created successfully</span>
          </div>
        </motion.div>
      )}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="max-w-md w-full"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="text-left mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-1">Sign Up</h1>
          <p className="text-sm text-gray-500 mb-6">Enter your details to make your life better one step at a time.</p>
        </motion.div>
        {/* Form */}
        <motion.div variants={itemVariants} className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`input-field ${errors.fullName ? 'border-red-500' : ''}`}
                  placeholder="Enter your full name"
                />
                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`input-field ${errors.email ? 'border-red-500' : ''}`}
                  placeholder="your.email@example.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Password
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={`input-field ${errors.password ? 'border-red-500' : ''}`}
                  placeholder="Enter your password"
                />
                {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
              </div>
            </div>
            <div className="flex justify-center gap-8 mt-8">
              <button
                type="submit"
                className="w-56 py-3 text-base rounded-full bg-gradient-to-r from-blue-500 to-indigo-400 text-white font-semibold shadow-md hover:scale-105 transition-transform duration-200"
              >
                Submit
              </button>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="w-56 py-3 text-base rounded-full border border-gray-400 text-gray-700 font-semibold shadow-md hover:bg-gray-100 hover:scale-105 transition-transform duration-200"
              >
                Cancel
              </button>
            </div>

            {/* Footer: Already have an account? Login */}
            <div className="text-center mt-8">
              <span className="text-gray-600">Already have an account? </span>
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="text-blue-600 hover:text-blue-700 font-medium"
                style={{ textDecoration: 'underline', marginLeft: 2 }}
              >
                Log in
              </button>
              <div className="divider mt-8 mb-4">
                <div className="divider-line"></div>
                <div className="divider-text">Or sign up with</div>
                <div className="divider-line"></div>
              </div>
              <div className="flex justify-center gap-4 mt-2">
                <button type="button" className="social-btn" aria-label="Sign up with Google">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><g><path d="M21.805 11.227c0-.818-.066-1.414-.21-2.03H11.22v3.687h6.09c-.124 1.02-.793 2.55-2.28 3.58l-.02.137 3.312 2.575.23.022c2.12-1.96 3.353-4.85 3.353-8z" fill="#4285F4"/><path d="M11.22 21.917c3.04 0 5.59-.99 7.453-2.7l-3.553-2.765c-.956.672-2.25 1.14-3.9 1.14-2.97 0-5.486-1.96-6.39-4.67l-.135.012-3.479 2.7-.045.13c1.85 3.66 5.68 6.15 10.05 6.15z" fill="#34A853"/><path d="M4.83 12.623A6.6 6.6 0 014.49 11c0-.566.098-1.116.17-1.623l-.003-.136-3.522-2.74-.115.053A10.89 10.89 0 00.22 11c0 1.74.42 3.39 1.17 4.846l3.44-2.67z" fill="#FBBC05"/><path d="M11.22 4.44c2.11 0 3.53.91 4.34 1.67l3.17-3.09C17.8 1.35 14.97 0 11.22 0 6.85 0 3.02 2.49 1.17 6.154l3.47 2.7c.49-1.48 2.03-4.414 6.58-4.414z" fill="#EA4335"/></g></svg>
                </button>
                <button type="button" className="social-btn" aria-label="Sign up with Facebook">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M21.333 11c0-5.7-4.633-10.333-10.333-10.333S.667 5.3.667 11c0 5.15 3.85 9.393 8.85 10.23v-7.23h-2.67V11h2.67V8.797c0-2.637 1.567-4.083 3.97-4.083 1.15 0 2.353.206 2.353.206v2.59h-1.327c-1.308 0-1.713.813-1.713 1.646V11h2.917l-.467 2.23h-2.45v7.23c5-0.837 8.85-5.08 8.85-10.23z" fill="#1877F3"/></svg>
                </button>
                <button type="button" className="social-btn" aria-label="Sign up with X">
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M6.38 7.18h1.82l2.2 3.03 2.17-3.03h1.81l-3.03 4.22 3.18 4.6h-1.82l-2.29-3.24-2.28 3.24H6.4l3.14-4.54-3.16-4.28zm4.6 4.22l-1.4-1.96-1.41 1.96h2.81z" fill="#000"/></svg>
                </button>
              </div>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Registration;
