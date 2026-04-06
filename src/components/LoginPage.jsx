import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, Eye, EyeOff, ArrowRight, Mail, Phone, Menu, X, Calendar, Briefcase, Building2, ChevronDown, Search } from 'lucide-react';
import { auth } from '../services/api';

export default function LoginPage() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isResetPassword, setIsResetPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Check if user is already logged in
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const currentUser = localStorage.getItem('currentUser');
    if (token && currentUser && currentUser !== 'undefined') {
      try {
        const user = JSON.parse(currentUser);
        if (user && user.role_id === 1) {
          navigate('/admin');
        } else if (user) {
          navigate('/dashboard');
        }
      } catch (e) {
        // Invalid JSON in localStorage, clear it
        localStorage.removeItem('authToken');
        localStorage.removeItem('currentUser');
      }
    }
  }, [navigate]);

  // Check URL parameters on mount to determine login or register mode
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const mode = urlParams.get('mode');
    const resetToken = urlParams.get('reset');
    
    if (resetToken) {
      setIsResetPassword(true);
      setIsLogin(false);
      setIsForgotPassword(false);
    } else if (mode === 'register') {
      setIsLogin(false);
    } else {
      setIsLogin(true);
    }
  }, []);
  
  // Form data matching trng_users table structure
  const [formData, setFormData] = useState({
    // Login fields
    emailOrMobile: '',      // Can be email or mobile for login
    
    // Registration fields (matching database)
    selectType: 'Individual',  // Individual or Organization
    referrerCode: '',          // Referrer code
    candidate_name: '',        // Full name
    userType: 'CANDIDATE',     // User type (CANDIDATE, etc.)
    date_of_birth: '',         // Date of birth
    industry: '',              // Industry
    designation: '',           // Designation
    experience: '',           // Experience
    country: 'INDIA',          // Country
    mobile: '',                // Phone number
    email: '',                 // Email address
    password: '',              // Password
    confirmPassword: '',      // Confirm password
    captcha: '',              // Captcha input
    discountCoupon: '',       // Discount coupon (optional)
    
    // Common fields
    rememberMe: false
  });
  
  // Captcha state
  const [captchaValue, setCaptchaValue] = useState('');
  const [captchaInput, setCaptchaInput] = useState('');
  
  // Generate random captcha
  const generateCaptcha = () => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setCaptchaValue(randomNum.toString());
    setCaptchaInput('');
  };
  
  // Initialize captcha on mount
  useEffect(() => {
    generateCaptcha();
  }, []);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Forgot Password state
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotCaptchaValue, setForgotCaptchaValue] = useState('');
  const [forgotCaptchaInput, setForgotCaptchaInput] = useState('');

  const generateForgotCaptcha = () => {
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    setForgotCaptchaValue(randomNum.toString());
    setForgotCaptchaInput('');
  };

  useEffect(() => {
    if (isForgotPassword) {
      generateForgotCaptcha();
    }
  }, [isForgotPassword]);

  // Reset Password state
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirmPassword, setResetConfirmPassword] = useState('');
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);

  const backgroundImage = "/bk.jpg";

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => {
      const updated = {
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      };
      // Clear referrer code when switching from Organization to Individual
      if (name === 'selectType' && value === 'Individual') {
        updated.referrerCode = '';
      }
      return updated;
    });
    if (error) setError('');
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFormData(prev => ({ 
      ...prev, 
      password: '', 
      confirmPassword: '',
      emailOrMobile: '',
      selectType: 'Individual',
      referrerCode: '', // Clear referrer code when switching modes
      candidate_name: '',
      userType: 'CANDIDATE',
      mobile: '',
      email: '',
      date_of_birth: '',
      industry: '',
      designation: '',
      experience: '',
      country: 'INDIA',
      captcha: '',
      discountCoupon: ''
    }));
    if (!isLogin) {
      generateCaptcha();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    
    console.log('Form submitted, isLogin:', isLogin);
    console.log('Form data emailOrMobile:', formData.emailOrMobile);
    console.log('Form data password:', formData.password);

    if (isLogin) {
      // LOGIN VALIDATION
      if (!formData.emailOrMobile || !formData.password) {
        setError('Please enter email/mobile and password');
        return;
      }

      setIsLoading(true);
      
      try {
        console.log('Calling API with:', { emailOrMobile: formData.emailOrMobile, password: formData.password });
        
        // Call backend API for login
        const response = await auth.login({
          emailOrMobile: formData.emailOrMobile,
          password: formData.password
        });
        
        console.log('API Response:', response);
        
        if (response.success) {
          // Extract user and token from response.data (API returns nested structure)
          const user = response.data?.user || response.user;
          const token = response.data?.token || response.token;
          
          console.log('Extracted user:', user);
          console.log('Extracted token:', token);
          
          // Save token and user data
          localStorage.setItem('authToken', token);
          localStorage.setItem('currentUser', JSON.stringify(user));
          
          console.log('Login successful:', user.candidate_name);
          
          // Navigate based on role
          if (user.role_id === 1) {
            navigate('/admin'); // Admin dashboard
          } else {
            navigate('/dashboard'); // User dashboard
          }
        } else {
          setError(response.message || 'Invalid email/mobile or password.');
        }
      } catch (err) {
        console.error('Login error:', err);
        setError(err.message || 'Invalid email/mobile or password. Please try again.');
      } finally {
        setIsLoading(false);
      }
      
    } else {
      // REGISTRATION VALIDATION
      if (!formData.candidate_name || !formData.mobile || !formData.email || !formData.password) {
        setError('Please fill in all required fields (Name, Mobile, Email, Password)');
        return;
      }

      // Referrer code validation (required only for Organization)
      if (formData.selectType === 'Organization' && !formData.referrerCode) {
        setError('Please enter referrer code for Organization');
        return;
      }

      // Captcha validation
      if (captchaInput !== captchaValue) {
        setError('Invalid captcha. Please try again.');
        generateCaptcha();
        return;
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        setError('Please enter a valid email address');
        return;
      }

      // Mobile validation
      const mobileRegex = /^[+]?[\d\s-]{10,15}$/;
      if (!mobileRegex.test(formData.mobile)) {
        setError('Please enter a valid mobile number');
        return;
      }

      // Password validation
      if (formData.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }

      if (formData.password !== formData.confirmPassword) {
        setError('Passwords do not match');
        return;
      }

      setIsLoading(true);

      try {
        // Call backend API for registration
        const response = await auth.register({
          candidate_name: formData.candidate_name,
          candidate_type: formData.selectType,
          company_referrer_code: formData.selectType === 'Organization' ? formData.referrerCode : null,
          user_referrer_code: formData.selectType === 'Organization' ? formData.referrerCode : null,
          mobile: formData.mobile,
          email: formData.email,
          password: formData.password,
          date_of_birth: formData.date_of_birth || null,
          industry: formData.industry || null,
          designation: formData.designation || null,
          experience: formData.experience || null,
          country: formData.country || null,
          // Note: userType, discountCoupon may need backend support
        });

        if (response.success) {
          console.log('Registration successful');
          
          setSuccess('Registration successful! Please login with your credentials.');
          
          // Switch to login mode after 2 seconds
          setTimeout(() => {
            setIsLogin(true);
            setFormData(prev => ({
              ...prev,
              emailOrMobile: formData.email,
              password: '',
              confirmPassword: '',
              selectType: 'Individual',
              referrerCode: '',
              candidate_name: '',
              userType: 'CANDIDATE',
              mobile: '',
              email: '',
              date_of_birth: '',
              industry: '',
              designation: '',
              experience: '',
              country: 'INDIA',
              captcha: '',
              discountCoupon: ''
            }));
            generateCaptcha();
            setSuccess('');
            window.history.replaceState({}, '', '/login?mode=login');
          }, 2000);
        } else {
          setError(response.message || 'Registration failed.');
        }
      } catch (err) {
        console.error('Registration error:', err);
        setError(err.message || 'Registration failed. Please try again.');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!forgotEmail) {
      setError('Please enter your email');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(forgotEmail)) {
      setError('Please enter a valid email address');
      return;
    }
    if (forgotCaptchaInput !== forgotCaptchaValue) {
      setError('Invalid captcha. Please try again.');
      generateForgotCaptcha();
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Call backend forgot-password API when available
      // const response = await auth.forgotPassword({ email: forgotEmail });
      await new Promise((r) => setTimeout(r, 800));
      setSuccess('If an account exists for this email, you will receive password reset instructions shortly.');
      setForgotEmail('');
      setForgotCaptchaInput('');
      generateForgotCaptcha();
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetPasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!resetPassword) {
      setError('Please fill in this field.');
      return;
    }

    if (resetPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (resetPassword !== resetConfirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setIsLoading(true);
    try {
      const urlParams = new URLSearchParams(window.location.search);
      const resetToken = urlParams.get('reset');
      
      // TODO: Call backend reset-password API when available
      // const response = await auth.resetPassword({ 
      //   token: resetToken, 
      //   password: resetPassword 
      // });
      await new Promise((r) => setTimeout(r, 800));
      setSuccess('Password reset successfully! Redirecting to login...');
      
      setTimeout(() => {
        setIsResetPassword(false);
        setIsLogin(true);
        setResetPassword('');
        setResetConfirmPassword('');
        setSuccess('');
        window.history.replaceState({}, '', '/login?mode=login');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Password reset failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen antialiased relative" style={{ fontFamily: "'Inter', sans-serif", color: '#121212' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        .serif { font-family: 'Playfair Display', serif; }

        .nav-item:hover {
          border-bottom: 2px solid #b39359;
        }

        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(179, 147, 89, 0.4);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(179, 147, 89, 0.6);
        }
      `}</style>

      {/* Background Image with Overlay */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Overlay for Text Readability - Matching landing page style */}
        <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/75 to-stone-900/60"></div>
        
        {/* Additional Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent"></div>
      </div>

      {/* Top Navigation Bar */}
      <nav className="bg-[#121212] text-white px-4 py-3 sticky top-0 z-50 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 bg-white p-1.5 rounded-sm">
              <img src="https://www.sftrainings.org/wp-content/uploads/2024/01/cropped-SF-Training-Final-Logo-1080-2.png" 
                   alt="SF Training" className="h-8 w-auto" />
            </div>
            <div className="hidden md:flex space-x-6 text-[13px] font-medium tracking-wide uppercase">
              <a href="/" className="nav-item pb-1">Home</a>
              <a href="/#courses" className="nav-item pb-1">Academy</a>
              <a href="/#courses" className="nav-item pb-1">Catalogue <ChevronDown className="inline text-[10px] ml-1" /></a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center bg-stone-900 rounded-sm px-3 py-1.5 border border-stone-800 w-80">
              <Search className="text-stone-500 mr-2 text-xs" size={14} />
              <input type="text" placeholder="Search curriculum..." className="bg-transparent text-xs focus:outline-none w-full text-stone-300" />
            </div>
            <div className="hidden lg:flex items-center space-x-6 text-[12px] font-bold tracking-widest uppercase">
              <a href="/#support" className="hover:text-[#b39359]">Support</a>
              {!isLogin && (
                <button 
                  onClick={() => { 
                    setIsLogin(true); 
                    window.history.replaceState({}, '', '/login?mode=login');
                  }}
                  className="hover:text-[#b39359]"
                >
                  Login
                </button>
              )}
              {isLogin && (
                <button 
                  onClick={() => { 
                    setIsLogin(false); 
                    window.history.replaceState({}, '', '/login?mode=register');
                  }}
                  className="bg-[#b39359] text-white px-5 py-2 rounded-sm hover:bg-[#d4af37] transition-colors"
                >
                  Enrol
                </button>
              )}
            </div>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white focus:outline-none p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-[#121212] border-t border-stone-800 absolute w-full left-0 mt-3">
            <div className="px-4 pt-4 pb-6 space-y-2">
              <a href="/" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Home</a>
              <a href="/#courses" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Academy</a>
              <a href="/#courses" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Catalogue</a>
              <div className="mt-6 pt-4 border-t border-stone-800 grid grid-cols-1 gap-3 px-2">
                <a href="/#support" className="w-full py-3 text-white font-bold border border-stone-700 bg-stone-800 rounded-sm hover:bg-stone-700 text-center text-xs uppercase tracking-widest">Support</a>
                {!isLogin && (
                  <button 
                    onClick={() => { 
                      setIsLogin(true); 
                      setIsMenuOpen(false);
                      window.history.replaceState({}, '', '/login?mode=login');
                    }}
                    className="w-full py-3 text-white font-bold border border-stone-700 bg-stone-800 rounded-sm hover:bg-stone-700 text-center text-xs uppercase tracking-widest"
                  >
                    Login
                  </button>
                )}
                {isLogin && (
                  <button 
                    onClick={() => { 
                      setIsLogin(false); 
                      setIsMenuOpen(false);
                      window.history.replaceState({}, '', '/login?mode=register');
                    }}
                    className="w-full py-3 bg-[#b39359] text-white font-bold rounded-sm hover:bg-[#d4af37] text-center text-xs uppercase tracking-widest"
                  >
                    Enrol
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Golden Accent Banner */}
      <div className="bg-[#b39359] text-white text-center py-1.5 px-4 text-[11px] uppercase tracking-[0.2em] font-bold">
        {isResetPassword ? 'Reset your password' : isForgotPassword ? 'Reset your password' : isLogin ? 'Welcome back to Sustainable Futures Training' : 'Join Sustainable Futures Training today'}
      </div>

      {/* Login/Register/Forgot Password Form Section */}
      <div className="relative z-10 min-h-[calc(100vh-120px)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-7xl">
          {/* Main Card Container */}
          <div className="bg-white/10 backdrop-blur-md rounded-sm border border-white/20 shadow-xl overflow-hidden">
            
            {/* Header Section */}
            <div className="bg-white/5 backdrop-blur-sm px-8 py-8 text-center border-b border-white/20">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-sm bg-white/20 backdrop-blur-sm border-2 border-[#b39359] mb-4 shadow-sm">
                <img src="https://www.sftrainings.org/wp-content/uploads/2024/01/cropped-SF-Training-Final-Logo-1080-2.png" 
                     alt="SF Training" className="w-full h-full object-contain p-2" />
              </div>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2 serif">
                {isResetPassword ? 'Reset Password' : isForgotPassword ? 'Forgot Password' : isLogin ? 'Welcome Back' : 'Create Account'}
              </h1>
              <p className="text-white/80 text-sm">
                {isResetPassword ? 'Enter your new password below' : isForgotPassword ? 'Enter your email to receive password reset instructions' : isLogin ? 'Sign in to access your learning dashboard' : 'Start your learning journey with us'}
              </p>
            </div>

            {/* Form Section */}
            <div className="px-8 py-8 max-h-[75vh] overflow-y-auto custom-scrollbar">
              {isResetPassword ? (
                <form onSubmit={handleResetPasswordSubmit} className="space-y-5 max-w-md mx-auto">
                  {success && (
                    <div className="bg-green-500/20 backdrop-blur-sm border border-green-400/50 rounded-sm p-4 text-center">
                      <p className="text-green-100 text-sm font-medium">{success}</p>
                    </div>
                  )}
                  {error && (
                    <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/50 rounded-sm p-4 text-center">
                      <p className="text-red-100 text-sm font-medium">{error}</p>
                    </div>
                  )}

                  {/* New Password * */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">New Password *</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                      </div>
                      <input
                        type={showResetPassword ? "text" : "password"}
                        value={resetPassword}
                        onChange={(e) => {
                          setResetPassword(e.target.value);
                          setError('');
                        }}
                        className="block w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                        placeholder="Enter Password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowResetPassword(!showResetPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center"
                        aria-label="Toggle password visibility"
                      >
                        {showResetPassword ? (
                          <EyeOff className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                        ) : (
                          <Eye className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password * */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Confirm Password *</label>
                      {error && resetConfirmPassword && resetPassword !== resetConfirmPassword && (
                        <span className="text-xs text-red-300 bg-red-500/20 px-2 py-1 rounded">Please fill in this field.</span>
                      )}
                    </div>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Lock className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                      </div>
                      <input
                        type={showResetConfirmPassword ? "text" : "password"}
                        value={resetConfirmPassword}
                        onChange={(e) => {
                          setResetConfirmPassword(e.target.value);
                          setError('');
                        }}
                        className="block w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                        placeholder="Confirm Password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowResetConfirmPassword(!showResetConfirmPassword)}
                        className="absolute inset-y-0 right-0 pr-4 flex items-center"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showResetConfirmPassword ? (
                          <EyeOff className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                        ) : (
                          <Eye className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-sm shadow-lg text-sm font-bold text-white bg-[#121212] hover:bg-[#b39359] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b39359] transition-all uppercase tracking-widest disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      'Submit'
                    )}
                  </button>

                  {/* Back to Login */}
                  <div className="pt-4 text-center border-t border-white/20">
                    <button
                      type="button"
                      onClick={() => {
                        setIsResetPassword(false);
                        setIsLogin(true);
                        setError('');
                        setSuccess('');
                        setResetPassword('');
                        setResetConfirmPassword('');
                        window.history.replaceState({}, '', '/login?mode=login');
                      }}
                      className="text-sm text-white/80 hover:text-[#b39359] transition-colors font-medium underline underline-offset-2"
                    >
                      ← Back to Login
                    </button>
                  </div>
                </form>
              ) : isForgotPassword ? (
                <form onSubmit={handleForgotPasswordSubmit} className="space-y-5 max-w-md mx-auto">
                  {success && (
                    <div className="bg-green-500/20 backdrop-blur-sm border border-green-400/50 rounded-sm p-4 text-center">
                      <p className="text-green-100 text-sm font-medium">{success}</p>
                    </div>
                  )}
                  {error && (
                    <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/50 rounded-sm p-4 text-center">
                      <p className="text-red-100 text-sm font-medium">{error}</p>
                    </div>
                  )}

                  {/* Enter Email * */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Enter Email *</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                      </div>
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                        placeholder="Email"
                        required
                      />
                    </div>
                  </div>

                  {/* Captcha * */}
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Captcha *</label>
                    <div className="flex gap-3 items-center flex-wrap">
                      <input
                        type="text"
                        value={forgotCaptchaInput}
                        onChange={(e) => setForgotCaptchaInput(e.target.value)}
                        className="flex-1 min-w-[140px] px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                        placeholder="Enter Captcha"
                        required
                      />
                      <div className="px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-sm text-[#b39359] font-bold text-lg tracking-wider min-w-[100px] text-center select-none">
                        {forgotCaptchaValue}
                      </div>
                    </div>
                    <p className="text-xs text-white/70">
                      Can't read the image?{' '}
                      <button
                        type="button"
                        onClick={generateForgotCaptcha}
                        className="text-[#b39359] hover:text-[#d4af37] underline transition-colors font-medium"
                      >
                        click here to refresh
                      </button>
                    </p>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-sm shadow-lg text-sm font-bold text-white bg-[#121212] hover:bg-[#b39359] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b39359] transition-all uppercase tracking-widest disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isLoading ? (
                      <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    ) : (
                      'Submit'
                    )}
                  </button>

                  {/* Back to Login */}
                  <div className="pt-4 text-center border-t border-white/20">
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(false);
                        setError('');
                        setSuccess('');
                        setForgotEmail('');
                        setForgotCaptchaInput('');
                      }}
                      className="text-sm text-white/80 hover:text-[#b39359] transition-colors font-medium underline underline-offset-2"
                    >
                      ← Back to Login
                    </button>
                  </div>
                </form>
              ) : (
              <>
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Success Message */}
                {success && (
                  <div className="bg-green-500/20 backdrop-blur-sm border border-green-400/50 rounded-sm p-4 text-center">
                    <p className="text-green-100 text-sm font-medium">{success}</p>
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="bg-red-500/20 backdrop-blur-sm border border-red-400/50 rounded-sm p-4 text-center">
                    <p className="text-red-100 text-sm font-medium">{error}</p>
                  </div>
                )}

                {/* LOGIN MODE: Email or Mobile Field */}
                {isLogin && (
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Email or Mobile</label>
                    <div className="relative group">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Mail className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                      </div>
                      <input
                        type="text"
                        name="emailOrMobile"
                        value={formData.emailOrMobile}
                        onChange={handleInputChange}
                        className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                        placeholder="Enter your email or mobile number"
                        required={isLogin}
                      />
                    </div>
                  </div>
                )}

                {/* REGISTRATION FIELDS */}
                {!isLogin && (
                  <>
                    {/* First Row: Select Type, Referrer Code (only for Organization) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Select Type (Individual/Organization) */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Select Type *</label>
                        <div className="flex gap-6">
                          <label className="flex items-center space-x-2 cursor-pointer group">
                            <input
                              type="radio"
                              name="selectType"
                              value="Individual"
                              checked={formData.selectType === 'Individual'}
                              onChange={handleInputChange}
                              className="w-4 h-4 text-[#b39359] bg-white/10 border-white/30 focus:ring-[#b39359] focus:ring-offset-0"
                            />
                            <span className="text-white/80 group-hover:text-white transition-colors">Individual</span>
                          </label>
                          <label className="flex items-center space-x-2 cursor-pointer group">
                            <input
                              type="radio"
                              name="selectType"
                              value="Organization"
                              checked={formData.selectType === 'Organization'}
                              onChange={handleInputChange}
                              className="w-4 h-4 text-[#b39359] bg-white/10 border-white/30 focus:ring-[#b39359] focus:ring-offset-0"
                            />
                            <span className="text-white/80 group-hover:text-white transition-colors">Organization</span>
                          </label>
                        </div>
                      </div>

                      {/* Enter Referrer Code - Only for Organization */}
                      {formData.selectType === 'Organization' && (
                        <div className="space-y-2">
                          <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Enter Referrer Code *</label>
                          <input
                            type="text"
                            name="referrerCode"
                            value={formData.referrerCode}
                            onChange={handleInputChange}
                            className="block w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Enter Referrer Code"
                            required={formData.selectType === 'Organization'}
                          />
                        </div>
                      )}
                    </div>

                    {/* Second Row: Name, User Type */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Name */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Name *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <User className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="text"
                            name="candidate_name"
                            value={formData.candidate_name}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Name"
                            required={!isLogin}
                          />
                        </div>
                      </div>

                      {/* Select User Type */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Select User Type *</label>
                        <select
                          name="userType"
                          value={formData.userType}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm [color-scheme:dark]"
                          required={!isLogin}
                        >
                          <option value="CANDIDATE" className="bg-stone-900">CANDIDATE</option>
                          <option value="TRAINER" className="bg-stone-900">TRAINER</option>
                          <option value="ADMIN" className="bg-stone-900">ADMIN</option>
                        </select>
                      </div>
                    </div>

                    {/* Third Row: Date of Birth, Country */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Date of Birth */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Date of Birth</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Calendar className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="date"
                            name="date_of_birth"
                            value={formData.date_of_birth}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm [color-scheme:dark]"
                            placeholder="dd/mm/yyyy"
                          />
                        </div>
                      </div>

                      {/* Country */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Country</label>
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm [color-scheme:dark]"
                        >
                          <option value="INDIA" className="bg-stone-900">INDIA</option>
                          <option value="USA" className="bg-stone-900">USA</option>
                          <option value="UK" className="bg-stone-900">UK</option>
                          <option value="CANADA" className="bg-stone-900">CANADA</option>
                          <option value="AUSTRALIA" className="bg-stone-900">AUSTRALIA</option>
                          <option value="OTHER" className="bg-stone-900">OTHER</option>
                        </select>
                      </div>
                    </div>

                    {/* Fourth Row: Industry, Designation, Experience */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {/* Industry */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Industry *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Building2 className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="text"
                            name="industry"
                            value={formData.industry}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="e.g., Manufacturing..."
                            required={!isLogin}
                          />
                        </div>
                      </div>

                      {/* Designation */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Designation</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Briefcase className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="text"
                            name="designation"
                            value={formData.designation}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="e.g., Manager..."
                          />
                        </div>
                      </div>

                      {/* Experience */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Experience</label>
                        <input
                          type="text"
                          name="experience"
                          value={formData.experience}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                          placeholder="No. of Years"
                        />
                      </div>
                    </div>

                    {/* LOGIN Section Divider */}
                    <div className="my-6 py-3 bg-white/10 backdrop-blur-sm border-t border-b border-white/20">
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider text-center">LOGIN *</h3>
                    </div>

                    {/* Fifth Row: Email, Mobile */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Email */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Email *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Mail className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Email"
                            required={!isLogin}
                          />
                        </div>
                      </div>

                      {/* Mobile */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Mobile *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Phone className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type="tel"
                            name="mobile"
                            value={formData.mobile}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Mobile"
                            required={!isLogin}
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* Password Input */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">
                    {isLogin ? 'Password' : 'Password *'}
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      className="block w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                      placeholder={isLogin ? "••••••••" : "Password"}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center"
                      aria-label="Toggle password visibility"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                      ) : (
                        <Eye className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password (Register Only) */}
                {!isLogin && (
                  <>
                    {/* Sixth Row: Password, Confirm Password */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Password *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Password"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center"
                            aria-label="Toggle password visibility"
                          >
                            {showPassword ? (
                              <EyeOff className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                            ) : (
                              <Eye className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Confirm Password *</label>
                        <div className="relative group">
                          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <Lock className="h-5 w-5 text-white/60 group-focus-within:text-[#b39359] transition-colors" />
                          </div>
                          <input
                            type={showConfirmPassword ? "text" : "password"}
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            className="block w-full pl-12 pr-12 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Password"
                            required={!isLogin}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute inset-y-0 right-0 pr-4 flex items-center"
                            aria-label="Toggle confirm password visibility"
                          >
                            {showConfirmPassword ? (
                              <EyeOff className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                            ) : (
                              <Eye className="h-5 w-5 text-white/60 hover:text-[#b39359] transition-colors cursor-pointer" />
                            )}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Seventh Row: Captcha, Discount Coupon */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Captcha */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Captcha *</label>
                        <div className="flex gap-3 items-center">
                          <input
                            type="text"
                            name="captcha"
                            value={captchaInput}
                            onChange={(e) => setCaptchaInput(e.target.value)}
                            className="flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                            placeholder="Enter Captcha"
                            required={!isLogin}
                          />
                          <div className="px-4 py-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-sm text-[#b39359] font-bold text-lg tracking-wider min-w-[100px] text-center">
                            {captchaValue}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={generateCaptcha}
                          className="text-xs text-white/80 hover:text-[#b39359] underline transition-colors"
                        >
                          Can't read the image? click here to refresh.
                        </button>
                      </div>

                      {/* Discount Coupon */}
                      <div className="space-y-2">
                        <label className="text-xs font-semibold text-white/90 uppercase tracking-wider">Discount Coupon (if Available)</label>
                        <input
                          type="text"
                          name="discountCoupon"
                          value={formData.discountCoupon}
                          onChange={handleInputChange}
                          className="block w-full px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-sm text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#b39359]/50 focus:border-[#b39359] transition-all text-sm"
                          placeholder="Discount Coupon"
                        />
                      </div>
                    </div>
                  </>
                )}

                {/* Remember Me & Forgot Password (Login Only) */}
                {isLogin && (
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center space-x-2 cursor-pointer group select-none">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={formData.rememberMe}
                        onChange={handleInputChange}
                        className="w-4 h-4 rounded border-white/30 bg-white/10 text-[#b39359] focus:ring-[#b39359] focus:ring-offset-0"
                      />
                      <span className="text-white/80 group-hover:text-white transition-colors">Remember me</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setIsForgotPassword(true);
                        setError('');
                        setSuccess('');
                      }}
                      className="font-medium text-[#b39359] hover:text-[#d4af37] transition-colors text-sm"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-sm shadow-lg text-sm font-bold text-white bg-[#121212] hover:bg-[#b39359] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#b39359] transition-all transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-widest"
                >
                  {isLoading ? (
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    <>
                      {isLogin ? 'Sign In' : 'Create Account'}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </>
                  )}
                </button>
              </form>

              {/* Toggle Login/Register */}
              <div className="mt-6 text-center pt-6 border-t border-white/20">
                <p className="text-sm text-white/80">
                  {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                  <button 
                    onClick={toggleMode}
                    className="font-semibold text-[#b39359] hover:text-[#d4af37] transition-colors underline decoration-[#b39359]/50 underline-offset-2 focus:outline-none"
                  >
                    {isLogin ? 'Register Now' : 'Sign In'}
                  </button>
                </p>
              </div>
              </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Classic Footer */}
      <footer className="bg-[#121212] text-white py-20 px-6 relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div>
            <div className="bg-white p-2 inline-block rounded-sm mb-8">
              <img src="https://www.sftrainings.org/wp-content/uploads/2024/01/cropped-SF-Training-Final-Logo-1080-2.png" 
                   alt="SF" className="h-16 md:h-20 w-auto" />
            </div>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Redefining education through high-fidelity training and classic design principles.
            </p>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-widest text-stone-400 mb-8 font-bold">Curriculum</h5>
            <ul className="text-[12px] space-y-4 text-stone-500 font-light">
              <li><a href="/#courses" className="hover:text-[#b39359] transition-colors">Digital Library</a></li>
              <li><a href="/#courses" className="hover:text-[#b39359] transition-colors">Certifications</a></li>
              <li><a href="/#features" className="hover:text-[#b39359] transition-colors">Labs</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-widest text-stone-400 mb-8 font-bold">Company</h5>
            <ul className="text-[12px] space-y-4 text-stone-500 font-light">
              <li><a href="#" className="hover:text-[#b39359] transition-colors">About Us</a></li>
              <li><a href="/#support" className="hover:text-[#b39359] transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-[#b39359] transition-colors">Privacy</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-widest text-stone-400 mb-8 font-bold">Follow</h5>
            <div className="flex space-x-6 text-stone-500 text-lg">
              <a href="#" className="hover:text-white"><i className="fab fa-linkedin-in"></i></a>
              <a href="#" className="hover:text-white"><i className="fab fa-twitter"></i></a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-stone-800 text-[9px] uppercase tracking-widest text-stone-600 text-center md:text-left">
          © 2024 SF TRAININGS. ALL RIGHTS RESERVED. EXCELLENCE IN EDUCATION.
        </div>
      </footer>
    </div>
  );
}
