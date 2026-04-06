import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, 
  Users, 
  Calendar, 
  MessageCircle, 
  CreditCard, 
  User, 
  LogOut, 
  ShoppingCart, 
  Bell, 
  Search, 
  MoreVertical,
  PlayCircle,
  Clock,
  CheckCircle,
  Award,
  ChevronRight,
  LayoutGrid,
  FileQuestion,
  CalendarDays,
  FileBadge,
  Trash2,
  Ticket,
  ArrowRight,
  Menu,
  X,
  Info,
  Monitor
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { publicAPI } from '../services/api';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400';

// My Learning progress (from DB when enrollments/progress API exists; placeholder for now)
const COURSES = {
  inProgress: [
    {
      id: 1,
      title: "ISO 9001:2015 Awareness Training Course",
      instructor: "SF Trainings",
      progress: 65,
      totalLessons: 24,
      completedLessons: 15,
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      category: "Quality Management"
    },
    {
      id: 2,
      title: "ISO 14001:2015 EMS Internal Auditor Course",
      instructor: "SF Trainings",
      progress: 30,
      totalLessons: 12,
      completedLessons: 4,
      thumbnail: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      category: "Environment Management"
    }
  ],
  incomplete: [
    {
      id: 3,
      title: "ESG Management Development Training Program",
      instructor: "SF Trainings",
      progress: 0,
      totalLessons: 45,
      completedLessons: 0,
      thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      category: "ESG"
    },
    {
      id: 4,
      title: "GDPR - EU Data Protection Foundation Course",
      instructor: "SF Trainings",
      progress: 5,
      totalLessons: 30,
      completedLessons: 1,
      thumbnail: "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      category: "Data Protection"
    }
  ],
  completed: [
    {
      id: 5,
      title: "Introduction to ISO Standards",
      instructor: "SF Trainings",
      progress: 100,
      totalLessons: 20,
      completedLessons: 20,
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
      category: "Quality Management",
      completedDate: "Jan 15, 2024"
    }
  ]
};

