// User data structure based on trng_users table from existing database
// Table structure:
// - id, candidate_name, candidate_type, company_referrer_code, company_id, asso_company
// - mobile, email, biography, password (SHA1 hashed), role_id
// - date_of_birth, industry, designation, experience, date_added
// - country, is_logged, is_logged_datetime, status, user_referrer_code, user_referrer_id, image

// Role IDs:
// 1 = Admin
// 2 = Student/Candidate  
// 3 = Trainer
// 4 = Marketing Executive
// 7 = General User

// Sample users from existing database (passwords shown as plain text for testing)
// In production, passwords would be SHA1 hashed
export const usersData = [
  {
    id: 1,
    candidate_name: 'Admin',
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: null,
    mobile: '9056742783',
    email: 'admin@gmail.com',
    biography: null,
    password: 'admin123', // Original SHA1: 30bd1922dbeae4547b88256a0f35ce8ab91e7b1b
    role_id: 1,
    date_of_birth: null,
    industry: '',
    designation: '',
    experience: '',
    date_added: null,
    country: null,
    is_logged: 0,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: '1about-us.jpg'
  },
  {
    id: 110,
    candidate_name: 'Jaiprakash Singh',
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: null,
    mobile: '9910622487',
    email: 'jaybhatisingh@gmail.com',
    biography: null,
    password: '123456', // SHA1: 7c4a8d09ca3762af61e59520943dc26494f8941b
    role_id: 2,
    date_of_birth: '1984-09-12',
    industry: '123123123',
    designation: '1232342',
    experience: '3 Years',
    date_added: null,
    country: null,
    is_logged: 0,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: '110demo3.jpeg'
  },
  {
    id: 121,
    candidate_name: 'Marketing Executive',
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: null,
    mobile: '6239989967',
    email: 'coordinator.sf@gmail.com',
    biography: '',
    password: '123456',
    role_id: 4,
    date_of_birth: null,
    industry: null,
    designation: null,
    experience: null,
    date_added: '2024-01-01',
    country: null,
    is_logged: null,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: null
  },
  {
    id: 199,
    candidate_name: 'Darshanpreet Kaur',
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: 3,
    mobile: '9056742783',
    email: 'trng.coord.sft@gmail.com',
    biography: '',
    password: '123456',
    role_id: 7,
    date_of_birth: '2002-01-11',
    industry: 'Trainings',
    designation: 'Training Coordinator',
    experience: '',
    date_added: '2024-03-14',
    country: null,
    is_logged: null,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: null
  },
  {
    id: 201,
    candidate_name: 'Test User',
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: null,
    mobile: '9999999999',
    email: 'test@gmail.com',
    biography: null,
    password: 'test@123',
    role_id: 2,
    date_of_birth: '2024-03-20',
    industry: 'test',
    designation: 'test',
    experience: '23',
    date_added: '2024-03-14',
    country: '99',
    is_logged: null,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: null
  }
];

// Role names mapping
export const roleNames = {
  1: 'Admin',
  2: 'Student',
  3: 'Trainer',
  4: 'Marketing Executive',
  7: 'User'
};

// Get role name by ID
export const getRoleName = (roleId) => {
  return roleNames[roleId] || 'User';
};

// Find user by email
export const findUserByEmail = (email) => {
  return usersData.find(user => user.email.toLowerCase() === email.toLowerCase());
};

// Find user by mobile
export const findUserByMobile = (mobile) => {
  return usersData.find(user => user.mobile === mobile);
};

// Validate login credentials
export const validateLogin = (emailOrMobile, password) => {
  const user = usersData.find(u => 
    (u.email.toLowerCase() === emailOrMobile.toLowerCase() || u.mobile === emailOrMobile) &&
    u.password === password &&
    u.status === 1
  );
  return user || null;
};

// Check if email exists
export const emailExists = (email) => {
  return usersData.some(user => user.email.toLowerCase() === email.toLowerCase());
};

// Check if mobile exists
export const mobileExists = (mobile) => {
  return usersData.some(user => user.mobile === mobile);
};

// Generate new user ID
export const generateUserId = () => {
  const maxId = Math.max(...usersData.map(u => u.id));
  return maxId + 1;
};

// Add new user (for registration)
export const registerUser = (userData) => {
  const newUser = {
    id: generateUserId(),
    candidate_name: userData.candidate_name,
    candidate_type: null,
    company_referrer_code: null,
    company_id: null,
    asso_company: null,
    mobile: userData.mobile,
    email: userData.email,
    biography: null,
    password: userData.password,
    role_id: 2, // Default to Student role
    date_of_birth: userData.date_of_birth || null,
    industry: userData.industry || null,
    designation: userData.designation || null,
    experience: userData.experience || null,
    date_added: new Date().toISOString().split('T')[0],
    country: userData.country || null,
    is_logged: 0,
    is_logged_datetime: null,
    status: 1,
    user_referrer_code: null,
    user_referrer_id: null,
    image: null
  };
  
  usersData.push(newUser);
  return newUser;
};

// Get current user from localStorage
export const getCurrentUser = () => {
  const userStr = localStorage.getItem('currentUser');
  if (userStr) {
    try {
      return JSON.parse(userStr);
    } catch (e) {
      return null;
    }
  }
  return null;
};

// Set current user to localStorage
export const setCurrentUser = (user) => {
  // Don't store password in localStorage
  const { password, ...userWithoutPassword } = user;
  localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
};

// Clear current user (logout)
export const clearCurrentUser = () => {
  localStorage.removeItem('currentUser');
};

// Check if user is logged in
export const isLoggedIn = () => {
  return getCurrentUser() !== null;
};

// Check if user is admin
export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role_id === 1;
};

export default usersData;
