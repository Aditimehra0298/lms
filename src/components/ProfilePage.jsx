import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Briefcase, 
  Building, 
  Globe, 
  Save, 
  Upload, 
  X,
  Edit2,
  Menu,
  ShoppingCart,
  Bell,
  Search,
  LogOut,
  LayoutGrid,
  BookOpen,
  FileQuestion,
  Award,
  Users,
  CalendarDays,
  MessageCircle,
  CreditCard,
  ChevronRight
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, onClick, hasSubmenu }) => (
  <div 
    onClick={onClick}
    className={`
      flex items-center px-6 py-4 cursor-pointer transition-all duration-200 group relative
      ${active ? 'text-emerald-400 bg-slate-900 border-r-4 border-emerald-500' : 'text-gray-400 hover:text-white hover:bg-slate-800'}
    `}
  >
    <Icon className={`w-5 h-5 mr-4 ${active ? 'text-emerald-400' : ''}`} />
    <span className="font-medium">{label}</span>
    {hasSubmenu && (
      <ChevronRight className={`ml-auto w-4 h-4 transition-transform ${active ? 'rotate-90' : ''}`} />
    )}
  </div>
);

const Header = ({ cartCount, onCartClick, toggleSidebar, onProfileClick, onLogout }) => (
  <header className="bg-slate-950 border-b border-slate-800 sticky top-0 z-10">
    {/* Top Row: Logo/Title and Icons */}
    <div className="px-4 sm:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center flex-1">
        <button 
          onClick={toggleSidebar}
          className="mr-4 p-2 text-gray-400 hover:text-emerald-400 transition-colors rounded-lg hover:bg-slate-800"
        >
          <Menu className="w-6 h-6" />
        </button>
        {/* Centered Heading */}
        <div className="flex items-center justify-center flex-1">
          <span className="text-sm sm:text-base font-bold text-white">
            Sustainable Futures Training
          </span>
          <span className="ml-2 text-[10px] sm:text-xs text-gray-400 uppercase tracking-wider font-semibold">
            LMS SYSTEM
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-4 sm:space-x-6 flex-1 justify-end">
        <button 
          onClick={onCartClick}
          className="relative p-2 text-gray-400 hover:text-emerald-400 transition-colors"
        >
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-emerald-500 rounded-full text-[10px] font-bold text-white flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button className="p-2 text-gray-400 hover:text-emerald-400 transition-colors">
          <Bell className="w-6 h-6" />
        </button>
        <div 
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full bg-gray-700 border-2 border-emerald-500 overflow-hidden cursor-pointer hover:border-emerald-400 transition-colors"
        >
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
    
    {/* Bottom Row: Search Bar */}
    <div className="px-4 sm:px-8 pb-3 border-t border-slate-800">
      <div className="flex items-center text-gray-400 max-w-2xl mx-auto">
        <Search className="w-5 h-5 text-gray-400" />
        <input 
          type="text" 
          placeholder="Search for courses..." 
          className="ml-3 outline-none text-sm w-full text-white bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 placeholder-gray-500 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
        />
      </div>
    </div>
  </header>
);