const Header = ({ cartCount, onCartClick, toggleSidebar, onLogout, onProfileClick }) => (
  <header className="bg-stone-900 border-b border-stone-800 sticky top-0 z-10">
    <div className="px-4 sm:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center flex-1">
        <button 
          onClick={toggleSidebar}
          className="mr-4 p-2 text-stone-400 hover:text-[#b39359] transition-colors rounded-sm hover:bg-stone-800"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center justify-center flex-1">
          <span className="text-sm sm:text-base font-bold text-white serif">
            Sustainable Futures Training
          </span>
          <span className="ml-2 text-[10px] sm:text-xs text-stone-400 uppercase tracking-[0.2em] font-semibold">
            LMS
          </span>
        </div>
      </div>
      <div className="flex items-center space-x-4 sm:space-x-6 flex-1 justify-end">
        <button 
          onClick={onCartClick}
          className="relative p-2 text-stone-400 hover:text-[#b39359] transition-colors rounded-sm hover:bg-stone-800"
        >
          <ShoppingCart className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-[#b39359] rounded-full text-[10px] font-bold text-white flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
        <button className="p-2 text-stone-400 hover:text-[#b39359] transition-colors rounded-sm hover:bg-stone-800">
          <Bell className="w-6 h-6" />
        </button>
        <div 
          onClick={onProfileClick}
          className="w-10 h-10 rounded-sm bg-stone-700 border border-[#b39359]/50 overflow-hidden cursor-pointer hover:border-[#b39359] transition-colors"
        >
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80" alt="Profile" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
    <div className="px-4 sm:px-8 pb-3 border-t border-stone-800">
      <div className="flex items-center text-stone-400 max-w-2xl mx-auto bg-stone-800/50 border border-stone-700 rounded-sm px-3 py-2">
        <Search className="w-5 h-5 text-stone-500 shrink-0" />
        <input 
          type="text" 
          placeholder="Search for courses..." 
          className="ml-3 outline-none text-sm w-full text-stone-200 bg-transparent placeholder-stone-500 focus:text-white"
        />
      </div>
    </div>
  </header>
);

const SidebarItem = ({ icon: Icon, label, active, onClick, hasSubmenu }) => (
  <div 
    onClick={onClick}
    className={`
      flex items-center px-6 py-4 cursor-pointer transition-all duration-200 group relative
      ${active ? 'text-[#b39359] bg-stone-800 border-r-2 border-[#b39359]' : 'text-stone-400 hover:text-stone-200 hover:bg-stone-800/80'}
    `}
  >
    <Icon className={`w-5 h-5 mr-4 shrink-0 ${active ? 'text-[#b39359]' : ''}`} />
    <span className="font-medium text-sm">{label}</span>
    {hasSubmenu && (
      <ChevronRight className={`ml-auto w-4 h-4 transition-transform shrink-0 ${active ? 'rotate-90' : ''}`} />
    )}
  </div>
);

const ProgressBar = ({ progress }) => (
  <div className="w-full bg-stone-200 rounded-full h-2 mt-4 overflow-hidden">
    <div 
      className="bg-[#b39359] h-2 rounded-full transition-all duration-500" 
      style={{ width: `${progress}%` }}
    />
  </div>
);

const CourseCard = ({ course, status }) => (
  <div className="bg-white rounded-sm p-4 shadow-sm hover:shadow-lg transition-all border border-stone-200 group">
    <div className="relative rounded-sm overflow-hidden h-40 mb-4 border border-stone-100">
      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
      <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-sm border border-[#b39359]/40">
        {course.category}
      </span>
      {status === 'completed' && (
        <div className="absolute inset-0 bg-stone-900/50 flex items-center justify-center">
          <Award className="w-12 h-12 text-[#b39359]" />
        </div>
      )}
    </div>
    <div className="flex justify-between items-start mb-2">
      <h3 className="font-bold text-stone-900 text-lg leading-tight line-clamp-2 serif">{course.title}</h3>
      <button className="text-stone-400 hover:text-stone-600 rounded-sm p-1">
        <MoreVertical className="w-4 h-4" />
      </button>
    </div>
    <p className="text-sm text-stone-500 mb-4">by {course.instructor}</p>
    {status === 'inProgress' && (
      <div>
        <div className="flex justify-between text-xs font-semibold mb-1">
          <span className="text-stone-500">{course.completedLessons}/{course.totalLessons} Lessons</span>
          <span className="text-[#b39359]">{course.progress}%</span>
        </div>
        <ProgressBar progress={course.progress} />
      </div>
    )}
    {status === 'incomplete' && (
      <button className="w-full mt-2 py-2.5 rounded-sm border border-[#b39359] text-[#b39359] font-semibold hover:bg-[#b39359] hover:text-white transition-colors text-xs uppercase tracking-wider">
        Start Course
      </button>
    )}
    {status === 'completed' && (
      <div className="flex items-center text-[#b39359] text-sm font-medium mt-4">
        <CheckCircle className="w-4 h-4 mr-2 shrink-0" />
        Completed on {course.completedDate}
      </div>
    )}
  </div>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeMenu, setActiveMenu] = useState('My Learning');
  const [activeTab, setActiveTab] = useState('In Progress');
  const [cart, setCart] = useState([]);
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedCourseDescription, setSelectedCourseDescription] = useState(null);
  const [courseCategories, setCourseCategories] = useState([]);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login', { replace: true });
      return;
    }
    try {
      const raw = localStorage.getItem('currentUser');
      if (!raw || raw === 'undefined') {
        navigate('/login', { replace: true });
        return;
      }
      const user = JSON.parse(raw);
      if (user && user.role_id === 1) {
        navigate('/admin', { replace: true });
        return;
      }
      setAuthReady(true);
    } catch {
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
      navigate('/login', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    Promise.all([publicAPI.getCategories(), publicAPI.getCourses()])
      .then(([catRes, courseRes]) => {
        const categories = catRes.success ? catRes.data : [];
        const courses = courseRes.success ? courseRes.data : [];
        const built = categories.map((c) => ({
          id: c.id,
          title: c.category_name,
          courses: courses.filter((co) => co.category_id == c.id).map((co) => ({
            id: co.id,
            name: co.course_name,
            image: co.image || DEFAULT_IMAGE,
            price: co.price,
            category: c.category_name,
          })),
        }));
        setCourseCategories(built);
      })
      .catch(() => setCourseCategories([]));
  }, []);

  const ALL_COURSES = useMemo(
    () =>
      courseCategories.flatMap((category) =>
        category.courses.map((course) => ({
          ...course,
          category: category.title,
          price: course.price ?? 99.99,
          instructor: 'SF Trainings',
        }))
      ),
    [courseCategories]
  );

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      // Clear session data
      localStorage.removeItem('authToken');
      localStorage.removeItem('currentUser');
      navigate('/login');
    }
  };

  const addToCart = (course) => {
    if (!cart.find(item => item.id === course.id)) {
      setCart([...cart, course]);
    }
  };

  const removeFromCart = (courseId) => {
    setCart(cart.filter(item => item.id !== courseId));
    if (cart.length <= 1) setDiscount(0);
  };

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'PASTRY20') {
      setDiscount(0.20);
    } else {
      setDiscount(0);
      alert('Invalid coupon code');
    }
  };

  const renderMyLearningContent = () => {
    const tabs = ['In Progress', 'Incomplete', 'Completed'];
    
    return (
      <div className="p-4 sm:p-8 max-w-6xl mx-auto">
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500 mb-2">
            <span className="w-8 h-px bg-[#b39359]" />
            My Learning
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2 serif">My Learning</h1>
          <p className="text-stone-500">Track your progress and continue learning.</p>
        </div>

        <div className="flex space-x-6 border-b border-stone-200 mb-8 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-sm font-bold transition-all relative whitespace-nowrap ${
                activeTab === tab 
                  ? 'text-stone-900' 
                  : 'text-stone-500 hover:text-stone-700'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#b39359]" />
              )}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeTab === 'In Progress' && COURSES.inProgress.map(course => (
            <CourseCard key={course.id} course={course} status="inProgress" />
          ))}
          {activeTab === 'Incomplete' && COURSES.incomplete.map(course => (
            <CourseCard key={course.id} course={course} status="incomplete" />
          ))}
          {activeTab === 'Completed' && COURSES.completed.map(course => (
            <CourseCard key={course.id} course={course} status="completed" />
          ))}
        </div>
        
        {((activeTab === 'In Progress' && COURSES.inProgress.length === 0) ||
          (activeTab === 'Incomplete' && COURSES.incomplete.length === 0) ||
          (activeTab === 'Completed' && COURSES.completed.length === 0)) && (
            <div className="flex flex-col items-center justify-center py-20 text-stone-500 border border-stone-200 rounded-sm bg-white">
              <BookOpen className="w-16 h-16 mb-4 text-stone-300" />
              <p className="font-medium">No courses found in this section.</p>
            </div>
        )}
      </div>
    );
  };

  const renderCoursesContent = () => (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500 mb-2">
          <span className="w-8 h-px bg-[#b39359]" />
          Catalogue
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900 mb-2 serif">Explore Courses</h1>
        <p className="text-stone-500">Expand your skills with our premium courses.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ALL_COURSES.map(course => {
          const isInCart = cart.find(c => c.id === course.id);
          return (
            <div key={course.id} className="bg-white rounded-sm p-4 shadow-sm hover:shadow-lg transition-all border border-stone-200 group flex flex-col h-full">
              <div className="relative rounded-sm overflow-hidden min-h-[200px] mb-4 bg-stone-50 border border-stone-100 flex items-center justify-center">
                <img src={course.image} alt={course.name} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300" />
                <span className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-semibold px-2 py-1 rounded-sm border border-[#b39359]/40">
                  {course.category}
                </span>
              </div>
              <div className="mb-2">
                <h3 className="font-bold text-stone-900 text-lg leading-tight line-clamp-2 min-h-[3rem] serif">{course.name}</h3>
              </div>
              <p className="text-sm text-stone-500 mb-4 flex-grow">by {course.instructor}</p>
              <div className="pt-4 border-t border-stone-100 mt-auto space-y-2">
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      const courseWithPrice = { ...course, title: course.name, thumbnail: course.image };
                      isInCart ? setActiveMenu('Cart') : addToCart(courseWithPrice);
                    }}
                    className={`flex-1 px-4 py-2.5 font-bold rounded-sm transition-colors flex items-center justify-center text-xs uppercase tracking-wider border 
                    ${isInCart 
                      ? 'bg-[#b39359] text-white border-[#b39359] hover:bg-[#d4af37]' 
                      : 'bg-[#121212] text-white border-[#121212] hover:bg-stone-800'}`}
                  >
                    <ShoppingCart className="w-4 h-4 mr-2 shrink-0" />
                    {isInCart ? 'In Cart' : 'Add to Cart'}
                  </button>
                  <button 
                    onClick={() => setSelectedCourseDescription(course)}
                    className="px-4 py-2.5 bg-stone-100 text-stone-700 font-semibold rounded-sm border border-stone-200 hover:bg-stone-200 transition-colors flex items-center justify-center text-xs uppercase tracking-wider"
                  >
                    <Info className="w-4 h-4 mr-2 shrink-0" />
                    Description
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedCourseDescription && (
        <div className="fixed inset-0 bg-stone-900/60 flex items-center justify-center z-50 p-4" onClick={() => setSelectedCourseDescription(null)}>
          <div className="bg-white rounded-sm border border-stone-200 max-w-2xl w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl font-bold text-stone-900 serif pr-8">{selectedCourseDescription.name}</h2>
              <button 
                onClick={() => setSelectedCourseDescription(null)}
                className="text-stone-400 hover:text-stone-600 transition-colors rounded-sm p-1"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="mb-6">
              <img src={selectedCourseDescription.image} alt={selectedCourseDescription.name} className="w-full h-64 object-contain rounded-sm bg-stone-50 border border-stone-100 mb-4" />
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-stone-900 mb-2 serif">Course Overview</h3>
                  <p className="text-stone-600 leading-relaxed">
                    This comprehensive training course provides in-depth knowledge and practical skills in {selectedCourseDescription.name.toLowerCase()}. 
                    Designed for professionals seeking to enhance their expertise, this course covers essential concepts, best practices, and real-world applications.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-2 serif">What You'll Learn</h3>
                  <ul className="list-disc list-inside text-stone-600 space-y-1">
                    <li>Fundamental concepts and principles</li>
                    <li>Industry best practices and standards</li>
                    <li>Practical implementation strategies</li>
                    <li>Case studies and real-world examples</li>
                    <li>Assessment and certification preparation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900 mb-2 serif">Course Details</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-stone-500">Category:</span>
                      <span className="ml-2 text-stone-900 font-medium">{selectedCourseDescription.category}</span>
                    </div>
                    <div>
                      <span className="text-stone-500">Instructor:</span>
                      <span className="ml-2 text-stone-900 font-medium">{selectedCourseDescription.instructor}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-stone-200">
              <button 
                onClick={() => {
                  const courseWithPrice = { ...selectedCourseDescription, title: selectedCourseDescription.name, thumbnail: selectedCourseDescription.image };
                  addToCart(courseWithPrice);
                  setSelectedCourseDescription(null);
                }}
                className="flex-1 px-6 py-3 bg-[#b39359] text-white font-bold rounded-sm hover:bg-[#d4af37] transition-colors flex items-center justify-center text-xs uppercase tracking-wider"
              >
                <ShoppingCart className="w-5 h-5 mr-2 shrink-0" />
                Add to Cart
              </button>
              <button 
                onClick={() => setSelectedCourseDescription(null)}
                className="px-6 py-3 bg-stone-100 text-stone-700 font-semibold rounded-sm border border-stone-200 hover:bg-stone-200 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const renderCartContent = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    const discountAmount = subtotal * discount;
    const total = subtotal - discountAmount;

    if (cart.length === 0) {
      return (
        <div className="p-8 flex flex-col items-center justify-center h-[80vh] bg-white border border-stone-200 rounded-sm max-w-xl mx-auto">
          <ShoppingCart className="w-24 h-24 text-stone-300 mb-6" />
          <h2 className="text-2xl font-bold text-stone-900 mb-2 serif">Your Cart is Empty</h2>
          <p className="text-stone-500 mb-8">Looks like you haven't enrolled in any courses yet.</p>
          <button 
            onClick={() => setActiveMenu('Courses')}
            className="px-6 py-3 bg-[#121212] text-white font-bold rounded-sm hover:bg-[#b39359] transition-colors flex items-center text-xs uppercase tracking-wider"
          >
            Browse Courses
          </button>
        </div>
      );
    }

    return (
      <div className="p-4 sm:p-8 max-w-5xl mx-auto">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500 mb-2">
          <span className="w-8 h-px bg-[#b39359]" />
          Checkout
        </div>
        <h1 className="text-3xl font-bold text-stone-900 mb-8 serif">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-sm border border-stone-200 flex items-center gap-4 shadow-sm">
                <div className="w-24 h-24 flex-shrink-0 rounded-sm overflow-hidden border border-stone-100">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-stone-900 mb-1 serif">{item.title}</h3>
                  <p className="text-sm text-stone-500 mb-2">by {item.instructor}</p>
                  <span className="text-[#b39359] text-[10px] font-bold uppercase tracking-wider bg-stone-100 px-2 py-0.5 rounded-sm">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <span className="text-xl font-bold text-stone-900">${item.price}</span>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-stone-400 hover:text-red-600 transition-colors p-2 hover:bg-red-50 rounded-sm"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="w-full lg:w-96 space-y-6">
            <div className="bg-white p-6 rounded-sm border border-stone-200 shadow-sm">
              <h3 className="font-bold text-stone-900 mb-4 flex items-center serif">
                <Ticket className="w-5 h-5 mr-2 text-[#b39359]" />
                Apply Coupon
              </h3>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Enter code"
                  className="flex-1 bg-stone-50 border border-stone-200 rounded-sm px-4 py-2 outline-none focus:border-[#b39359] text-sm"
                />
                <button 
                  onClick={handleApplyCoupon}
                  className="bg-[#121212] text-white px-4 py-2 rounded-sm font-bold text-sm hover:bg-stone-800 transition-colors"
                >
                  Apply
                </button>
              </div>
              {discount > 0 && (
                <div className="mt-2 text-[#b39359] text-xs font-medium flex items-center">
                  <CheckCircle className="w-3 h-3 mr-1 shrink-0" /> Coupon applied successfully!
                </div>
              )}
            </div>

            <div className="bg-stone-900 text-white p-8 rounded-sm border border-stone-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#b39359] blur-[80px] opacity-20 rounded-full pointer-events-none" />
              <h3 className="text-xl font-bold mb-6 serif">Order Summary</h3>
              <div className="space-y-3 mb-6 text-stone-400 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal ({cart.length} items)</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span className="text-[#b39359]">-${discountAmount.toFixed(2)}</span>
                </div>
                <div className="h-px bg-stone-700 my-4" />
                <div className="flex justify-between text-lg font-bold text-white">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
              <button className="w-full bg-[#b39359] text-white font-bold py-4 rounded-sm hover:bg-[#d4af37] transition-colors flex items-center justify-center group text-xs uppercase tracking-wider">
                Proceed to Checkout
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform shrink-0" />
              </button>
              <p className="text-center text-xs text-stone-500 mt-4">
                Secure checkout powered by Stripe
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderPlaceholder = (title) => (
    <div className="p-8 flex flex-col items-center justify-center h-[calc(100vh-4rem)] text-stone-500 bg-white border border-stone-200 rounded-sm max-w-xl mx-auto">
      <div className="w-24 h-24 bg-stone-100 rounded-sm flex items-center justify-center mb-6 border border-stone-200">
        <div className="w-12 h-12 border-2 border-[#b39359] rounded-sm animate-pulse" />
      </div>
      <h2 className="text-2xl font-bold text-stone-900 mb-2 serif">{title}</h2>
      <p className="font-medium">This section is under construction.</p>
    </div>
  );

  const renderContent = () => {
    switch (activeMenu) {
      case 'Courses': 
        return renderCoursesContent();
      case 'E-Learning':
        return renderPlaceholder('E-Learning');
      case 'Cart': 
        return renderCartContent();
      case 'My Learning': 
        return renderMyLearningContent();
      case 'Quizzes/Assessment':
      case 'Certificates':
      case 'Workshops':
      case 'Upcoming Events':
      case 'Calendar':
      case 'Community':
      case 'Subscription':
      case 'Profile':
      default: 
        return renderPlaceholder(activeMenu);
    }
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-[#faf9f6] flex flex-col items-center justify-center gap-4 px-6 text-stone-600 text-sm">
        <div className="w-8 h-8 border-2 border-[#b39359] border-t-transparent rounded-full animate-spin" aria-hidden />
        <p>Loading…</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen font-sans overflow-hidden" style={{ backgroundColor: '#faf9f6' }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap'); .serif { font-family: 'Playfair Display', serif; }`}</style>
      <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`
          bg-stone-900 text-white flex flex-col flex-shrink-0 shadow-xl border-r border-stone-800 relative overflow-hidden transition-all duration-300 ease-in-out
          ${isSidebarOpen ? 'w-64' : 'w-0'}
        `}
      >
        <div className="w-64 flex flex-col h-full">
          <div className="absolute top-0 left-0 w-full h-0.5 bg-[#b39359]/60" />
          <div className="h-20 flex items-center justify-center px-8 border-b border-stone-800 flex-shrink-0">
            <div className="w-14 h-14 rounded-sm bg-stone-800 flex items-center justify-center p-2 border border-[#b39359]/50">
              <img src="/sft-logo.png" alt="Sustainable Futures Training Logo" className="w-full h-full object-contain" />
            </div>
          </div>

          {/* Menu */}
          <nav className="flex-1 py-8 space-y-2 overflow-y-auto w-64">
            <SidebarItem 
              icon={LayoutGrid} 
              label="Courses" 
              active={activeMenu === 'Courses'} 
              onClick={() => setActiveMenu('Courses')}
            />
            <SidebarItem 
              icon={Monitor} 
              label="E-Learning" 
              active={activeMenu === 'E-Learning'} 
              onClick={() => setActiveMenu('E-Learning')}
            />
            <SidebarItem 
              icon={BookOpen} 
              label="My Learning" 
              active={activeMenu === 'My Learning'} 
              onClick={() => setActiveMenu('My Learning')}
              hasSubmenu={true}
            />
            
            <SidebarItem 
              icon={FileQuestion} 
              label="Quizzes/Assessment" 
              active={activeMenu === 'Quizzes/Assessment'} 
              onClick={() => setActiveMenu('Quizzes/Assessment')}
            />

            <SidebarItem 
              icon={Award} 
              label="Certificates" 
              active={activeMenu === 'Certificates'} 
              onClick={() => setActiveMenu('Certificates')}
            />

            <SidebarItem 
              icon={Users} 
              label="Workshops" 
              active={activeMenu === 'Workshops'} 
              onClick={() => setActiveMenu('Workshops')}
            />

            <SidebarItem 
              icon={CalendarDays} 
              label="Upcoming Events" 
              active={activeMenu === 'Upcoming Events'} 
              onClick={() => setActiveMenu('Upcoming Events')}
            />

            <SidebarItem 
              icon={Calendar} 
              label="Calendar" 
              active={activeMenu === 'Calendar'} 
              onClick={() => setActiveMenu('Calendar')}
            />
            <SidebarItem 
              icon={MessageCircle} 
              label="Community" 
              active={activeMenu === 'Community'} 
              onClick={() => setActiveMenu('Community')}
            />
            <SidebarItem 
              icon={CreditCard} 
              label="Subscription" 
              active={activeMenu === 'Subscription'} 
              onClick={() => setActiveMenu('Subscription')}
            />
            <SidebarItem 
              icon={User} 
              label="Profile" 
              active={activeMenu === 'Profile'} 
              onClick={() => setActiveMenu('Profile')}
            />
          </nav>

          <div className="p-4 border-t border-stone-800 flex-shrink-0 w-64">
            <button 
              onClick={handleLogout}
              className="flex items-center text-stone-400 hover:text-[#b39359] transition-colors w-full px-4 py-2 hover:bg-stone-800 rounded-sm"
            >
              <LogOut className="w-5 h-5 mr-4 shrink-0" />
              <span className="font-medium text-sm">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Header 
          cartCount={cart.length} 
          onCartClick={() => setActiveMenu('Cart')} 
          toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          onProfileClick={() => navigate('/profile')}
        />
        
        <div className="flex-1 overflow-y-auto">
          {renderContent()}
        </div>
      </main>
      </div>
    </div>
  );
}
