import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(() => {
    const saved = JSON.parse(localStorage.getItem('profileData') || '{}');
    // Only load profile if the form was submitted previously
    if (saved && saved.fullName && saved.email && saved.phone && saved.dateOfBirth && saved.gender && saved.address && saved.pinCode && saved.bloodGroup) {
      return saved;
    }
    return {
      fullName: '',
      email: '',
      phone: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      pinCode: '',
      bloodGroup: '',
      allergies: '',
      emergencyContact: '',
      avatar: null
    };
  });

  // Determine if profile is incomplete (required fields missing)
  const requiredFields = ['fullName', 'email', 'phone', 'pinCode', 'dateOfBirth', 'gender', 'address', 'bloodGroup'];
  const totalFields = requiredFields.length;
  const profileCompletion = requiredFields.reduce((acc, field) => profileData[field] && profileData[field].toString().trim() !== '' ? acc + 1 : acc, 0);
  const isProfileIncomplete = profileCompletion < totalFields;
  const [step, setStep] = useState(0); // 0: welcome, 1: form, 2: dashboard


  // Only prefill fullName and email if present, everything else blank on start
  const [tempData, setTempData] = useState(() => ({
    fullName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    pinCode: '',
    bloodGroup: '',
    allergies: '',
    emergencyContact: '',
    avatar: null
  }));

  // Save to localStorage on profile update
  React.useEffect(() => {
    localStorage.setItem('profileData', JSON.stringify(profileData));
  }, [profileData]);
  const [errors, setErrors] = useState({});

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTempData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setTempData(prev => ({
          ...prev,
          avatar: e.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!tempData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!tempData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(tempData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!tempData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    if (!tempData.pinCode.trim()) {
      newErrors.pinCode = 'PIN code is required';
    } else if (!/^\d{6}$/.test(tempData.pinCode)) {
      newErrors.pinCode = 'PIN code must be 6 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      setProfileData({ ...tempData });
      // setStep(2); // already handled in form submit
    }
  };

  const handleCancel = () => {
    setTempData({ ...profileData });
    setErrors({});
    setStep(2); // Go back to dashboard
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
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

  const mockAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Wilson',
      specialty: 'Cardiology',
      date: '2024-01-15',
      time: '10:00 AM',
      status: 'Upcoming'
    },
    {
      id: 2,
      doctor: 'Dr. Michael Chen',
      specialty: 'General Medicine',
      date: '2024-01-08',
      time: '2:30 PM',
      status: 'Completed'
    }
  ];

  // Popup for welcome message
  const [showPopup, setShowPopup] = useState(false);
  React.useEffect(() => {
    if (!profileData.phone || !profileData.dateOfBirth || !profileData.gender || !profileData.address || !profileData.bloodGroup) {
      setShowPopup(true);
      const timer = setTimeout(() => setShowPopup(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [profileData]);

  if (step === 0) {
    // Step 0: Animated Welcome Page
    return (
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="bg-white rounded-2xl shadow-2xl p-10 max-w-xl flex flex-col items-center">
          <motion.h1 className="text-2xl md:text-3xl font-bold text-blue-700 mb-4 text-center" initial={{ scale: 0.9 }} animate={{ scale: 1 }} transition={{ duration: 0.5 }}>Welcome!</motion.h1>
          <motion.p className="text-gray-700 text-lg mb-8 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>Complete your profile to proceed with medical services and unlock your personalized dashboard.</motion.p>
          <motion.button onClick={() => setStep(1)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.98 }} className="px-8 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-500 text-white font-semibold shadow-lg text-lg transition-all duration-200">Start Profile</motion.button>
        </div>
      </motion.div>
    );
  }

  if (step === 1) {
    // Step 1: Animated Patient Details Form
    return (
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="bg-white border border-blue-200 shadow-lg p-10 max-w-xl w-full rounded-lg mx-4 md:mx-12">
          <h2 className="text-2xl font-bold text-blue-700 mb-6 text-center tracking-wide">Patient Details</h2>
          <form onSubmit={e => { e.preventDefault(); handleSave(); setStep(2); }}>
            <div className="grid grid-cols-1 gap-4">
              {/* ...all input fields, errors, and animated progress bar as before... */}
                <div className="relative">
                  <input type="text" name="fullName" value={tempData.fullName} onChange={handleInputChange} placeholder="Full Name" className="input-field pr-10 bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
                  {tempData.fullName && (
                    <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500" onClick={() => setTempData(prev => ({ ...prev, fullName: '' }))}>
                      &#10005;
                    </button>
                  )}
                </div>
                {errors.fullName && <p className="text-red-500 text-sm">{errors.fullName}</p>}
                <div className="relative">
                  <input type="email" name="email" value={tempData.email} onChange={handleInputChange} placeholder="Email" className="input-field pr-10 bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
                  {tempData.email && (
                    <button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500" onClick={() => setTempData(prev => ({ ...prev, email: '' }))}>
                      &#10005;
                    </button>
                  )}
                </div>
                {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
              <input type="text" name="phone" value={tempData.phone} onChange={handleInputChange} placeholder="Phone" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
              <input type="date" name="dateOfBirth" value={tempData.dateOfBirth} onChange={handleInputChange} placeholder="Date of Birth" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              <select name="gender" value={tempData.gender} onChange={handleInputChange} className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
              <input type="text" name="address" value={tempData.address} onChange={handleInputChange} placeholder="Address" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              <input type="text" name="pinCode" value={tempData.pinCode} onChange={handleInputChange} placeholder="PIN Code" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              {errors.pinCode && <p className="text-red-500 text-sm">{errors.pinCode}</p>}
              <select name="bloodGroup" value={tempData.bloodGroup} onChange={handleInputChange} className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
              <input type="text" name="allergies" value={tempData.allergies} onChange={handleInputChange} placeholder="Allergies" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              <input type="text" name="emergencyContact" value={tempData.emergencyContact} onChange={handleInputChange} placeholder="Emergency Contact" className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
              <input type="file" accept="image/*" onChange={handleAvatarChange} className="input-field bg-white border-2 border-blue-200 focus:border-blue-400 text-blue-900" />
            </div>
            <div className="flex flex-col items-center w-full mt-8 gap-4">
              <button type="submit" 
                className="w-3/4 md:w-2/3 lg:w-1/2 px-8 py-3 rounded-xl bg-blue-600 text-white font-bold shadow-lg text-lg transition-all duration-200 hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-200">
                Save
              </button>
              <button type="button" onClick={handleCancel} 
                className="w-3/4 md:w-2/3 lg:w-1/2 px-8 py-3 rounded-xl bg-gray-200 text-gray-700 font-bold shadow text-lg transition-all duration-200 hover:bg-gray-300 focus:outline-none focus:ring-4 focus:ring-blue-100">
                Cancel
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    );
  }

  if (step === 2) {
  const isProfileComplete = profileData.fullName && profileData.email && profileData.phone && profileData.dateOfBirth && profileData.gender && profileData.address && profileData.pinCode && profileData.bloodGroup;
  if (!isProfileComplete) {
    return (
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
        <div className="bg-white border border-blue-200 shadow-lg p-10 max-w-xl w-full rounded-lg mx-4 md:mx-12 text-center">
          <h2 className="text-2xl font-bold text-blue-700 mb-4">Profile Incomplete</h2>
          <p className="text-gray-600">Please complete your patient details to view your profile.</p>
        </div>
      </motion.div>
    );
  }

    // Step 2: Dashboard-style Profile Display
    return (
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40 }} className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12 px-4">
        <div className="flex flex-row gap-8 justify-center w-full max-w-6xl mx-auto">
          {/* Left: Profile Card */}
          <div className="w-full max-w-xs bg-gradient-to-br from-blue-400 via-indigo-400 to-indigo-600 shadow-2xl border-0 p-0 rounded-3xl flex flex-col items-center justify-start relative overflow-hidden">
            <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-blue-200 to-indigo-400"></div>
            <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl mt-10 mb-4 flex items-center justify-center bg-white/80 overflow-hidden">
              {profileData.avatar ? (
                <img src={profileData.avatar} alt="Profile" className="w-full h-full object-cover rounded-full" />
              ) : (
                <span className="text-5xl font-extrabold text-blue-700 drop-shadow">{profileData.fullName.charAt(0).toUpperCase()}</span>
              )}
            </div>
            <div className="text-2xl font-bold text-white mb-1 text-center drop-shadow-lg">{profileData.fullName}</div>
            <div className="text-indigo-100 text-base mb-2 text-center font-medium">{profileData.email}</div>
            <div className="flex flex-col gap-2 w-full mt-2 mb-6 px-6">
              <div className="text-white flex items-center gap-2"><span className="text-xl">🩸</span><span className="font-semibold">Blood Group:</span>&nbsp;{profileData.bloodGroup || <span className="italic opacity-80">Not set</span>}</div>
              <div className="text-white flex items-center gap-2"><span className="text-xl">📞</span><span className="font-semibold">Phone:</span>&nbsp;{profileData.phone || <span className="italic opacity-80">Not set</span>}</div>
            </div>
            <button
              onClick={() => setStep(1)}
              className="mb-10 w-11/12 py-2 rounded-xl bg-white/90 text-indigo-700 font-bold shadow hover:bg-indigo-50 transition-colors duration-200 border-2 border-indigo-200 backdrop-blur"
            >
              Edit Profile
            </button>
          </div>
          {/* Right: Personal Info & Appointments */}
          <div className="flex-1 flex flex-col gap-6">
            {/* Personal Info Card */}
            <div className="bg-white shadow-xl border border-blue-100 p-8 mb-4">
              <div className="text-xl font-bold text-blue-700 mb-4">Personal Information</div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">👤</span>Full Name</div>
                <div className="text-gray-900 font-medium text-base">{profileData.fullName}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">✉️</span>Email Address</div>
                <div className="text-gray-900 font-medium text-base">{profileData.email}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">📞</span>Phone</div>
                <div className="text-gray-900 font-medium text-base">{profileData.phone}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">🎂</span>DOB</div>
                <div className="text-gray-900 font-medium text-base">{profileData.dateOfBirth ? new Date(profileData.dateOfBirth).toLocaleDateString() : <span className="italic opacity-60">Not set</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">⚧️</span>Gender</div>
                <div className="text-gray-900 font-medium text-base">{profileData.gender || <span className="italic opacity-60">Not set</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">🏠</span>Address</div>
                <div className="text-gray-900 font-medium text-base">{profileData.address || <span className="italic opacity-60">Not set</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">📮</span>PIN Code</div>
                <div className="text-gray-900 font-medium text-base">{profileData.pinCode || <span className="italic opacity-60">Not set</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">🩸</span>Blood Group</div>
                <div className="text-gray-900 font-medium text-base">{profileData.bloodGroup || <span className="italic opacity-60">Not set</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">🌿</span>Allergies</div>
                <div className="text-gray-900 font-medium text-base">{profileData.allergies || <span className="italic opacity-60">None</span>}</div>
                <div className="font-semibold text-gray-600 flex items-center gap-2"><span className="text-lg">🆘</span>Emergency Contact</div>
                <div className="text-gray-900 font-medium text-base">{profileData.emergencyContact || <span className="italic opacity-60">Not set</span>}</div>
              </div>
            </div>
            <div className="divide-y divide-blue-100 px-4 md:px-8">
              {mockAppointments.map(app => (
                <div key={app.id} className="flex justify-between items-center py-4 bg-white border border-blue-200 shadow-sm rounded-lg hover:bg-blue-50 transition-colors duration-200 mx-4 md:mx-12">
                  <div className="flex flex-col justify-center items-center h-full w-1/2">
                    <div className="font-semibold text-gray-800 text-center w-full">{app.doctor}</div>
                    <div className="text-gray-500 text-sm text-center w-full">{app.specialty}</div>
                  </div>
                  <div className="flex items-center justify-center h-full w-1/2 text-gray-600 text-sm text-center">{app.date} - {app.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
    </motion.div>
  );
}

}

export default Profile;
