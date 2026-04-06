import React, { useState, useEffect, useRef, useCallback, Children, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { publicAPI } from '../services/api';
import { Menu, X, CheckCircle, Award, Clock, BarChart2, BookOpen, Smartphone, BarChart3, BrainCircuit, Download, BellRing, LayoutDashboard, ChevronDown, Search, Globe, GraduationCap, Monitor, Users, PhoneCall, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ========================================
   Stepper Component for How It Works
   ========================================
*/

const stepperCssStyles = `
.outer-container {
  display: flex;
  min-height: 100%;
  flex: 1 1 0%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  width: 100%;
}

.step-circle-container {
  margin-left: auto;
  margin-right: auto;
  width: 100%;
  max-width: 32rem;
  border-radius: 1.5rem;
  box-shadow:
    0 20px 25px -5px rgba(0, 0, 0, 0.1),
    0 10px 10px -5px rgba(0, 0, 0, 0.04);
  background-color: #18181b;
  border: 1px solid #333;
  display: flex;
  flex-direction: column;
}

@media (min-width: 640px) {
  .step-circle-container {
    border-radius: 2rem;
  }
}

.step-indicator-row {
  display: flex;
  width: 100%;
  align-items: center;
  padding: 1.5rem 1rem;
}

@media (min-width: 640px) {
  .step-indicator-row {
    padding: 2rem;
  }
}

.step-content-default {
  position: relative;
  overflow: hidden;
  color: #e4e4e7;
  width: 100%;
}

.step-default {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
}

@media (min-width: 640px) {
  .step-default {
    padding-left: 2rem;
    padding-right: 2rem;
  }
}

.footer-container {
  padding-left: 1.5rem;
  padding-right: 1.5rem;
  padding-bottom: 1.5rem;
  width: 100%;
}

@media (min-width: 640px) {
  .footer-container {
    padding-left: 2rem;
    padding-right: 2rem;
    padding-bottom: 2rem;
  }
}

.footer-nav {
  margin-top: 1.5rem;
  display: flex;
}

@media (min-width: 640px) {
  .footer-nav {
     margin-top: 2.5rem;
  }
}

.footer-nav.spread {
  justify-content: space-between;
}

.footer-nav.end {
  justify-content: flex-end;
}

.back-button {
  transition: all 350ms;
  border-radius: 0.25rem;
  padding: 0.25rem 0.5rem;
  color: #a1a1aa;
  cursor: pointer;
  background: transparent;
  border: none;
  font-size: 0.875rem;
}

.back-button:hover {
  color: #e4e4e7;
}

.back-button.inactive {
  pointer-events: none;
  opacity: 0.5;
  color: #52525b;
}

.next-button {
  transition: all 350ms;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background-color: #b39359;
  color: #fff;
  font-weight: 500;
  letter-spacing: -0.025em;
  padding: 0.375rem 0.875rem;
  cursor: pointer;
  border: none;
  font-size: 0.875rem;
}

.next-button:hover {
  background-color: #d4af37;
}

.next-button:active {
  background-color: #a0824d;
}

.step-indicator {
  position: relative;
  cursor: pointer;
  outline: none;
}

.step-indicator-inner {
  display: flex;
  height: 2rem;
  width: 2rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  font-weight: 600;
}

.active-dot {
  height: 0.75rem;
  width: 0.75rem;
  border-radius: 9999px;
  background-color: #fff;
}

.step-number {
  font-size: 0.875rem;
}

.step-connector {
  position: relative;
  margin-left: 0.5rem;
  margin-right: 0.5rem;
  height: 0.125rem;
  flex: 1;
  overflow: hidden;
  border-radius: 0.25rem;
  background-color: #27272a;
}

.step-connector-inner {
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
}

.check-icon {
  height: 1rem;
  width: 1rem;
  color: #fff;
}
`;

function Stepper({
  children,
  initialStep = 1,
  onStepChange = () => {},
  onFinalStepCompleted = () => {},
  stepCircleContainerClassName = '',
  stepContainerClassName = '',
  contentClassName = '',
  footerClassName = '',
  backButtonProps = {},
  nextButtonProps = {},
  backButtonText = 'Back',
  nextButtonText = 'Continue',
  completeButtonText = 'Complete',
  disableStepIndicators = false,
  renderStepIndicator,
  ...rest
}) {
  const [currentStep, setCurrentStep] = useState(initialStep);
  const [direction, setDirection] = useState(0);
  const stepsArray = Children.toArray(children);
  const totalSteps = stepsArray.length;
  const isCompleted = currentStep > totalSteps;
  const isLastStep = currentStep === totalSteps;

  const updateStep = (newStep) => {
    setCurrentStep(newStep);
    if (newStep > totalSteps) {
      onFinalStepCompleted();
    } else {
      onStepChange(newStep);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setDirection(-1);
      updateStep(currentStep - 1);
    }
  };

  const handleNext = () => {
    if (!isLastStep) {
      setDirection(1);
      updateStep(currentStep + 1);
    }
  };

  const handleComplete = () => {
    setDirection(1);
    updateStep(totalSteps + 1);
  };

  return (
    <div className="outer-container" {...rest}>
       <style>{stepperCssStyles}</style>
      <div className={`step-circle-container ${stepCircleContainerClassName}`}>
        <div className={`step-indicator-row ${stepContainerClassName}`}>
          {stepsArray.map((_, index) => {
            const stepNumber = index + 1;
            const isNotLastStep = index < totalSteps - 1;
            return (
              <React.Fragment key={stepNumber}>
                {renderStepIndicator ? (
                  renderStepIndicator({
                    step: stepNumber,
                    currentStep,
                    onStepClick: (clicked) => {
                      setDirection(clicked > currentStep ? 1 : -1);
                      updateStep(clicked);
                    }
                  })
                ) : (
                  <StepIndicator
                    step={stepNumber}
                    disableStepIndicators={disableStepIndicators}
                    currentStep={currentStep}
                    onClickStep={(clicked) => {
                      setDirection(clicked > currentStep ? 1 : -1);
                      updateStep(clicked);
                    }}
                  />
                )}
                {isNotLastStep && <StepConnector isComplete={currentStep > stepNumber} />}
              </React.Fragment>
            );
          })}
        </div>
        <StepContentWrapper
          isCompleted={isCompleted}
          currentStep={currentStep}
          direction={direction}
          className={`step-content-default ${contentClassName}`}
        >
          {stepsArray[currentStep - 1]}
        </StepContentWrapper>
        {!isCompleted && (
          <div className={`footer-container ${footerClassName}`}>
            <div className={`footer-nav ${currentStep !== 1 ? 'spread' : 'end'}`}>
              {currentStep !== 1 && (
                <button
                  onClick={handleBack}
                  className={`back-button ${currentStep === 1 ? 'inactive' : ''}`}
                  {...backButtonProps}
                >
                  {backButtonText}
                </button>
              )}
              <button
                onClick={isLastStep ? handleComplete : handleNext}
                className="next-button"
                {...nextButtonProps}
              >
                {isLastStep ? completeButtonText : nextButtonText}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StepContentWrapper({ isCompleted, currentStep, direction, children, className }) {
  const [parentHeight, setParentHeight] = useState(0);

  return (
    <motion.div
      className={className}
      style={{ position: 'relative', overflow: 'hidden' }}
      animate={{ height: isCompleted ? 0 : parentHeight }}
      transition={{ type: 'spring', duration: 0.4 }}
    >
      <AnimatePresence initial={false} mode="sync" custom={direction}>
        {!isCompleted && (
          <SlideTransition key={currentStep} direction={direction} onHeightReady={(h) => setParentHeight(h)}>
            {children}
          </SlideTransition>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function SlideTransition({ children, direction, onHeightReady }) {
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    if (containerRef.current) onHeightReady(containerRef.current.offsetHeight);
  }, [children, onHeightReady]);

  return (
    <motion.div
      ref={containerRef}
      custom={direction}
      variants={stepVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.4 }}
      style={{ position: 'absolute', left: 0, right: 0, top: 0 }}
    >
      {children}
    </motion.div>
  );
}

const stepVariants = {
  enter: (dir) => ({
    x: dir >= 0 ? '-100%' : '100%',
    opacity: 0
  }),
  center: {
    x: '0%',
    opacity: 1
  },
  exit: (dir) => ({
    x: dir >= 0 ? '50%' : '-50%',
    opacity: 0
  })
};

function Step({ children }) {
  return <div className="step-default">{children}</div>;
}

function StepIndicator({ step, currentStep, onClickStep, disableStepIndicators }) {
  const status = currentStep === step ? 'active' : currentStep < step ? 'inactive' : 'complete';

  const handleClick = () => {
    if (step !== currentStep && !disableStepIndicators) onClickStep(step);
  };

  return (
    <motion.div onClick={handleClick} className="step-indicator" animate={status} initial={false}>
      <motion.div
        variants={{
          inactive: { scale: 1, backgroundColor: '#27272a', color: '#a1a1aa' },
          active: { scale: 1, backgroundColor: '#b39359', color: '#fff' },
          complete: { scale: 1, backgroundColor: '#b39359', color: '#fff' }
        }}
        transition={{ duration: 0.3 }}
        className="step-indicator-inner"
      >
        {status === 'complete' ? (
          <CheckIcon className="check-icon" />
        ) : status === 'active' ? (
          <div className="active-dot" />
        ) : (
          <span className="step-number">{step}</span>
        )}
      </motion.div>
    </motion.div>
  );
}

function StepConnector({ isComplete }) {
  const lineVariants = {
    incomplete: { width: 0, backgroundColor: 'transparent' },
    complete: { width: '100%', backgroundColor: '#b39359' }
  };

  return (
    <div className="step-connector">
      <motion.div
        className="step-connector-inner"
        variants={lineVariants}
        initial={false}
        animate={isComplete ? 'complete' : 'incomplete'}
        transition={{ duration: 0.4 }}
      />
    </div>
  );
}

function CheckIcon(props) {
  return (
    <svg {...props} fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24">
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay: 0.1, type: 'tween', ease: 'easeOut', duration: 0.3 }}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}

/* ========================================
   Courses Section Component (data from database via API)
   ========================================
*/

const DEFAULT_COURSE_IMAGE = 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400';

function CoursesSection({ courseCategories = [] }) {
  const [selectedCategory, setSelectedCategory] = useState(courseCategories[0]?.id ?? null);

  const handleCategoryClick = (categoryId) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const selectedCategoryData = selectedCategory 
    ? courseCategories.find(cat => cat.id === selectedCategory)
    : null;

  // When categories load from API, select first if none selected
  useEffect(() => {
    if (courseCategories.length && selectedCategory === null) setSelectedCategory(courseCategories[0].id);
  }, [courseCategories, selectedCategory]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
        {courseCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleCategoryClick(category.id)}
            className={`px-4 py-2.5 rounded-sm font-semibold text-xs md:text-sm transition-all uppercase tracking-wider ${
              selectedCategory === category.id
                ? 'bg-[#b39359] text-white shadow-lg scale-105'
                : 'bg-white text-stone-800 border border-stone-200 hover:border-[#b39359] hover:text-[#b39359]'
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {selectedCategoryData && (
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="mb-4">
              <h3 className="text-2xl md:text-3xl font-bold text-stone-900 mb-2 serif">
                {selectedCategoryData.title} Courses
              </h3>
              <p className="text-stone-500 text-sm">
                {selectedCategoryData.courses.length} course{selectedCategoryData.courses.length !== 1 ? 's' : ''} available
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 md:gap-8">
              {selectedCategoryData.courses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-sm border border-stone-100 overflow-hidden hover:shadow-xl transition-all group card-hover flex flex-col h-full"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-50 flex items-center justify-center shrink-0">
                    <img
                      src={course.image || DEFAULT_COURSE_IMAGE}
                      alt={course.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col flex-1 min-h-0">
                    <h4 className="text-stone-900 font-semibold text-base md:text-lg mb-4 line-clamp-2 min-h-[3.5rem] leading-tight">
                      {course.name}
                    </h4>
                    <a 
                      href="/login?mode=register" 
                      className="w-full py-3 bg-[#121212] hover:bg-[#b39359] text-white font-bold text-xs uppercase tracking-widest rounded-sm transition-all inline-block text-center mt-auto"
                    >
                      Enrol Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!selectedCategoryData && courseCategories.length === 0 && (
        <div className="text-center py-12">
          <p className="text-stone-500 text-lg">
            Loading courses from database…
          </p>
        </div>
      )}
      {!selectedCategoryData && courseCategories.length > 0 && (
        <div className="text-center py-12">
          <p className="text-stone-500 text-lg">
            Select a category above to view available courses
          </p>
        </div>
      )}
    </div>
  );
}

/* ========================================
   How It Works Stepper Component
   ========================================
*/

function HowItWorksStepper() {
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <div className="w-full flex flex-col items-center justify-center">
      <div className="w-full max-w-2xl">
        {isCompleted ? (
           <div className="text-center p-6 md:p-10 bg-white border border-stone-200 rounded-sm">
             <h2 className="text-2xl font-bold text-stone-900 mb-4 serif">You're All Set!</h2>
             <p className="text-stone-500 mb-6">You now know how to navigate the platform.</p>
             <button
                onClick={() => setIsCompleted(false)}
                className="px-4 py-2 bg-[#b39359] hover:bg-[#d4af37] rounded-sm text-white font-medium transition-colors"
             >
               View Steps Again
             </button>
           </div>
        ) : (
          <Stepper
            initialStep={1}
            onStepChange={(step) => {
              console.log("Current step:", step);
            }}
            onFinalStepCompleted={() => {
              console.log("All steps completed!");
              setIsCompleted(true);
            }}
            backButtonText="Previous"
            nextButtonText="Next"
            completeButtonText="Finish"
          >
            <Step>
              <h2 className="text-xl font-bold text-stone-900 mb-2 serif">Create Profile</h2>
              <div className="mb-4 text-[#b39359] text-xs uppercase font-bold tracking-wider">Step 1: Register</div>
              <div className="relative w-full h-48 bg-stone-100 rounded-sm mb-6 overflow-hidden border border-stone-200 group">
                 <img
                    src="https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&w=800&q=80"
                    alt="Register"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                 />
              </div>
              <p className="text-stone-600 leading-relaxed text-sm">
                Register with your email and create your learner profile. This will be your central hub for all your learning activities.
              </p>
            </Step>

            <Step>
              <h2 className="text-xl font-bold text-stone-900 mb-2 serif">Select Course</h2>
              <div className="mb-4 text-[#b39359] text-xs uppercase font-bold tracking-wider">Step 2: Enroll</div>
              <div className="relative w-full h-48 bg-stone-100 rounded-sm mb-6 overflow-hidden border border-stone-200 group">
                 <img
                    src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80"
                    alt="Select Course"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                 />
              </div>
              <p className="text-stone-600 leading-relaxed text-sm">
                Choose a course from the catalog and enroll. Browse through our extensive library to find the perfect match for your goals.
              </p>
            </Step>

            <Step>
              <h2 className="text-xl font-bold text-stone-900 mb-2 serif">Start Learning</h2>
              <div className="mb-4 text-[#b39359] text-xs uppercase font-bold tracking-wider">Step 3: Study</div>
              <div className="relative w-full h-48 bg-stone-100 rounded-sm mb-6 overflow-hidden border border-stone-200 group">
                 <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
                    alt="Start Learning"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                 />
              </div>
              <p className="text-stone-600 leading-relaxed text-sm">
                Learn module-by-module with videos, notes, and quizzes. Track your progress as you master new skills.
              </p>
            </Step>

            <Step>
              <h2 className="text-xl font-bold text-stone-900 mb-2 serif">Get Certified</h2>
              <div className="mb-4 text-[#b39359] text-xs uppercase font-bold tracking-wider">Step 4: Finish</div>
              <div className="relative w-full h-48 bg-stone-100 rounded-sm mb-6 overflow-hidden border border-stone-200 group">
                 <img
                    src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=800&q=80"
                    alt="Get Certified"
                    className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                 />
              </div>
              <p className="text-stone-600 leading-relaxed text-sm">
                Complete the assessment and receive your certificate (as applicable). Showcase your achievement to the world!
              </p>
            </Step>
          </Stepper>
        )}
      </div>
    </div>
  );
}

/* ========================================
   Main Page Component
   ========================================
*/

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [courseCategories, setCourseCategories] = useState([]);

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
            image: co.image || DEFAULT_COURSE_IMAGE,
          })),
        }));
        setCourseCategories(built);
      })
      .catch(() => setCourseCategories([]));
  }, []);

  return (
    <div className="min-h-screen antialiased" style={{ fontFamily: "'Inter', sans-serif", backgroundColor: '#faf9f6', color: '#121212' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@300;400;500;600&display=swap');
        @import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');
        
        .serif { font-family: 'Playfair Display', serif; }

        .premium-gradient {
          background: linear-gradient(135deg, #ffffff 0%, #faf9f6 50%, #f2f1ed 100%);
        }

        .hexagon {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          transition: transform 0.3s ease, background-color 0.3s ease;
        }

        .hexagon:hover {
          transform: scale(1.05);
        }

        .nav-item:hover {
          border-bottom: 2px solid #b39359;
        }

        .card-hover:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px -10px rgba(0,0,0,0.1);
        }
      `}</style>

      {/* Top Navigation Bar */}
      <nav className="bg-[#121212] text-white px-4 py-3 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3 bg-white p-1.5 rounded-sm">
              <img src="https://www.sftrainings.org/wp-content/uploads/2024/01/cropped-SF-Training-Final-Logo-1080-2.png" 
                   alt="SF Training" className="h-8 w-auto" />
            </div>
            <div className="hidden md:flex space-x-6 text-[13px] font-medium tracking-wide uppercase">
              <a href="#courses" className="nav-item pb-1">Academy</a>
              <a href="#features" className="nav-item pb-1">Subscribed</a>
              <a href="#courses" className="nav-item pb-1">Catalogue <ChevronDown className="inline text-[10px] ml-1" /></a>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="hidden lg:flex items-center bg-stone-900 rounded-sm px-3 py-1.5 border border-stone-800 w-80">
              <Search className="text-stone-500 mr-2 text-xs" size={14} />
              <input type="text" placeholder="Search curriculum..." className="bg-transparent text-xs focus:outline-none w-full text-stone-300" />
            </div>
            <div className="hidden lg:flex items-center space-x-6 text-[12px] font-bold tracking-widest uppercase">
              <a href="#support" className="hover:text-[#b39359]">Support</a>
              <a href="/login?mode=login" className="hover:text-[#b39359]">Login</a>
              <a href="/login?mode=register" className="bg-[#b39359] text-white px-5 py-2 rounded-sm hover:bg-[#d4af37] transition-colors">
                Enrol
              </a>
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
              <a href="#courses" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Academy</a>
              <a href="#features" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Subscribed</a>
              <a href="#courses" className="block px-4 py-3 rounded-sm text-sm font-medium text-white hover:bg-stone-800">Catalogue</a>
              <div className="mt-6 pt-4 border-t border-stone-800 grid grid-cols-1 gap-3 px-2">
                <a href="#support" className="w-full py-3 text-white font-bold border border-stone-700 bg-stone-800 rounded-sm hover:bg-stone-700 text-center text-xs uppercase tracking-widest">Support</a>
                <a href="/login?mode=login" className="w-full py-3 text-white font-bold border border-stone-700 bg-stone-800 rounded-sm hover:bg-stone-700 text-center text-xs uppercase tracking-widest">Login</a>
                <a href="/login?mode=register" className="w-full py-3 bg-[#b39359] text-white font-bold rounded-sm hover:bg-[#d4af37] text-center text-xs uppercase tracking-widest">Enrol</a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Golden Accent Banner */}
      <div className="bg-[#b39359] text-white text-center py-1.5 px-4 text-[11px] uppercase tracking-[0.2em] font-bold">
        Discover the new standard in AI excellence. Explore our latest fellowships.
      </div>

      {/* Hero Section */}
      <header className="relative py-14 md:py-20 lg:py-24 border-b border-stone-100 overflow-hidden min-h-[520px] md:min-h-[600px] lg:min-h-[680px] flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/bk.jpg)',
          }}
        >
          {/* Dark Overlay for Text Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-stone-900/85 via-stone-900/75 to-stone-900/60"></div>
          
          {/* Additional Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent"></div>
        </div>

        {/* Content Overlay */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full flex items-center justify-center">
          <div className="max-w-4xl w-full text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="h-px w-8 bg-[#b39359]"></div>
              <span className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#b39359] bg-white/10 backdrop-blur-sm px-3 py-1 rounded-sm border border-[#b39359]/30">
                Sustainable Futures Training
              </span>
              <div className="h-px w-8 bg-[#b39359]"></div>
            </div>

            {/* Main Heading */}
            <div className="space-y-3 md:space-y-4 mb-6">
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-[1.1] serif font-bold tracking-tight drop-shadow-lg">
                Welcome to the <br className="hidden sm:block" />
                <span className="text-[#b39359] font-light italic text-3xl sm:text-4xl md:text-5xl lg:text-6xl">Learning Management System</span>
                <br className="hidden sm:block" />
                <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white/90">of Sustainable Futures Training</span>
              </h1>
              <div className="h-px w-20 bg-[#b39359] mx-auto"></div>
            </div>

            {/* Description */}
            <p className="text-white/90 max-w-3xl mx-auto leading-relaxed font-light text-base md:text-lg lg:text-xl mb-8 drop-shadow-md">
              Upgrade your skills with Sustainable Futures Training's online Learning Management System (LMS) built for professionals who want practical, job-ready knowledge in ISO standards, sustainability, food safety, privacy, and compliance. Choose a course, learn at your pace, track your progress, and earn a certificate—all from one platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-8 justify-center">
              <button 
                onClick={() => {
                  const coursesSection = document.getElementById('courses');
                  if (coursesSection) {
                    coursesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
                className="group bg-[#b39359] text-white px-10 py-4 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all duration-300 shadow-lg hover:shadow-2xl hover:shadow-[#b39359]/50 transform hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-2">
                  Get Started
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </button>
              <a 
                href="/login?mode=register" 
                className="group bg-white/95 backdrop-blur-sm text-stone-800 px-10 py-4 rounded-sm font-bold text-xs uppercase tracking-[0.2em] border-2 border-white/50 hover:border-[#b39359] hover:text-[#b39359] transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Create Account
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 pt-6 border-t border-white/20">
              <div className="flex items-center gap-2.5 text-sm text-white/90 font-light">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b39359]"></div>
                <span>Designed for individuals and corporate teams</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/90 font-light">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b39359]"></div>
                <span>Structured modules</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/90 font-light">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b39359]"></div>
                <span>Quiz-based learning</span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-white/90 font-light">
                <div className="w-1.5 h-1.5 rounded-full bg-[#b39359]"></div>
                <span>Downloadable resources</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Two Main CTAs */}
      <section className="max-w-7xl mx-auto px-6 -mt-10 mb-20 grid md:grid-cols-2 gap-8">
        <div className="bg-[#121212] p-10 rounded-sm text-white relative overflow-hidden group shadow-xl border-l-4 border-[#b39359]">
          <h3 className="text-2xl serif mb-3">Foundations Path</h3>
          <p className="mb-8 text-stone-400 text-sm font-light leading-relaxed">The essential baseline for architects and developers entering the cloud.</p>
          <button className="text-[#b39359] font-bold text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
            Begin Journey →
          </button>
        </div>
        <div className="bg-white p-10 rounded-sm text-stone-900 relative overflow-hidden group shadow-xl border border-stone-100">
          <h3 className="text-2xl serif mb-3">Intelligence Labs</h3>
          <p className="mb-8 text-stone-500 text-sm font-light leading-relaxed">High-fidelity generative AI research and practical implementation training.</p>
          <button className="text-[#b39359] font-bold text-xs uppercase tracking-widest group-hover:translate-x-2 transition-transform">
            Explore Labs →
          </button>
        </div>
      </section>

      {/* Trusted & Accredited Training Provider Section */}
      <section className="bg-stone-50 py-16 md:py-20 border-t border-stone-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 mb-4">
              <div className="h-px w-12 bg-[#b39359]"></div>
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-[#b39359]">
                Accredited & Trusted
              </span>
              <div className="h-px w-12 bg-[#b39359]"></div>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-stone-900 mb-3 serif">
              Trusted & Accredited Training Provider
            </h2>
            <p className="text-lg md:text-xl text-stone-500 font-light">
              Sustainable Futures Training LMS
            </p>
          </div>
          
          {/* Logo Hexagon Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 max-w-5xl mx-auto">
            <div className="flex flex-col items-center group">
              <div className="hexagon w-32 h-36 md:w-40 md:h-44 bg-white flex flex-col items-center justify-center border-2 border-[#b39359] group-hover:border-[#d4af37] transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src="/l1.png" 
                  alt="Accreditation Logo 1" 
                  className="h-16 md:h-20 lg:h-24 object-contain transition-all duration-300"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
            <div className="flex flex-col items-center group">
              <div className="hexagon w-32 h-36 md:w-40 md:h-44 bg-white flex flex-col items-center justify-center border-2 border-[#b39359] group-hover:border-[#d4af37] transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src="/l2.png" 
                  alt="Accreditation Logo 2" 
                  className="h-16 md:h-20 lg:h-24 object-contain transition-all duration-300"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
            <div className="flex flex-col items-center group">
              <div className="hexagon w-32 h-36 md:w-40 md:h-44 bg-white flex flex-col items-center justify-center border-2 border-[#b39359] group-hover:border-[#d4af37] transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src="/l3.png" 
                  alt="Accreditation Logo 3" 
                  className="h-16 md:h-20 lg:h-24 object-contain transition-all duration-300"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
            <div className="flex flex-col items-center group">
              <div className="hexagon w-32 h-36 md:w-40 md:h-44 bg-white flex flex-col items-center justify-center border-2 border-[#b39359] group-hover:border-[#d4af37] transition-all duration-300 shadow-sm group-hover:shadow-xl group-hover:scale-105">
                <img 
                  src="/l4.png" 
                  alt="Accreditation Logo 4" 
                  className="h-16 md:h-20 lg:h-24 object-contain transition-all duration-300"
                  onError={(e) => { e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 text-center max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-stone-900 mb-4 serif">
              Our Courses
            </h2>
            <p className="text-stone-500 text-base md:text-lg">
              Explore our comprehensive training programs across various standards and certifications
            </p>
          </div>

          <CoursesSection courseCategories={courseCategories} />
        </div>
      </section>

      {/* Featured (4-Grid) */}
      <section id="features" className="max-w-7xl mx-auto px-6 mb-24">
        <h2 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-400 mb-8 pb-2 border-b border-stone-100">Executive Selection</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-sm card-hover transition-all border border-stone-50">
            <BookOpen className="text-[#b39359] mb-6 text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Study Guides</h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed mb-6">Structured role-based paths for vertical growth.</p>
            <a href="#" className="text-[#b39359] text-[10px] font-bold uppercase tracking-widest">Download</a>
          </div>
          <div className="bg-white p-8 rounded-sm card-hover transition-all border border-stone-50">
            <BarChart3 className="text-[#b39359] mb-6 text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Skill Paths</h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed mb-6">Curated technical depth by industry experts.</p>
            <a href="#" className="text-[#b39359] text-[10px] font-bold uppercase tracking-widest">View Paths</a>
          </div>
          <div className="bg-white p-8 rounded-sm card-hover transition-all border border-stone-50">
            <LayoutDashboard className="text-[#b39359] mb-6 text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">My Academy</h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed mb-6">Personalized dashboard and progress tracking.</p>
            <Link to="/login" className="text-[#b39359] text-[10px] font-bold uppercase tracking-widest">
              Login
            </Link>
          </div>
          <div className="bg-white p-8 rounded-sm card-hover transition-all border border-stone-50">
            <Download className="text-[#b39359] mb-6 text-xl" />
            <h4 className="font-bold text-sm uppercase tracking-wider mb-2">Resources</h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed mb-6">Download templates, checklists, and guides.</p>
            <a href="#" className="text-[#b39359] text-[10px] font-bold uppercase tracking-widest">More</a>
          </div>
        </div>
      </section>

      {/* Why Choose SF Trainings? */}
      <section className="bg-stone-900 py-16 md:py-24 relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }} />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
            {/* Left: Tag, heading, description, graphic */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-white bg-[#b39359] px-4 py-2 rounded-lg">
                  Why Choose Us
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight serif">
                Why Choose <span className="text-[#b39359]">SF Trainings?</span>
              </h2>
              <p className="text-stone-400 text-base md:text-lg font-light leading-relaxed max-w-lg">
                A complete ecosystem designed to streamline your learning journey and maximize retention.
              </p>
              {/* Technology Image */}
              <div className="mt-8 rounded-xl border-2 border-stone-600/50 bg-stone-800/50 p-6 overflow-hidden">
                <img 
                  src="/our-technology.jpg" 
                  alt="Our Technology" 
                  className="w-full h-auto rounded-lg object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="grid grid-cols-4 grid-rows-2 gap-3 p-4"><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div><div class="w-12 h-12 rounded border-2 border-[#b39359]/40 bg-stone-700/50"></div></div>';
                  }}
                />
              </div>
            </div>
            {/* Right: Feature cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
              {[
                { label: 'Accreditation', title: 'Globally Recognized Accreditation', desc: 'Our courses are accredited by Exemplar Global and industry leaders, making your certification valuable worldwide.', icon: Award, iconColor: 'text-[#b39359]' },
                { label: 'Experience', title: 'Experiential "Learning by Doing" Approach', desc: 'We focus on practical, real-world exercises enabling you to apply new skills immediately.', icon: GraduationCap, iconColor: 'text-amber-400' },
                { label: 'Flexibility', title: 'Flexible Learning Modes', desc: 'Online virtual training, in-person classroom programs, customized corporate sessions, and in-house trainings.', icon: Monitor, iconColor: 'text-emerald-400' },
                { label: 'Expertise', title: 'Expert Trainers', desc: 'Learn from industry practitioners with real audit and management systems experience.', icon: Users, iconColor: 'text-[#b39359]' },
                { label: 'Global', title: 'Global Presence', desc: 'Participants and clients from around the world trust us to deliver quality training that advances careers and organizational effectiveness.', icon: Globe, iconColor: 'text-sky-400', span: true },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`bg-stone-800/80 rounded-xl border border-stone-700 p-6 card-hover transition-all hover:border-[#b39359]/50 ${item.span ? 'sm:col-span-2' : ''}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`shrink-0 w-12 h-12 rounded-lg bg-stone-700/80 border border-stone-600 flex items-center justify-center ${item.iconColor}`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 block mb-1">{item.label}</span>
                      <h4 className="text-white font-bold text-base mb-2">{item.title}</h4>
                      <p className="text-stone-400 text-sm font-light leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Learning Experience + Alumni + Next Step */}
      <section className="relative py-16 md:py-24 border-b border-stone-800 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url(/istockphoto-144321303-612x612.jpg)',
          }}
        >
          {/* Dark overlay for black theme */}
          <div className="absolute inset-0 bg-stone-950/85"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            <div className="space-y-6 rounded-sm border border-stone-600/50 bg-stone-900/80 backdrop-blur-md p-6 md:p-8 shadow-lg">
              <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-400">
                <span className="w-10 h-px bg-[#b39359]" />
                Featured Learning Experience
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white serif">
                Learn at <span className="text-[#b39359]">Your Pace</span>
              </h2>

              <p className="text-stone-300 text-base md:text-lg leading-relaxed font-light max-w-xl">
                Explore our interactive e-learning platform with flexible self-paced courses, progress tracking, quizzes, and globally recognized certifications — perfect for professionals with busy schedules.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                {[
                  { title: 'Self-paced modules', desc: 'Learn anytime with structured lessons.' },
                  { title: 'Progress tracking', desc: 'See milestones and stay on course.' },
                  { title: 'Quizzes & practice', desc: 'Reinforce concepts with assessments.' },
                  { title: 'Certification-ready', desc: 'Earn credentials trusted worldwide.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-sm border border-stone-600/50 bg-stone-800/80 backdrop-blur-md p-4 shadow-sm"
                  >
                    <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#b39359]">
                      {item.title}
                    </div>
                    <div className="text-sm text-stone-300 font-light mt-1 leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="rounded-sm border border-stone-600/50 bg-stone-900/80 backdrop-blur-md shadow-xl overflow-hidden">
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs uppercase tracking-[0.25em] font-bold text-stone-400">
                        Platform Preview
                      </div>
                      <div className="text-lg md:text-xl font-bold text-white serif mt-2">
                        Interactive, trackable learning
                      </div>
                    </div>
                    <div className="shrink-0 w-12 h-12 rounded-sm bg-[#b39359] text-white flex items-center justify-center border border-[#b39359]">
                      <BarChart3 className="w-6 h-6" />
                    </div>
                  </div>

                  <div className="mt-6 rounded-sm border border-stone-600/50 bg-stone-800/80 backdrop-blur-md p-5">
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        'ISO 9001',
                        'ISO 14001',
                        'ISO 27001',
                        'ISO 45001',
                        'ISO 22000',
                        'ESG'
                      ].map((courseName, i) => (
                        <div key={i} className="h-10 rounded-sm bg-stone-700/80 border border-stone-600/50 flex items-center justify-center px-2">
                          <span className="text-xs font-medium text-stone-200 truncate w-full text-center">{courseName}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 h-2 rounded-full bg-stone-700 overflow-hidden">
                      <div className="h-full w-[72%] bg-[#b39359]" />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-stone-400 font-light">
                      <span>Course progress</span>
                      <span className="font-medium text-stone-200">72%</span>
                    </div>
                  </div>
                </div>
                <div className="px-6 md:px-8 pb-6 md:pb-8">
                  <div className="rounded-sm bg-stone-900 text-white p-5 border border-stone-700">
                    <div className="flex items-center justify-between">
                      <div className="text-xs uppercase tracking-[0.25em] font-bold text-stone-400">
                        Quiz checkpoint
                      </div>
                      <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-[#b39359]">
                        Practice
                      </span>
                    </div>
                    <div className="mt-2 text-sm text-stone-200 font-light">
                      Validate knowledge with short quizzes and scenario questions.
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-[#b39359]/10 blur-2xl" />
              <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-stone-900/10 blur-2xl" />
            </div>
          </div>

          {/* Alumni */}
          <div className="mt-16 md:mt-20">
            <div className="flex items-end justify-between gap-6 flex-wrap">
              <div>
                <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-stone-400">
                  Hear From Our Alumni
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-stone-900 serif mt-2">
                  Hear what our learners say
                </h3>
              </div>
              <div className="text-sm text-stone-500 font-light max-w-xl">
                Our students succeed — from quality auditors to management systems leaders across industries.
              </div>
            </div>

            {/* Highlight callout (separate section) */}
            <div className="mt-8 rounded-sm border border-stone-200 bg-gradient-to-br from-white via-stone-50 to-white p-6 md:p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-[0.08]" style={{
                backgroundImage: `radial-gradient(circle at 20% 20%, rgba(179,147,89,0.6) 0, transparent 40%), radial-gradient(circle at 80% 30%, rgba(212,175,55,0.35) 0, transparent 45%)`,
              }} />
              <div className="relative z-10 flex items-start md:items-center justify-between gap-6 flex-col md:flex-row">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-[2px] bg-[#b39359]" />
                  <span className="text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500">
                    Trust & Outcomes
                  </span>
                </div>
                <div className="flex-1">
                  <div className="inline-flex items-center gap-2 rounded-sm border border-[#b39359]/30 bg-[#b39359]/10 px-4 py-3">
                    <span className="text-base md:text-lg font-bold text-stone-900 serif">
                      Trusted by professionals across industries
                    </span>
                  </div>
                  <p className="mt-3 text-sm md:text-base text-stone-600 font-light leading-relaxed max-w-3xl">
                    Our students succeed — from quality auditors to management systems leaders across industries.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { quote: '"The training was well conducted. I would definitely recommend this to my peers!"', name: 'Sriraag Avasarala' },
                { quote: '"A very insightful training to enhance social auditing skills."', name: 'Rohit Agarwal' },
                { quote: '"The ISO 9001 Lead Auditor course helped me gain practical competence and confidence."', name: 'Shivani Sharma' },
              ].map((t) => (
                <div key={t.name} className="bg-stone-50 border border-stone-100 rounded-sm p-6 card-hover transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <Quote className="w-6 h-6 text-[#b39359]" />
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400">
                      Alumni
                    </span>
                  </div>
                  <p className="mt-4 text-stone-700 font-light leading-relaxed">
                    {t.quote}
                  </p>
                  <div className="mt-5 pt-5 border-t border-stone-200 text-sm font-bold text-stone-900">
                    — {t.name}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Next step CTA */}
          <div className="mt-16 md:mt-20">
            <div className="bg-stone-900 rounded-sm p-10 md:p-12 relative overflow-hidden border border-stone-800">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#b39359] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="relative z-10 grid lg:grid-cols-[1fr_auto] gap-10 items-center">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.25em] font-bold text-stone-400">
                    Take the Next Step
                  </div>
                  <h3 className="text-2xl md:text-3xl text-white serif mt-2">
                    Are you ready to advance your career or elevate your team's capabilities?
                  </h3>
                  <p className="mt-4 text-stone-400 font-light leading-relaxed max-w-2xl">
                    Transform your skills with SF Trainings — where excellence becomes a habit.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                  <button
                    onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}
                    className="bg-[#b39359] text-white px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all inline-flex items-center justify-center gap-2"
                  >
                    <BookOpen className="w-4 h-4" />
                    Explore Courses
                  </button>
                  <a
                    href="mailto:support@sftrainings.org?subject=Request%20a%20Brochure"
                    className="bg-white/10 text-white px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-[0.2em] border border-white/15 hover:bg-white/15 transition-all inline-flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Request a Brochure
                  </a>
                  <a
                    href="mailto:support@sftrainings.org?subject=Book%20a%20Call%20with%20Training%20Experts"
                    className="bg-white text-stone-900 px-8 py-3 rounded-sm font-bold text-xs uppercase tracking-[0.2em] border border-stone-200 hover:bg-stone-50 transition-all inline-flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    Book a Call
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="support" className="bg-white py-16 md:py-24 border-t border-stone-100">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-stone-900 text-center mb-12 serif">
            Frequently Asked Questions
          </h2>
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="space-y-4 order-2 md:order-1">
              {[
                {
                  q: "Is Sustainable Futures Training LMS self-paced?",
                  a: "Yes. You can learn at your own pace, revisit modules, and track progress anytime."
                },
                {
                  q: "Do courses include certificates?",
                  a: "Many courses include certificates upon successful completion and meeting assessment criteria."
                },
                {
                  q: "Can organizations enroll teams?",
                  a: "Yes. Sustainable Futures Training supports corporate enrollments and structured learning for teams."
                },
                {
                  q: "How do I get notified about upcoming batches?",
                  a: "Use the subscription option in the footer to receive batch alerts and platform announcements."
                }
              ].map((faq, index) => (
                <div key={index} className="bg-white rounded-sm border border-stone-200 p-6">
                  <h3 className="text-lg font-semibold text-stone-900 mb-2">{faq.q}</h3>
                  <p className="text-stone-500">{faq.a}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-center md:justify-end order-1 md:order-2">
              <img src="/ol.png" alt="FAQ" className="max-w-full h-auto object-contain rounded-sm" />
            </div>
          </div>
        </div>
      </section>

      {/* Premium Subscription Banner */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="bg-stone-900 rounded-sm p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#b39359] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <h2 className="text-2xl md:text-3xl text-white mb-6 serif">Unlock Full Academy Access</h2>
          <p className="text-stone-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">Join our membership for unlimited access to labs, exam preparation, and exclusive mentorship sessions.</p>
          <a href="/login?mode=register" className="bg-[#b39359] text-white px-10 py-3 rounded-sm font-bold text-xs uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all inline-block">
            Enrol Now
          </a>
        </div>
      </section>

      {/* Classic Footer */}
      <footer className="bg-[#121212] text-white py-20 px-6">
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
              <li><a href="#courses" className="hover:text-[#b39359] transition-colors">Digital Library</a></li>
              <li><a href="#courses" className="hover:text-[#b39359] transition-colors">Certifications</a></li>
              <li><a href="#features" className="hover:text-[#b39359] transition-colors">Labs</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-[10px] uppercase tracking-widest text-stone-400 mb-8 font-bold">Company</h5>
            <ul className="text-[12px] space-y-4 text-stone-500 font-light">
              <li><a href="#" className="hover:text-[#b39359] transition-colors">About Us</a></li>
              <li><a href="#support" className="hover:text-[#b39359] transition-colors">Contact</a></li>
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