export default function ProfilePage() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [profileImage, setProfileImage] = useState('https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80');
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    dateOfBirth: '1990-01-15',
    phoneNumber: '+1 (555) 123-4567',
    userType: 'working', // 'student' or 'working'
    role: 'Software Engineer',
    company: 'Tech Solutions Inc.',
    website: 'https://johndoe.com'
  });

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      navigate('/login?mode=login');
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Here you would typically save to backend
    console.log('Saving profile:', { ...formData, profileImage });
    alert('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data if needed
  };

  return (
    <div className="flex h-screen bg-[#F8F9FB] font-sans overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`
          bg-slate-950 text-white flex flex-col flex-shrink-0 shadow-2xl relative overflow-hidden transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'w-64' : 'w-0'}
        `}
      >
        <div className="w-64 flex flex-col h-full">
          {/* Decorative Green Glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-50"></div>
          
          {/* Logo */}
          <div className="h-20 flex items-center justify-center px-8 border-b border-slate-800 flex-shrink-0">
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center p-2 shadow-[0_0_15px_rgba(16,185,129,0.6)] border-2 border-emerald-500/30">
              <img src="/sft-logo.png" alt="Sustainable Futures Training Logo" className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Menu */}
          <nav className="flex-1 py-8 space-y-2 overflow-y-auto w-64">
            <SidebarItem 
              icon={LayoutGrid} 
              label="Courses" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />
            <SidebarItem 
              icon={BookOpen} 
              label="My Learning" 
              active={false} 
              onClick={() => navigate('/dashboard')}
              hasSubmenu={true}
            />
            
            <SidebarItem 
              icon={FileQuestion} 
              label="Quizzes/Assessment" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />

            <SidebarItem 
              icon={Award} 
              label="Certificates" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />

            <SidebarItem 
              icon={Users} 
              label="Workshops" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />

            <SidebarItem 
              icon={CalendarDays} 
              label="Upcoming Events" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />

            <SidebarItem 
              icon={Calendar} 
              label="Calendar" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />
            <SidebarItem 
              icon={MessageCircle} 
              label="Community" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />
            <SidebarItem 
              icon={CreditCard} 
              label="Subscription" 
              active={false} 
              onClick={() => navigate('/dashboard')}
            />
            <SidebarItem 
              icon={User} 
              label="Profile" 
              active={true} 
              onClick={() => {}}
            />
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-slate-800 flex-shrink-0 w-64">
            <button 
              onClick={handleLogout}
              className="flex items-center text-gray-400 hover:text-emerald-400 transition-colors w-full px-4 py-2 hover:bg-slate-800 rounded-lg"
            >
              <LogOut className="w-5 h-5 mr-4" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header 
          cartCount={0} 
          onCartClick={() => navigate('/dashboard')} 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onProfileClick={() => {}}
          onLogout={handleLogout}
        />
        
        <div className="flex-1 overflow-y-auto bg-gray-50">
          <div className="h-full w-full p-4 sm:p-6 lg:p-8">
            <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden h-full flex flex-col w-full">
              {/* Profile Header Section */}
              <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 px-6 py-10 border-b border-slate-800 relative overflow-hidden">
                {/* Decorative background pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-400 rounded-full blur-3xl"></div>
                </div>
                
                <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">
                  {/* Profile Image */}
                  <div className="relative flex-shrink-0">
                    <div className="w-36 h-36 rounded-full bg-white p-2 shadow-2xl ring-4 ring-emerald-500/20">
                      <img 
                        src={profileImage} 
                        alt="Profile" 
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>
                    {isEditing && (
                      <label className="absolute bottom-2 right-2 bg-emerald-500 text-white p-3 rounded-full cursor-pointer hover:bg-emerald-400 transition-all shadow-lg hover:scale-110">
                        <Upload className="w-5 h-5" />
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>

                  {/* Profile Info */}
                  <div className="flex-1 text-center sm:text-left w-full">
                    <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between gap-4 mb-3">
                      <div>
                        <h2 className="text-3xl font-bold text-white mb-2">
                          {formData.name}
                        </h2>
                        <p className="text-gray-300 text-lg mb-1">{formData.email}</p>
                        <p className="text-gray-400">{formData.phoneNumber}</p>
                      </div>
                      {!isEditing ? (
                        <button
                          onClick={() => setIsEditing(true)}
                          className="px-5 py-2.5 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/50 flex items-center gap-2 whitespace-nowrap"
                        >
                          <Edit2 className="w-5 h-5" />
                          Update Profile
                        </button>
                      ) : (
                        <button
                          onClick={handleSave}
                          className="px-5 py-2.5 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-400 transition-all shadow-lg hover:shadow-emerald-500/50 flex items-center gap-2 whitespace-nowrap"
                        >
                          <Save className="w-5 h-5" />
                          Save Changes
                        </button>
                      )}
                    </div>
                    {formData.userType === 'working' && (
                      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                        <span className="px-4 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-semibold border border-emerald-500/30">
                          {formData.role}
                        </span>
                        <span className="px-4 py-1.5 bg-slate-700/50 text-gray-300 rounded-full text-sm border border-slate-600">
                          {formData.company}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Form Section */}
              <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                <form className="space-y-6 w-full h-full">
                  {/* Name */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <User className="w-4 h-4 text-emerald-500" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <Mail className="w-4 h-4 text-emerald-500" />
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    />
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <Calendar className="w-4 h-4 text-emerald-500" />
                      Date of Birth
                    </label>
                    <input
                      type="date"
                      name="dateOfBirth"
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <Phone className="w-4 h-4 text-emerald-500" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    />
                  </div>

                  {/* User Type */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <User className="w-4 h-4 text-emerald-500" />
                      I am a
                    </label>
                    <select
                      name="userType"
                      value={formData.userType}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    >
                      <option value="student">Student</option>
                      <option value="working">Working Professional</option>
                    </select>
                  </div>

                  {/* Role (if working) */}
                  {formData.userType === 'working' && (
                    <>
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <Briefcase className="w-4 h-4 text-emerald-500" />
                          Role/Position
                        </label>
                        <input
                          type="text"
                          name="role"
                          value={formData.role}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder="e.g., Software Engineer, Manager"
                          className={`w-full px-4 py-3 rounded-lg border ${
                            isEditing 
                              ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                              : 'border-gray-200 bg-gray-50'
                          } outline-none transition-colors`}
                        />
                      </div>

                      {/* Company */}
                      <div>
                        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                          <Building className="w-4 h-4 text-emerald-500" />
                          Company Name
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleInputChange}
                          disabled={!isEditing}
                          placeholder="Company name"
                          className={`w-full px-4 py-3 rounded-lg border ${
                            isEditing 
                              ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                              : 'border-gray-200 bg-gray-50'
                          } outline-none transition-colors`}
                        />
                      </div>
                    </>
                  )}

                  {/* Website */}
                  <div>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                      <Globe className="w-4 h-4 text-emerald-500" />
                      Website (Optional)
                    </label>
                    <input
                      type="url"
                      name="website"
                      value={formData.website}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      placeholder="https://yourwebsite.com"
                      className={`w-full px-4 py-3 rounded-lg border ${
                        isEditing 
                          ? 'border-gray-300 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20' 
                          : 'border-gray-200 bg-gray-50'
                      } outline-none transition-colors`}
                    />
                  </div>

                  {/* Cancel Button */}
                  {isEditing && (
                    <div className="pt-4 border-t border-gray-200">
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="w-full px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                      >
                        <X className="w-5 h-5" />
                        Cancel
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
