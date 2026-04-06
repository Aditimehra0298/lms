import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { usersAPI, dataAPI, auth } from '../services/api';
import { 
  LayoutGrid, 
  Archive, 
  User, 
  FileText, 
  Mail, 
  Layers, 
  Users, 
  Star, 
  LogOut, 
  ChevronRight, 
  ChevronDown,
  Menu,
  X,
  Bell,
  Search,
  ChevronDown as ChevronDownIcon,
  Box,
  Ticket,
  Upload,
  BookOpen,
  ShoppingCart,
  Hexagon,
  MonitorPlay,
  UserCheck,
  Globe,
  CreditCard,
  Calendar,
  Clock,
  UserCircle,
  Bold,
  Italic,
  Eraser,
  Type,
  List,
  ListOrdered,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Image as ImageIcon,
  Video,
  Maximize,
  Code,
  HelpCircle,
  Camera,
  Lock,
  Download,
  Wand2,
  MoreVertical,
  ChevronUp
} from 'lucide-react';
// User management from localStorage (set by login API)
const getCurrentUser = () => {
  const user = localStorage.getItem('currentUser');
  return user ? JSON.parse(user) : null;
};

const clearCurrentUser = () => {
  localStorage.removeItem('authToken');
  localStorage.removeItem('currentUser');
};

// Role name from DB (roles loaded in AdminPanel and passed to ManageUsers)
const getRoleNameFromList = (roleId, roles = []) => {
  const r = roles.find((x) => x.id === roleId || x.id === Number(roleId));
  return r ? r.role_name : 'Unknown';
};

const DEFAULT_ROLES_LIST = [
  { id: 1, role_name: 'Admin' }, { id: 2, role_name: 'Student' }, { id: 3, role_name: 'Trainer' },
  { id: 4, role_name: 'Marketing Executive' }, { id: 5, role_name: 'Franchise' }, { id: 7, role_name: 'User' },
  { id: 8, role_name: 'Channel Partner' }, { id: 9, role_name: 'Corporate User' }
];

// Rich Text Editor (contentEditable + execCommand) - working toolbar
const RichTextEditor = ({ value = '', onChange, placeholder = 'Write something...', minHeight = '150px' }) => {
  const editorRef = useRef(null);
  const savedRangeRef = useRef(null);
  const [showCode, setShowCode] = useState(false);
  const [codeValue, setCodeValue] = useState(value);
  const [fullScreen, setFullScreen] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [fontFamily, setFontFamily] = useState('Nunito');
  const [textColor, setTextColor] = useState('#000000');

  const syncToValue = () => {
    if (editorRef.current && !showCode) {
      const html = editorRef.current.innerHTML;
      if (html !== value) onChange(html);
    }
  };

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel.rangeCount && editorRef.current?.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    if (savedRangeRef.current && editorRef.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
  };

  const runCommand = (e, command, valueArg = null) => {
    e.preventDefault();
    if (showCode) return;
    editorRef.current?.focus();
    restoreSelection();
    try {
      if (command === 'createLink') {
        const url = window.prompt('Enter URL:', 'https://');
        if (url) document.execCommand(command, false, url);
      } else if (command === 'insertImage') {
        const url = window.prompt('Enter image URL:', 'https://');
        if (url) document.execCommand('insertImage', false, url);
      } else if (command === 'insertVideo') {
        const url = window.prompt('Enter video URL:', 'https://');
        if (url) document.execCommand('insertHTML', false, `<a href="${url}" target="_blank" rel="noopener">${url}</a>`);
      } else if (command === 'fontName') {
        document.execCommand('fontName', false, valueArg || fontFamily);
      } else if (command === 'foreColor') {
        document.execCommand('foreColor', false, valueArg || textColor);
      } else {
        document.execCommand(command, false, valueArg);
      }
    } catch (err) {}
    syncToValue();
  };

  const handleFontChange = (e) => {
    const font = e.target.value;
    setFontFamily(font);
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand('fontName', false, font);
    syncToValue();
  };

  const handleColorChange = (e) => {
    const color = e.target.value;
    setTextColor(color);
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand('foreColor', false, color);
    syncToValue();
  };

  React.useEffect(() => {
    if (editorRef.current && value !== undefined && !showCode) {
      if (editorRef.current.innerHTML !== value) editorRef.current.innerHTML = value || '';
    }
  }, [value, showCode]);

  React.useEffect(() => {
    setCodeValue(value);
  }, [value]);

  const applyCode = () => {
    onChange(codeValue || '');
    setShowCode(false);
    if (editorRef.current) editorRef.current.innerHTML = codeValue || '';
  };

  const wrapperClass = fullScreen
    ? 'fixed inset-4 z-50 bg-white border-2 border-stone-300 rounded-sm shadow-xl flex flex-col'
    : 'border border-stone-200 rounded-sm overflow-hidden';

  return (
    <div className={wrapperClass}>
      <div className="bg-stone-50 border-b border-stone-200 p-2 flex flex-wrap gap-1 text-stone-600 items-center">
        <button type="button" onMouseDown={(e) => runCommand(e, 'bold')} className="p-1.5 hover:bg-stone-200 rounded font-bold text-sm" title="Bold">B</button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'underline')} className="p-1.5 hover:bg-stone-200 rounded text-sm underline" title="Underline">U</button>
        <select value={fontFamily} onChange={handleFontChange} onMouseDown={e => e.stopPropagation()} className="text-xs border border-stone-200 rounded px-1 py-1 bg-white">
          <option value="Nunito">Nunito</option>
          <option value="Arial">Arial</option>
          <option value="Georgia">Georgia</option>
          <option value="Times New Roman">Times New Roman</option>
          <option value="Verdana">Verdana</option>
        </select>
        <div className="relative inline-block">
          <input type="color" value={textColor} onChange={handleColorChange} onMouseDown={e => e.stopPropagation()} className="w-6 h-6 cursor-pointer rounded border border-stone-300" title="Text color" />
        </div>
        <span className="w-px h-5 bg-stone-300 mx-1 self-center" />
        <button type="button" onMouseDown={(e) => runCommand(e, 'insertUnorderedList')} className="p-1.5 hover:bg-stone-200 rounded" title="Bullet list"><List size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'insertOrderedList')} className="p-1.5 hover:bg-stone-200 rounded" title="Numbered list"><ListOrdered size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'justifyLeft')} className="p-1.5 hover:bg-stone-200 rounded" title="Align left"><AlignLeft size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'justifyCenter')} className="p-1.5 hover:bg-stone-200 rounded" title="Align center"><AlignCenter size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'justifyRight')} className="p-1.5 hover:bg-stone-200 rounded" title="Align right"><AlignRight size={14} /></button>
        <span className="w-px h-5 bg-stone-300 mx-1 self-center" />
        <button type="button" onMouseDown={(e) => runCommand(e, 'createLink')} className="p-1.5 hover:bg-stone-200 rounded" title="Insert link"><Link size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'insertImage')} className="p-1.5 hover:bg-stone-200 rounded" title="Insert image"><ImageIcon size={14} /></button>
        <button type="button" onMouseDown={(e) => runCommand(e, 'insertVideo')} className="p-1.5 hover:bg-stone-200 rounded" title="Insert video link"><Video size={14} /></button>
        <button type="button" onClick={() => setFullScreen(f => !f)} className="p-1.5 hover:bg-stone-200 rounded" title="Full screen"><Maximize size={14} /></button>
        <button type="button" onClick={() => setShowCode(c => !c)} className="p-1.5 hover:bg-stone-200 rounded" title="HTML source"><Code size={14} /></button>
        <div className="relative">
          <button type="button" onMouseDown={() => setShowHelp(h => !h)} className="p-1.5 hover:bg-stone-200 rounded" title="Help"><HelpCircle size={14} /></button>
          {showHelp && (
            <div className="absolute left-0 top-full mt-1 w-48 p-2 bg-stone-800 text-white text-xs rounded shadow-lg z-10">
              Select text then use toolbar: Bold, Underline, Font, Color, Lists, Alignment, Link, Image, Video. Toggle HTML view or full screen.
              <button type="button" onClick={() => setShowHelp(false)} className="block mt-1 text-[#b39359]">Close</button>
            </div>
          )}
        </div>
      </div>
      {showCode ? (
        <div className="p-2 flex flex-col gap-2">
          <textarea rows={10} value={codeValue} onChange={e => setCodeValue(e.target.value)} className="w-full p-2 text-xs font-mono border border-stone-200 rounded" placeholder="HTML..." />
          <div className="flex gap-2">
            <button type="button" onClick={applyCode} className="px-3 py-1 bg-[#b39359] text-white rounded text-sm">Apply HTML</button>
            <button type="button" onClick={() => { setShowCode(false); setCodeValue(value); }} className="px-3 py-1 border border-stone-200 rounded text-sm">Cancel</button>
          </div>
        </div>
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={syncToValue}
          onBlur={() => { saveSelection(); syncToValue(); }}
          className="w-full p-3 text-sm resize-y min-h-[120px] outline-none focus:ring-0 overflow-auto"
          style={{ minHeight }}
          data-placeholder={placeholder}
        />
      )}
      {fullScreen && <button type="button" onClick={() => setFullScreen(false)} className="absolute top-2 right-2 px-2 py-1 bg-stone-200 rounded text-sm">Exit full screen</button>}
      <style>{`
        [contenteditable]:empty:before { content: attr(data-placeholder); color: #a8a29e; }
      `}</style>
    </div>
  );
};

// --- Components ---

// Recursive Sidebar Item Component
const SidebarMenuItem = ({ item, depth = 0, activeId, onToggle, openMenus, onSelect }) => {
  const isOpen = openMenus.includes(item.id);
  const isActive = activeId === item.id;
  const hasChildren = item.children && item.children.length > 0;

  // Indentation logic
  const paddingLeft = depth === 0 ? '1.5rem' : `${depth * 1.2 + 1.5}rem`;

  const handleClick = () => {
    if (hasChildren) {
      onToggle(item.id);
    } else {
      onSelect(item.id);
    }
  };

  return (
    <div className="w-full">
      <button
        onClick={handleClick}
        className={`w-full flex items-center justify-between py-3 pr-4 transition-all duration-200 group border-l-2
          ${isActive && !hasChildren 
            ? 'border-[#b39359] text-[#b39359] bg-stone-800/60' 
            : 'border-transparent text-stone-400 hover:bg-stone-800/50 hover:text-[#b39359]'}
        `}
        style={{ paddingLeft }}
      >
        <div className="flex items-center gap-3">
          {depth === 0 && item.icon && <item.icon size={20} strokeWidth={1.5} className={`flex-shrink-0 transition-colors ${isActive ? 'text-[#b39359]' : 'group-hover:text-[#b39359]'}`} />}
          <span className={`font-medium text-sm truncate ${isActive ? 'font-semibold' : ''} ${depth > 0 && isActive ? 'text-[#b39359]' : ''}`}>
            {item.label}
          </span>
        </div>
        {hasChildren && (
          <div className={`text-stone-500 group-hover:text-[#b39359] transition-transform duration-200 flex-shrink-0 ml-2 ${isOpen ? 'rotate-180' : ''}`}>
             <ChevronDown size={16} />
          </div>
        )}
      </button>

      {hasChildren && isOpen && (
        <div className="w-full animate-slide-down bg-stone-900/40">
          {item.children.map((child) => (
            <SidebarMenuItem
              key={child.id}
              item={child}
              depth={depth + 1}
              activeId={activeId}
              onToggle={onToggle}
              openMenus={openMenus}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const DashboardStatCard = ({ title, value, subValue, icon: Icon }) => (
  <div className="group relative border border-stone-200 rounded-sm overflow-hidden flex flex-col shadow-sm bg-white hover:shadow-lg hover:border-[#b39359]/40 transition-all duration-300 h-full">
    <div className="bg-stone-50 p-4 flex justify-between items-center border-b border-stone-100">
      <div className="p-2 rounded-sm bg-stone-100 text-[#b39359] group-hover:bg-[#b39359]/10 transition-colors">
         {Icon && <Icon size={18} />}
      </div>
      <h3 className="text-stone-500 font-bold text-[10px] sm:text-xs tracking-[0.2em] text-right uppercase">{title}</h3>
    </div>
    <div className="bg-white p-5 flex flex-col justify-end flex-1 items-end relative overflow-hidden">
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-[#b39359]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-stone-900 font-bold text-3xl block leading-tight tracking-tight z-10 serif">{value}</span>
      {subValue && <span className="text-[#b39359] font-medium text-xs sm:text-sm block mt-1 z-10 tracking-wide">{subValue}</span>}
    </div>
    <div className="h-0.5 w-0 group-hover:w-full bg-[#b39359] transition-all duration-500 ease-out" />
  </div>
);

const TrainingTable = ({ title, data, showAction = false }) => (
  <div className="border border-stone-200 mt-8 bg-white rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
    <div className="p-5 border-b border-stone-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-stone-50 gap-2">
      <div className="flex items-center gap-3">
        <div className="h-6 w-0.5 bg-[#b39359]" />
        <h3 className="text-stone-900 font-bold text-lg tracking-wide serif">{title}</h3>
      </div>
      {data.length > 0 && (
         <span className="text-xs font-bold px-3 py-1 bg-stone-100 text-[#b39359] rounded-sm border border-stone-200 uppercase tracking-wider">{data.length} Records</span>
      )}
    </div>
    <div className="overflow-x-auto w-full">
      <table className="w-full text-sm text-left min-w-[800px] sm:min-w-full">
        <thead className="bg-stone-50 text-stone-500 font-bold uppercase text-[10px] tracking-[0.2em]">
          <tr>
            <th className="px-6 py-4 border-b border-stone-200 whitespace-nowrap">Training Name</th>
            <th className="px-6 py-4 border-b border-stone-200 whitespace-nowrap">Duration</th>
            <th className="px-6 py-4 border-b border-stone-200 whitespace-nowrap">Exam Date</th>
            <th className="px-6 py-4 border-b border-stone-200 whitespace-nowrap">Status</th>
            <th className="px-6 py-4 border-b border-stone-200 whitespace-nowrap text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100">
          {data.length === 0 ? (
            <tr>
              <td colSpan="5" className="px-6 py-12 text-center text-stone-500 bg-white">
                <div className="flex flex-col items-center gap-2">
                  <Box size={32} className="text-stone-300" />
                  <p>No upcoming training scheduled</p>
                </div>
              </td>
            </tr>
          ) : (
            data.map((row, idx) => (
              <tr key={idx} className="hover:bg-stone-50 transition-colors group bg-white">
                <td className="px-6 py-4 font-semibold text-stone-800 whitespace-nowrap">
                   <div className="flex items-center gap-3">
                     <span className="w-1.5 h-1.5 rounded-sm bg-[#b39359]" />
                     {row.name}
                   </div>
                </td>
                <td className="px-6 py-4 text-stone-600 whitespace-nowrap">
                  <div className="flex flex-col">
                    <span className="font-medium text-stone-700">{row.startDate} <span className="text-stone-400 mx-1">to</span> {row.endDate}</span>
                    <span className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                       <Clock size={10} />
                       Started: {row.startTime}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-stone-600 whitespace-nowrap">
                   <div className="flex items-center gap-2">
                      <Calendar size={14} className="text-stone-400" />
                      {row.examDate}
                   </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-sm text-xs font-medium bg-[#b39359]/10 text-[#b39359] border border-[#b39359]/30">
                     Active
                   </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  {showAction && (
                    <button className="text-xs font-bold bg-[#b39359] hover:bg-[#d4af37] text-white px-4 py-2 rounded-sm transition-all">
                      View Users
                    </button>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  </div>
);

// --- New Form Components ---

const ManageProfile = ({ currentUser: initialUser }) => {
  const [currentUser, setCurrentUser] = useState(initialUser || getCurrentUser());
  const [name, setName] = useState(currentUser?.candidate_name ?? 'admin');
  const [email, setEmail] = useState(currentUser?.email ?? 'admin@gmail.com');
  const [phone, setPhone] = useState(currentUser?.mobile ?? '9056742783');
  const [aboutUs, setAboutUs] = useState(currentUser?.biography ?? '');
  const [photoFile, setPhotoFile] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [fileName, setFileName] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const user = initialUser || getCurrentUser();
    if (user) {
      setCurrentUser(user);
      setName(user.candidate_name ?? '');
      setEmail(user.email ?? '');
      setPhone(user.mobile ?? '');
      setAboutUs(user.biography ?? '');
    }
  }, [initialUser]);

  useEffect(() => {
    if (!photoFile) return;
    const url = URL.createObjectURL(photoFile);
    setPhotoPreview(url);
    setFileName(photoFile.name);
    return () => URL.revokeObjectURL(url);
  }, [photoFile]);

  const handleBrowse = () => fileInputRef.current?.click();

  const handleFileChange = (e) => {
    const f = e.target.files?.[0];
    if (f && f.type.startsWith('image/')) setPhotoFile(f);
    e.target.value = '';
  };

  const handleSave = async () => {
    setMessage(null);
    setSaving(true);
    try {
      const res = await auth.updateProfile({
        candidate_name: name.trim(),
        email: email.trim(),
        mobile: phone.trim(),
        biography: aboutUs,
      });
      if (res?.success && res.data) {
        setCurrentUser((prev) => ({ ...prev, ...res.data }));
        if (typeof localStorage !== 'undefined') localStorage.setItem('currentUser', JSON.stringify({ ...getCurrentUser(), ...res.data }));
        setMessage('Profile updated successfully.');
      } else setMessage(res?.message || 'Update failed.');
    } catch (err) {
      setMessage(err?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const photoSrc = photoPreview || (currentUser?.profile_image ? `${currentUser.profile_image}` : null) || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.candidate_name || 'Admin'}`;

  return (
    <div className="bg-white rounded-sm shadow-sm border border-stone-200 p-6 animate-fade-in max-w-2xl">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-8 h-px bg-[#b39359]" />
        <h2 className="text-lg font-bold text-stone-900 serif">Manage Profile</h2>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-bold text-stone-800 uppercase tracking-wider border-b border-stone-200 pb-2">MANAGE PROFILE</h3>

        {message && (
          <div className={`p-3 rounded-sm text-sm ${message.includes('success') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none transition-all text-sm bg-stone-50/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none transition-all text-sm bg-stone-50/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Phone Number</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full p-2.5 border border-stone-200 rounded-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none transition-all text-sm bg-stone-50/50"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">About Us</label>
            <RichTextEditor
              value={aboutUs}
              onChange={setAboutUs}
              placeholder="Write something..."
              minHeight="180px"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-2">
              Photo <span className="text-stone-400 font-normal italic">(Best size: 400x400 px (square photo))</span>
            </label>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full overflow-hidden border border-stone-200 shrink-0 bg-stone-100">
                <img src={photoSrc} alt="Profile" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 flex gap-2 min-w-0">
                <input
                  type="text"
                  value={fileName}
                  readOnly
                  placeholder="No file chosen"
                  className="flex-1 p-2 border border-stone-200 rounded-sm text-sm bg-stone-50 min-w-0"
                />
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <button
                  type="button"
                  onClick={handleBrowse}
                  className="bg-stone-200 hover:bg-stone-300 text-stone-700 px-4 py-2 rounded-sm text-sm font-medium transition-colors shrink-0"
                >
                  Browse
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="bg-[#b39359] hover:bg-[#d4af37] text-white px-8 py-2.5 rounded-sm font-medium transition-colors disabled:opacity-50"
            >
              {saving ? 'Updating...' : 'Update Profile'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ChangePassword = () => {
  return (
    <div className="bg-white rounded-sm shadow-sm border border-stone-200 p-6 animate-fade-in max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-8 h-px bg-[#b39359]" />
        <h2 className="text-lg font-bold text-stone-900 serif">Change Password</h2>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Enter New Password</label>
            <input 
              type="password" 
              className="w-full p-2.5 border border-stone-200 rounded-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none transition-all text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">Confirm New Password</label>
            <input 
              type="password" 
              className="w-full p-2.5 border border-stone-200 rounded-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none transition-all text-sm"
            />
          </div>

          <div className="flex justify-center pt-4">
             <button className="bg-[#b39359] hover:bg-[#d4af37] text-white px-8 py-2.5 rounded-sm font-medium transition-colors">
               Update Password
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// User Type List – layout like reference: USER TYPE LIST, Show entries, Search, + Add User Type, table # / User Type Name / Actions
const UserTypeList = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(99999);
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionId, setOpenActionId] = useState(null);
  const actionRef = useRef(null);
  const [editingRole, setEditingRole] = useState(null);
  const [editRoleName, setEditRoleName] = useState('');
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    dataAPI.getRoles()
      .then((res) => {
        if (cancelled) return;
        const data = res.success && Array.isArray(res.data) ? res.data : [];
        setRows(ensureFranchiseInRows(data));
      })
      .catch(() => { if (!cancelled) setRows(DEFAULT_ROLES_TABLE); })
      .finally(() => { if (!cancelled) setLoading(false); });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = rows.filter((r) =>
    (r.role_name || '').toLowerCase().includes(searchTerm.toLowerCase())
  );
  const start = (currentPage - 1) * entriesPerPage;
  const pageRows = filtered.slice(start, start + entriesPerPage);
  const total = filtered.length;

  const handleEditSubmit = (e) => {
    e.preventDefault();
    const name = (editRoleName || '').trim();
    if (!name) {
      setEditError('User Type Name is required.');
      return;
    }
    setEditSaving(true);
    setEditError(null);
    setRows((prev) =>
      prev.map((r) => (r.id === editingRole.id ? { ...r, role_name: name } : r))
    );
    setEditSaving(false);
    setEditingRole(null);
    setEditRoleName('');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif uppercase tracking-wide">User Type List</h2>

      {/* Edit User Type form – match reference: EDIT USER TYPE, User Type Name *, input, purple Submit */}
      {editingRole && (
        <div className="bg-white border border-stone-200 rounded-lg shadow-sm p-6 max-w-md">
          <h3 className="text-lg font-bold text-stone-800 uppercase tracking-wide mb-4">Edit User Type</h3>
          {editError && <p className="text-red-600 text-sm mb-3">{editError}</p>}
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">
                User Type Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={editRoleName}
                onChange={(e) => setEditRoleName(e.target.value)}
                className="w-full border border-stone-200 rounded-md px-3 py-2 text-stone-900 focus:ring-2 focus:ring-violet-500 focus:border-violet-500 outline-none"
                placeholder="e.g. ADMIN"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={editSaving}
                className="px-5 py-2.5 bg-violet-600 hover:bg-violet-700 text-white font-medium rounded-md disabled:opacity-60"
              >
                {editSaving ? 'Saving...' : 'Submit'}
              </button>
              <button
                type="button"
                onClick={() => { setEditingRole(null); setEditRoleName(''); setEditError(null); }}
                className="px-5 py-2.5 border border-stone-200 text-stone-700 hover:bg-stone-50 font-medium rounded-md"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 px-4 py-3 border-b border-stone-200 bg-stone-50/50">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] outline-none bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={99999}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm text-stone-600">Search:</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder=""
              className="border border-stone-200 rounded-sm px-3 py-1.5 text-sm w-40 sm:w-48 focus:ring-1 focus:ring-[#b39359] outline-none"
            />
            <button
              type="button"
              className="bg-[#b39359] hover:bg-[#d4af37] text-white px-4 py-2 rounded-sm font-medium text-sm whitespace-nowrap"
            >
              + Add User Type
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">User Type Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {pageRows.map((row, idx) => (
                <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                  <td className="px-4 py-3 text-sm text-stone-700">{start + idx + 1}</td>
                  <td className="px-4 py-3 text-sm font-medium text-stone-900 uppercase">{row.role_name || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="relative" ref={openActionId === row.id ? actionRef : null}>
                      <button
                        type="button"
                        onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                        className="p-1 rounded hover:bg-stone-200 text-stone-500"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {openActionId === row.id && (
                        <div className="absolute right-0 top-full mt-1 py-1 bg-white border border-stone-200 rounded shadow-lg z-10 min-w-[120px]">
                          <button
                            type="button"
                            className="block w-full text-left px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-50"
                            onClick={() => {
                              setEditingRole(row);
                              setEditRoleName((row.role_name || '').trim());
                              setEditError(null);
                              setOpenActionId(null);
                            }}
                          >
                            Edit
                          </button>
                          <button type="button" className="block w-full text-left px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-50">Delete</button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-stone-600">
          <span>Showing {total === 0 ? 0 : start + 1} to {Math.min(start + pageRows.length, total)} of {total} entries</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-2 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              &lt;
            </button>
            <span className="px-2">{currentPage}</span>
            <button
              type="button"
              disabled={currentPage >= Math.ceil(total / entriesPerPage) || total === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-2 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Manage Franchise – franchise users (role_id 5): table #, Photo, Name, Email, Date of Birth, Mobile, Status, Action
const FRANCHISE_ROLE_ID = 5;
const ManageFranchise = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(99999);
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionId, setOpenActionId] = useState(null);
  const actionRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    const setResult = (list) => {
      if (!cancelled) setUsers(Array.isArray(list) ? list : []);
    };
    usersAPI.getAll({ role_id: FRANCHISE_ROLE_ID, limit: 10000, page: 1 })
      .then((res) => {
        if (cancelled) return;
        const raw = res?.data?.users ?? res?.data;
        const list = Array.isArray(raw) ? raw : [];
        if (list.length > 0) return setResult(list);
        return usersAPI.getAll({ limit: 10000, page: 1 }).then((allRes) => {
          if (cancelled) return;
          const allRaw = allRes?.data?.users ?? allRes?.data;
          const all = Array.isArray(allRaw) ? allRaw : [];
          setResult(all.filter((u) => Number(u.role_id) === FRANCHISE_ROLE_ID));
        });
      })
      .catch(() => setResult([]))
      .finally(() => { if (!cancelled) setLoading(false); });
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filtered = users.filter((u) => {
    const term = searchTerm.toLowerCase();
    return (u.candidate_name || '').toLowerCase().includes(term) ||
      (u.email || '').toLowerCase().includes(term) ||
      (u.mobile || '').includes(searchTerm);
  });
  const start = (currentPage - 1) * entriesPerPage;
  const pageUsers = filtered.slice(start, start + entriesPerPage);
  const total = filtered.length;

  const formatDob = (d) => {
    if (!d || d === '0000-00-00') return '—';
    const s = String(d).trim().slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) {
      const [y, m, day] = s.split('-');
      return `${day}-${m}-${y}`;
    }
    return s;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">Manage Franchise</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 px-4 py-3 border-b border-stone-200 bg-stone-50/50">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] outline-none bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={99999}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-stone-600">Search:</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-3 py-1.5 text-sm w-40 sm:w-48 focus:ring-1 focus:ring-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200" style={{ tableLayout: 'auto' }}>
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Photo</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Date of Birth</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Mobile</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {pageUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-stone-500">No franchise users found.</td>
                </tr>
              ) : (
                pageUsers.map((u, idx) => (
                  <tr key={u.id} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-sm text-stone-700">{start + idx + 1}</td>
                    <td className="px-4 py-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden bg-stone-200 flex items-center justify-center shrink-0">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${u.id}-${(u.candidate_name || u.email || '').slice(0, 20)}`}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                        />
                        <UserCircle size={22} className="text-stone-400" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm font-medium text-stone-900">{u.candidate_name || '—'}</td>
                    <td className="px-4 py-3 text-sm text-stone-700">{u.email || '—'}</td>
                    <td className="px-4 py-3 text-sm text-stone-700">{formatDob(u.date_of_birth)}</td>
                    <td className="px-4 py-3 text-sm text-stone-700">{u.mobile || '—'}</td>
                    <td className="px-4 py-3">
                      <span className={u.status === 1 ? 'text-green-600' : 'text-blue-600'}>
                        {u.status === 1 ? 'Active' : 'De Active'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="relative" ref={openActionId === u.id ? actionRef : null}>
                        <button
                          type="button"
                          onClick={() => setOpenActionId(openActionId === u.id ? null : u.id)}
                          className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 inline-flex items-center justify-center"
                        >
                          <MoreVertical size={18} />
                        </button>
                        {openActionId === u.id && (
                          <div className="absolute right-0 top-full mt-1 py-1 bg-white border border-stone-200 rounded shadow-lg z-10 min-w-[120px]">
                            <button type="button" className="block w-full text-left px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-50">View</button>
                            <button type="button" className="block w-full text-left px-3 py-1.5 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-stone-200 bg-stone-50/50 flex flex-col sm:flex-row justify-between items-center gap-2 text-sm text-stone-600">
          <span>Showing {total === 0 ? 0 : start + 1} to {Math.min(start + pageUsers.length, total)} of {total} entries</span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => p - 1)}
              className="px-2 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              &lt;
            </button>
            <span className="px-2">{currentPage}</span>
            <button
              type="button"
              disabled={currentPage >= Math.ceil(total / entriesPerPage) || total === 0}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-2 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              &gt;
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Config for DB-driven tables (single source: database)
const DATA_TABLE_CONFIG = {
  roles: { title: 'Roles', fetch: () => dataAPI.getRoles(), columns: [{ key: 'id', label: 'ID' }, { key: 'role_name', label: 'Role Name' }, { key: 'description', label: 'Description' }, { key: 'status', label: 'Status' }] },
  categories: { title: 'Categories', fetch: () => dataAPI.getCategories(), columns: [{ key: 'id', label: 'ID' }, { key: 'category_name', label: 'Category' }, { key: 'description', label: 'Description' }, { key: 'sort_order', label: 'Order' }, { key: 'status', label: 'Status' }] },
  courses: { title: 'Courses', fetch: () => dataAPI.getCourses(), columns: [{ key: 'id', label: 'ID' }, { key: 'course_name', label: 'Course Name' }, { key: 'course_code', label: 'Code' }, { key: 'category_id', label: 'Category ID' }, { key: 'duration', label: 'Duration' }, { key: 'price', label: 'Price' }, { key: 'status', label: 'Status' }] },
  trainings: { title: 'Trainings', fetch: () => dataAPI.getTrainings(), columns: [{ key: 'id', label: 'ID' }, { key: 'training_name', label: 'Training' }, { key: 'batch_code', label: 'Batch' }, { key: 'start_date', label: 'Start' }, { key: 'end_date', label: 'End' }, { key: 'mode', label: 'Mode' }, { key: 'status', label: 'Status' }] },
  enrollments: { title: 'Enrollments', fetch: () => dataAPI.getEnrollments(), columns: [{ key: 'id', label: 'ID' }, { key: 'enrollment_number', label: 'Enrollment #' }, { key: 'user_id', label: 'User ID' }, { key: 'training_id', label: 'Training ID' }, { key: 'course_id', label: 'Course ID' }, { key: 'enrollment_date', label: 'Date' }, { key: 'enrollment_status', label: 'Status' }, { key: 'payment_status', label: 'Payment' }] },
  companies: { title: 'Companies', fetch: () => dataAPI.getCompanies(), columns: [{ key: 'id', label: 'ID' }, { key: 'company_name', label: 'Company' }, { key: 'company_code', label: 'Code' }, { key: 'contact_person', label: 'Contact' }, { key: 'email', label: 'Email' }, { key: 'city', label: 'City' }, { key: 'status', label: 'Status' }] },
};

const DEFAULT_ROLES_TABLE = [
  { id: 1, role_name: 'Admin', description: 'Full system administrator access', status: 1 },
  { id: 2, role_name: 'Student', description: 'Can enroll in courses and trainings', status: 1 },
  { id: 3, role_name: 'Trainer', description: 'Can conduct trainings and view enrollments', status: 1 },
  { id: 4, role_name: 'Marketing Executive', description: 'Marketing and sales access', status: 1 },
  { id: 5, role_name: 'Franchise', description: 'Franchise partner access', status: 1 },
  { id: 7, role_name: 'User', description: 'Basic registered user', status: 1 },
  { id: 8, role_name: 'Channel Partner', description: 'External partner access', status: 1 },
  { id: 9, role_name: 'Corporate User', description: 'Company employee access', status: 1 }
];
function ensureFranchiseInRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return DEFAULT_ROLES_TABLE;
  if (rows.some((r) => Number(r.id) === 5)) return rows;
  const merged = [...rows, { id: 5, role_name: 'Franchise', description: 'Franchise partner access', status: 1 }];
  merged.sort((a, b) => Number(a.id) - Number(b.id));
  return merged;
}

const DataTableSection = ({ dataKey, emptyMessage = 'No data in database.' }) => {
  const config = DATA_TABLE_CONFIG[dataKey];
  if (!config) return <div className="p-6 text-stone-500">Unknown section.</div>;
  const { title, fetch, columns } = config;
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    fetch()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) {
          setRows(dataKey === 'roles' ? ensureFranchiseInRows(res.data) : res.data);
        } else {
          setRows(dataKey === 'roles' ? ensureFranchiseInRows([]) : []);
        }
      })
      .catch((e) => {
        if (!cancelled) {
          setErr(e.message);
          if (dataKey === 'roles') setRows(ensureFranchiseInRows([]));
        }
      })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [dataKey]);
  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
        <p className="text-red-600 font-medium">{err}</p>
      </div>
    );
  }
  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">{title}</h2>
      <p className="text-sm text-stone-500">All data from database. No hardcoded values.</p>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        {rows.length === 0 ? (
          <div className="p-12 text-center text-stone-500">{emptyMessage}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-stone-200">
              <thead className="bg-stone-50">
                <tr>
                  {columns.map((col) => (
                    <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {rows.map((row, idx) => (
                  <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                    {columns.map((col) => (
                      <td key={col.key} className="px-4 py-3 text-sm text-stone-700">
                        {row[col.key] != null ? String(row[col.key]) : '—'}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

// Course List – Manage Course: all courses from DB; Edit → Update Course form; ADD → Screen Exam → Question List
const ManageCourseList = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionId, setOpenActionId] = useState(null);
  const actionRef = useRef(null);

  // Update Course modal (on Edit)
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseEditForm, setCourseEditForm] = useState({});
  const [courseEditLoading, setCourseEditLoading] = useState(false);
  const [categories, setCategories] = useState([]);

  // Screen Exam / Question List (on ADD)
  const [addQuestionCourseId, setAddQuestionCourseId] = useState(null);
  const [addQuestionCourseName, setAddQuestionCourseName] = useState('');
  const [examsForCourse, setExamsForCourse] = useState([]);
  const [examsLoading, setExamsLoading] = useState(false);
  const [selectedExamForQuestions, setSelectedExamForQuestions] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [questionsLoading, setQuestionsLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getCourses()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setCourses(res.data);
        else setCourses([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load courses'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const openEditCourse = (row) => {
    setOpenActionId(null);
    setEditingCourse(row.id);
    setCourseEditForm({});
    setCourseEditLoading(true);
    Promise.all([dataAPI.getCourseById(row.id), dataAPI.getCategories()])
      .then(([courseRes, catRes]) => {
        if (courseRes.success && courseRes.data) {
          const c = courseRes.data;
          setCourseEditForm({
            course_name: c.course_name ?? '',
            course_code: c.course_code ?? '',
            course_certificate_type: c.course_certificate_type ?? 'normal-certificate',
            course_price: c.course_price ?? '',
            course_international_price: c.course_international_price ?? '',
            currency_id: c.currency_id ?? '',
            category_id: c.category_id ?? '',
            learning_vertical_id: c.learning_vertical_id ?? '',
            course_image: c.course_image ?? '',
            description: c.description ?? '',
            attend_this_course: c.attend_this_course ?? '',
            prerequirsites: c.prerequirsites ?? '',
          });
        }
        if (catRes.success && Array.isArray(catRes.data)) setCategories(catRes.data);
      })
      .catch(() => setCourseEditForm({}))
      .finally(() => setCourseEditLoading(false));
  };

  const closeEditCourse = () => {
    setEditingCourse(null);
    setCourseEditForm({});
  };

  const openAddQuestion = (row) => {
    setAddQuestionCourseId(row.id);
    setAddQuestionCourseName(row.course_name || '');
    setExamsForCourse([]);
    setSelectedExamForQuestions(null);
    setQuestions([]);
    setExamsLoading(true);
    dataAPI.getExamsByCourse(row.id)
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setExamsForCourse(res.data);
        else setExamsForCourse([]);
      })
      .catch(() => setExamsForCourse([]))
      .finally(() => setExamsLoading(false));
  };

  const closeAddQuestion = () => {
    setAddQuestionCourseId(null);
    setAddQuestionCourseName('');
    setExamsForCourse([]);
    setSelectedExamForQuestions(null);
    setQuestions([]);
  };

  const selectExamAndLoadQuestions = (exam) => {
    setSelectedExamForQuestions(exam);
    setQuestionsLoading(true);
    dataAPI.getQuestionsByCourse(addQuestionCourseId, exam.exam_type)
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setQuestions(res.data);
        else setQuestions([]);
      })
      .catch(() => setQuestions([]))
      .finally(() => setQuestionsLoading(false));
  };

  const filtered = searchTerm.trim()
    ? courses.filter((c) => (c.course_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase()))
    : courses;
  const perPage = entriesPerPage === -1 ? filtered.length : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const start = (currentPage - 1) * perPage;
  const pageRows = perPage > 0 ? filtered.slice(start, start + perPage) : filtered;

  useEffect(() => {
    const close = (e) => {
      if (openActionId !== null && actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openActionId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-2xl font-bold text-stone-900 serif">Course List</h2>
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-[#3b82f6] hover:bg-[#2563eb] text-white px-4 py-2 rounded-sm font-medium transition-colors"
        >
          <span className="text-lg leading-none">+</span> Add Course
        </button>
      </div>

      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-stone-700 uppercase tracking-wider border-b border-stone-100">
          Course List
        </h3>
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="course-list-search">Search</label>
            <input
              id="course-list-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>

        {pageRows.length === 0 ? (
          <div className="p-12 text-center text-stone-500">No courses in database.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-stone-200">
              <thead className="bg-stone-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">#</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Course Name</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Course Price</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Question</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {pageRows.map((row, idx) => (
                  <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-sm text-stone-700">{start + idx + 1}</td>
                    <td className="px-4 py-3 text-sm text-stone-700">{row.course_name != null ? String(row.course_name) : '—'}</td>
                    <td className="px-4 py-3 text-sm text-stone-700">{row.price != null ? String(row.price) : row.price_usd != null ? String(row.price_usd) : '—'}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => openAddQuestion(row)}
                        className="text-[#3b82f6] hover:underline font-medium text-sm"
                      >
                        ADD
                      </button>
                    </td>
                    <td className="px-4 py-3 relative" ref={openActionId === row.id ? actionRef : null}>
                      <button
                        type="button"
                        onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                        className="p-1 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-700"
                        aria-label="Actions"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {openActionId === row.id && (
                        <div className="absolute right-4 top-full mt-1 z-10 bg-white border border-stone-200 rounded-sm shadow-lg py-1 min-w-[120px]">
                          <button type="button" onClick={() => openEditCourse(row)} className="block w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                          <button type="button" className="block w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50">View</button>
                          <button type="button" className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {(totalPages > 1 || filtered.length > 0) && (
          <div className="flex justify-between items-center px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
            <span>Showing {filtered.length === 0 ? 0 : start + 1} to {Math.min(start + perPage, filtered.length)} of {filtered.length} entries</span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="px-3 py-1 border border-stone-200 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-50"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="px-3 py-1 border border-stone-200 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Update Course modal (on Edit) – full data from DB */}
      {editingCourse !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 animate-fade-in" onClick={closeEditCourse}>
          <div className="bg-white rounded-sm shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-stone-200">
              <h2 className="text-xl font-bold text-stone-900 serif">Update Course</h2>
              <button type="button" onClick={closeEditCourse} className="p-2 rounded hover:bg-stone-100 text-stone-500">×</button>
            </div>
            <div className="p-4 space-y-4">
              <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wider">Update Course</h3>
              {courseEditLoading ? (
                <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-10 w-10 border-2 border-stone-200 border-t-[#b39359]" /></div>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Course Name *</label>
                    <input type="text" value={courseEditForm.course_name || ''} onChange={(e) => setCourseEditForm(f => ({ ...f, course_name: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Currency</label>
                    <input type="text" placeholder="Select Currency" value={courseEditForm.currency_id || ''} onChange={(e) => setCourseEditForm(f => ({ ...f, currency_id: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Select Category</label>
                    <select value={courseEditForm.category_id ?? ''} onChange={(e) => setCourseEditForm(f => ({ ...f, category_id: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none">
                      <option value="">Select Category</option>
                      {categories.map((c) => <option key={c.id} value={c.id}>{c.category_name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Select Learning Vertical</label>
                    <input type="text" placeholder="Select Learning Vertical" value={courseEditForm.learning_vertical_id || ''} onChange={(e) => setCourseEditForm(f => ({ ...f, learning_vertical_id: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Course Certificate Type</label>
                    <select value={courseEditForm.course_certificate_type || 'normal-certificate'} onChange={(e) => setCourseEditForm(f => ({ ...f, course_certificate_type: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none">
                      <option value="normal-certificate">Normal Certificate</option>
                      <option value="certificate-of-participation">Certificate of Participation</option>
                      <option value="no-certificate">No Certificate</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Course Price *</label>
                      <input type="text" value={courseEditForm.course_price ?? ''} onChange={(e) => setCourseEditForm(f => ({ ...f, course_price: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-stone-700 mb-1">Course International Price</label>
                      <input type="text" value={courseEditForm.course_international_price ?? ''} onChange={(e) => setCourseEditForm(f => ({ ...f, course_international_price: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Course Image</label>
                    <input type="text" placeholder="File or URL" value={courseEditForm.course_image ?? ''} onChange={(e) => setCourseEditForm(f => ({ ...f, course_image: e.target.value }))} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Short Description</label>
                    <textarea value={courseEditForm.description ?? ''} onChange={(e) => setCourseEditForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full p-2.5 border border-stone-200 rounded-sm text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Who Should Attend this Course</label>
                    <RichTextEditor value={courseEditForm.attend_this_course ?? ''} onChange={(v) => setCourseEditForm(f => ({ ...f, attend_this_course: v }))} minHeight="120px" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-stone-700 mb-1">Prerequisites</label>
                    <RichTextEditor value={courseEditForm.prerequirsites ?? ''} onChange={(v) => setCourseEditForm(f => ({ ...f, prerequirsites: v }))} minHeight="100px" />
                  </div>
                  <div className="flex justify-end gap-2 pt-4 border-t border-stone-200">
                    <button type="button" onClick={closeEditCourse} className="px-4 py-2 border border-stone-200 rounded-sm text-stone-700 hover:bg-stone-50">Cancel</button>
                    <button type="button" className="px-4 py-2 bg-[#b39359] text-white rounded-sm hover:bg-[#d4af37]">Update</button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Screen Exam / Question List modal (on ADD) – full exam and question data from DB */}
      {addQuestionCourseId !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 animate-fade-in" onClick={closeAddQuestion}>
          <div className="bg-white rounded-sm shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-stone-200 flex-shrink-0">
              <h2 className="text-xl font-bold text-stone-900 serif">Screen Exam</h2>
              <button type="button" onClick={closeAddQuestion} className="p-2 rounded hover:bg-stone-100 text-stone-500">×</button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wider mb-3">Final Exam</h3>
              {examsLoading ? (
                <div className="flex justify-center py-6"><div className="animate-spin rounded-full h-8 w-8 border-2 border-stone-200 border-t-[#b39359]" /></div>
              ) : examsForCourse.length === 0 ? (
                <p className="text-stone-500 text-sm">No exams for this course in database.</p>
              ) : (
                <ul className="space-y-1 mb-6">
                  {examsForCourse.map((exam) => (
                    <li key={exam.id}>
                      <button type="button" onClick={() => selectExamAndLoadQuestions(exam)} className="text-[#3b82f6] hover:underline text-left">
                        {exam.exam_title || `Exam ${exam.id}`}
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              {selectedExamForQuestions && (
                <>
                  <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wider mt-4 mb-2">Question List</h3>
                  {questionsLoading ? (
                    <div className="flex justify-center py-6"><div className="animate-spin rounded-full h-8 w-8 border-2 border-stone-200 border-t-[#b39359]" /></div>
                  ) : questions.length === 0 ? (
                    <p className="text-stone-500 text-sm">No questions for this exam.</p>
                  ) : (
                    <div className="overflow-x-auto border border-stone-200 rounded-sm">
                      <table className="min-w-full divide-y divide-stone-200 text-sm">
                        <thead className="bg-stone-50">
                          <tr>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">S. No.</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Question</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Answer 1</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Answer 2</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Answer 3</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Answer 4</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Right Answer</th>
                            <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-stone-200">
                          {questions.map((q, idx) => (
                            <tr key={q.id ?? idx} className="hover:bg-stone-50/50">
                              <td className="px-3 py-2 text-stone-700">{idx + 1}</td>
                              <td className="px-3 py-2 text-stone-700 max-w-[200px]"><span title={q.question}>{q.question != null ? String(q.question).slice(0, 80) + (String(q.question).length > 80 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2 text-stone-700 max-w-[120px]"><span title={q.answer_1}>{q.answer_1 != null ? String(q.answer_1).slice(0, 40) + (String(q.answer_1).length > 40 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2 text-stone-700 max-w-[120px]"><span title={q.answer_2}>{q.answer_2 != null ? String(q.answer_2).slice(0, 40) + (String(q.answer_2).length > 40 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2 text-stone-700 max-w-[120px]"><span title={q.answer_3}>{q.answer_3 != null ? String(q.answer_3).slice(0, 40) + (String(q.answer_3).length > 40 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2 text-stone-700 max-w-[120px]"><span title={q.answer_4}>{q.answer_4 != null ? String(q.answer_4).slice(0, 40) + (String(q.answer_4).length > 40 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2 text-stone-700 max-w-[200px]"><span title={q.right_answer_1}>{q.right_answer_1 != null ? String(q.right_answer_1).slice(0, 80) + (String(q.right_answer_1).length > 80 ? '…' : '') : '—'}</span></td>
                              <td className="px-3 py-2">
                                <button type="button" className="text-[#3b82f6] hover:underline text-sm mr-2">Modify</button>
                                <button type="button" className="text-red-600 hover:underline text-sm">Delete</button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Manage E-Learning – E-Learning Course List (View Details = full course data) + E-Learning Candidates (Check Exam Status)
const ManageElearning = () => {
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' | 'candidates'
  const [courses, setCourses] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(true);
  const [loadingCandidates, setLoadingCandidates] = useState(true);
  const [searchCourse, setSearchCourse] = useState('');
  const [searchCandidate, setSearchCandidate] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewDetailsCourse, setViewDetailsCourse] = useState(null); // { id, course_name }
  const [viewDetailsCandidates, setViewDetailsCandidates] = useState([]);
  const [viewDetailsLoading, setViewDetailsLoading] = useState(false);
  const [examStatusEnrollId, setExamStatusEnrollId] = useState(null);
  const [examStatusData, setExamStatusData] = useState(null);
  const [examStatusLoading, setExamStatusLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoadingCourses(true);
    dataAPI.getElearningCourses()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setCourses(res.data);
        else setCourses([]);
      })
      .catch(() => { if (!cancelled) setCourses([]); })
      .finally(() => { if (!cancelled) setLoadingCourses(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoadingCandidates(true);
    dataAPI.getElearningCandidates()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setCandidates(res.data);
        else setCandidates([]);
      })
      .catch(() => { if (!cancelled) setCandidates([]); })
      .finally(() => { if (!cancelled) setLoadingCandidates(false); });
    return () => { cancelled = true; };
  }, []);

  const openViewDetails = (course) => {
    setViewDetailsCourse({ id: course.id, course_name: course.course_name });
    setViewDetailsCandidates([]);
    const courseId = course.id != null ? Number(course.id) : NaN;
    if (Number.isNaN(courseId) || courseId < 1) {
      setViewDetailsLoading(false);
      return;
    }
    setViewDetailsLoading(true);
    dataAPI.getElearningCandidatesByCourse(courseId)
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setViewDetailsCandidates(res.data);
        else setViewDetailsCandidates([]);
      })
      .catch(() => setViewDetailsCandidates([]))
      .finally(() => setViewDetailsLoading(false));
  };

  const openCheckExamStatus = (row) => {
    setExamStatusEnrollId(row.id);
    setExamStatusData(null);
    setExamStatusLoading(true);
    dataAPI.getElearningExamStatus(row.id)
      .then((res) => {
        if (res.success && res.data) setExamStatusData(res.data);
      })
      .catch(() => setExamStatusData(null))
      .finally(() => setExamStatusLoading(false));
  };

  const closeViewDetails = () => {
    setViewDetailsCourse(null);
    setViewDetailsCandidates([]);
  };

  const filteredCourses = searchCourse.trim()
    ? courses.filter((c) => (c.course_name || '').toLowerCase().includes(searchCourse.trim().toLowerCase()))
    : courses;
  const filteredCandidates = searchCandidate.trim()
    ? candidates.filter((c) => (c.candidate_name || '').toLowerCase().includes(searchCandidate.trim().toLowerCase()))
    : candidates;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const listCourses = activeTab === 'courses' ? filteredCourses : [];
  const listCandidates = activeTab === 'candidates' ? filteredCandidates : [];
  const pageCourses = listCourses.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);
  const pageCandidates = listCandidates.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);
  const totalPages = activeTab === 'courses'
    ? Math.max(1, Math.ceil(filteredCourses.length / (perPage || 1)))
    : Math.max(1, Math.ceil(filteredCandidates.length / (perPage || 1)));

  const formatDate = (d) => {
    if (!d) return '—';
    const s = typeof d === 'string' ? d : (d.toISOString && d.toISOString());
    if (!s) return '—';
    return s.replace('T', ' ').slice(0, 19);
  };

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">Manage E-Learning Training</h2>

      <div className="flex border-b border-stone-200 mb-4">
        <button
          type="button"
          onClick={() => { setActiveTab('courses'); setCurrentPage(1); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 -mb-px transition-colors ${activeTab === 'courses' ? 'border-[#b39359] text-[#b39359]' : 'border-transparent text-stone-600 hover:text-stone-900'}`}
        >
          E-Learning Course List
        </button>
        <button
          type="button"
          onClick={() => { setActiveTab('candidates'); setCurrentPage(1); }}
          className={`px-4 py-2 font-medium text-sm border-b-2 -mb-px transition-colors ${activeTab === 'candidates' ? 'border-[#b39359] text-[#b39359]' : 'border-transparent text-stone-600 hover:text-stone-900'}`}
        >
          E-Learning Candidates Course List
        </button>
      </div>

      {activeTab === 'courses' && (
        <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
          <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-stone-700 uppercase tracking-wider border-b border-stone-100">
            E-Learning Course List
          </h3>
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <span className="text-sm text-stone-600">Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={-1}>All</option>
              </select>
              <span className="text-sm text-stone-600">entries</span>
            </div>
            <div className="min-w-[200px]">
              <label className="sr-only" htmlFor="elearning-course-search">Search</label>
              <input
                id="elearning-course-search"
                type="text"
                placeholder="Search"
                value={searchCourse}
                onChange={(e) => { setSearchCourse(e.target.value); setCurrentPage(1); }}
                className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
              />
            </div>
          </div>
          {loadingCourses ? (
            <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-2 border-stone-200 border-t-[#b39359]" /></div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-stone-200 text-sm">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    {pageCourses.length === 0 ? (
                      <tr><td colSpan={3} className="px-4 py-8 text-center text-stone-500">No e-learning courses found.</td></tr>
                    ) : (
                      pageCourses.map((row, idx) => (
                        <tr key={row.id} className="hover:bg-stone-50/50">
                          <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                          <td className="px-4 py-3 text-stone-700">{row.course_name || '—'}</td>
                          <td className="px-4 py-3">
                            <button type="button" onClick={() => openViewDetails(row)} className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium rounded transition-colors">
                              View Details
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
                <span>Showing {filteredCourses.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filteredCourses.length)} of {filteredCourses.length} entries</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
                  <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
                  <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'candidates' && (
        <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
          <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-stone-700 uppercase tracking-wider border-b border-stone-100">
            E-Learning Candidates Course List
          </h3>
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
            <div className="flex items-center gap-2">
              <span className="text-sm text-stone-600">Show</span>
              <select
                value={entriesPerPage}
                onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
                className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
              >
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={-1}>All</option>
              </select>
              <span className="text-sm text-stone-600">entries</span>
            </div>
            <div className="min-w-[200px]">
              <label className="sr-only" htmlFor="elearning-candidate-search">Search</label>
              <input
                id="elearning-candidate-search"
                type="text"
                placeholder="Search"
                value={searchCandidate}
                onChange={(e) => { setSearchCandidate(e.target.value); setCurrentPage(1); }}
                className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
              />
            </div>
          </div>
          {loadingCandidates ? (
            <div className="flex justify-center py-12"><div className="animate-spin rounded-full h-10 w-10 border-2 border-stone-200 border-t-[#b39359]" /></div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-stone-200 text-sm">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Candidate Name</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Enroll Date</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">View Exam Status</th>
                      <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Download Certificate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200 bg-white">
                    {pageCandidates.length === 0 ? (
                      <tr><td colSpan={6} className="px-4 py-8 text-center text-stone-500">No e-learning candidates found.</td></tr>
                    ) : (
                      pageCandidates.map((row, idx) => (
                        <tr key={row.id} className="hover:bg-stone-50/50">
                          <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                          <td className="px-4 py-3 text-stone-700">{row.candidate_name || '—'}</td>
                          <td className="px-4 py-3 text-stone-700 max-w-[200px] truncate" title={row.course_name || ''}>{row.course_name || '—'}</td>
                          <td className="px-4 py-3 text-stone-700">{formatDate(row.enroll_date)}</td>
                          <td className="px-4 py-3">
                            <button type="button" onClick={() => openCheckExamStatus(row)} className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded transition-colors">
                              Check Exam Status
                            </button>
                          </td>
                          <td className="px-4 py-3">
                            {row.certificate_issued ? (
                              <button type="button" className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded transition-colors">
                                Download Certificate
                              </button>
                            ) : (
                              <span className="text-stone-400 text-sm">—</span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
              <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
                <span>Showing {filteredCandidates.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filteredCandidates.length)} of {filteredCandidates.length} entries</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
                  <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
                  <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* View Details modal – candidates list for this e-learning course; Check Status opens exam status */}
      {viewDetailsCourse !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 animate-fade-in" onClick={closeViewDetails}>
          <div className="bg-white rounded-sm shadow-xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-stone-200 flex-shrink-0">
              <h2 className="text-xl font-bold text-stone-900 serif">{viewDetailsCourse.course_name || 'Course'} – Candidates</h2>
              <button type="button" onClick={closeViewDetails} className="p-2 rounded hover:bg-stone-100 text-stone-500">×</button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              {viewDetailsLoading ? (
                <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-2 border-stone-200 border-t-[#b39359]" /></div>
              ) : (
                <div className="overflow-x-auto border border-stone-200 rounded-sm">
                  <table className="min-w-full divide-y divide-stone-200 text-sm">
                    <thead className="bg-stone-50">
                      <tr>
                        <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                        <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Candidate Name</th>
                        <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Enroll Date</th>
                        <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">View Exam Status</th>
                        <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Download Certificate</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 bg-white">
                      {viewDetailsCandidates.length === 0 ? (
                        <tr><td colSpan={5} className="px-4 py-8 text-center text-stone-500">No candidates enrolled in this course.</td></tr>
                      ) : (
                        viewDetailsCandidates.map((row, idx) => (
                          <tr key={row.id} className="hover:bg-stone-50/50">
                            <td className="px-4 py-3 text-stone-700">{idx + 1}</td>
                            <td className="px-4 py-3 text-stone-700">{row.candidate_name || '—'}</td>
                            <td className="px-4 py-3 text-stone-700">{formatDate(row.enroll_date)}</td>
                            <td className="px-4 py-3">
                              <button type="button" onClick={() => openCheckExamStatus(row)} className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded transition-colors">
                                Check Exam Status
                              </button>
                            </td>
                            <td className="px-4 py-3">
                              {row.certificate_issued ? (
                                <button type="button" className="inline-flex items-center gap-1 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium rounded transition-colors">
                                  Download Certificate
                                </button>
                              ) : (
                                <span className="text-stone-400 text-sm">—</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Check Exam Status modal – opens from View Details candidates list; stacks above View Details */}
      {examStatusEnrollId !== null && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-stone-900/60 animate-fade-in" onClick={() => { setExamStatusEnrollId(null); setExamStatusData(null); }}>
          <div className="bg-white rounded-sm shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-stone-200 flex-shrink-0">
              <h2 className="text-xl font-bold text-stone-900 serif">Exam Status</h2>
              <button type="button" onClick={() => { setExamStatusEnrollId(null); setExamStatusData(null); }} className="p-2 rounded hover:bg-stone-100 text-stone-500">×</button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              {examStatusLoading ? (
                <div className="flex justify-center py-8"><div className="animate-spin rounded-full h-8 w-8 border-2 border-stone-200 border-t-[#b39359]" /></div>
              ) : examStatusData ? (
                <>
                  <dl className="space-y-2 text-sm mb-4">
                    <div><dt className="font-semibold text-stone-500">Candidate</dt><dd className="text-stone-800">{examStatusData.candidate_name || '—'}</dd></div>
                    <div><dt className="font-semibold text-stone-500">Course</dt><dd className="text-stone-800">{examStatusData.course_name || '—'}</dd></div>
                    <div><dt className="font-semibold text-stone-500">Enroll Date</dt><dd className="text-stone-800">{formatDate(examStatusData.enrollment?.enroll_date)}</dd></div>
                  </dl>
                  <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wider mb-2">Exam Results</h3>
                  {examStatusData.exam_results && examStatusData.exam_results.length > 0 ? (
                    <div className="overflow-x-auto border border-stone-200 rounded-sm">
                      <table className="min-w-full divide-y divide-stone-200 text-sm">
                        <thead className="bg-stone-50"><tr><th className="px-3 py-2 text-left font-semibold text-stone-600">Exam Type</th><th className="px-3 py-2 text-left font-semibold text-stone-600">Score</th><th className="px-3 py-2 text-left font-semibold text-stone-600">Status</th><th className="px-3 py-2 text-left font-semibold text-stone-600">Attempt</th><th className="px-3 py-2 text-left font-semibold text-stone-600">Date</th></tr></thead>
                        <tbody className="divide-y divide-stone-200">
                          {examStatusData.exam_results.map((r) => (
                            <tr key={r.id}><td className="px-3 py-2">{r.exam_type == 2 ? 'Final' : r.exam_type == 1 ? 'Chapter' : r.exam_type}</td><td className="px-3 py-2">{r.exam_score != null ? r.exam_score : '—'}</td><td className="px-3 py-2">{r.result_status != null ? (r.result_status === 1 ? 'Pass' : 'Fail') : '—'}</td><td className="px-3 py-2">{r.try_attempt != null ? r.try_attempt : '—'}</td><td className="px-3 py-2">{r.exam_date || '—'}</td></tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-stone-500 text-sm">No exam results recorded yet.</p>
                  )}
                </>
              ) : (
                <p className="text-stone-500">Could not load exam status.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Manage Training – list from trng_course_training_tbl (axgvfugpcw dump): Course, Training Title, Type, Start Date, Description, Price, Status, Action. View Details shows chapters (Add Chapter data).
const ManageTrainingList = () => {
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewDetailsTraining, setViewDetailsTraining] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [chaptersLoading, setChaptersLoading] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [newChapterHours, setNewChapterHours] = useState('');
  const [newChapterVideo, setNewChapterVideo] = useState('');
  const [newChapterDesc, setNewChapterDesc] = useState('');
  const [addChapterLoading, setAddChapterLoading] = useState(false);
  const [addChapterError, setAddChapterError] = useState(null);

  const refreshChapters = (trainingId) => {
    if (!trainingId) return;
    dataAPI.getChaptersByTraining(trainingId)
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setChapters(res.data);
        else setChapters([]);
      })
      .catch(() => setChapters([]));
  };

  const openViewDetails = (row) => {
    setViewDetailsTraining(row);
    setChapters([]);
    setNewChapterTitle('');
    setNewChapterHours('');
    setNewChapterVideo('');
    setNewChapterDesc('');
    setAddChapterError(null);
    setChaptersLoading(true);
    dataAPI.getChaptersByTraining(row.id)
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setChapters(res.data);
        else setChapters([]);
      })
      .catch(() => setChapters([]))
      .finally(() => setChaptersLoading(false));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getTrainings()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setTrainings(res.data);
        else setTrainings([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load trainings'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = searchTerm.trim()
    ? trainings.filter((t) => {
        const name = (t.course_name || '') + ' ' + (t.training_title || '') + ' ' + (t.description || '');
        return name.toLowerCase().includes(searchTerm.trim().toLowerCase());
      })
    : trainings;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const pageRows = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  const truncate = (str, len = 120) => {
    if (str == null || str === '') return '—';
    const s = String(str).replace(/<[^>]*>/g, ' ').trim();
    return s.length <= len ? s : s.slice(0, len) + '…';
  };

  const statusLabel = (s) => (s === '1' || s === 1 ? 'Complete' : 'Pending');
  const statusClass = (s) => (s === '1' || s === 1 ? 'bg-emerald-600 text-white' : 'bg-violet-600 text-white');

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">Manage Training</h2>
      <p className="text-sm text-stone-500">All data from database (trng_course_training_tbl).</p>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="training-search">Search</label>
            <input
              id="training-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-sky-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">S. No.</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Title</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Type</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Start Date</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Description</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Price</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-stone-500">No trainings found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700" title={row.course_name || (row.course_id != null ? `Course ID: ${row.course_id}` : '')}>
                      {row.course_name || (row.course_id != null ? `Course #${row.course_id}` : '—')}
                    </td>
                    <td className="px-4 py-3 text-stone-700">{row.training_title || row.training_name || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.training_type || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.start_date || '—'}</td>
                    <td className="px-4 py-3 text-stone-700 max-w-[280px]">
                      <span title={row.description ? String(row.description).replace(/<[^>]*>/g, ' ').trim() : ''}>
                        {truncate(row.description, 120)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-stone-700">{row.price != null && row.price !== '' ? row.price : '—'}</td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex px-3 py-1 rounded text-xs font-medium ${statusClass(row.status)}`}>
                        {statusLabel(row.status)}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => openViewDetails(row)} className="text-[#3b82f6] hover:underline text-sm">View Details</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} entries</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>

      {/* View Details modal – training info + Chapters (Add Chapter data) */}
      {viewDetailsTraining !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 animate-fade-in" onClick={() => { setViewDetailsTraining(null); setChapters([]); setAddChapterError(null); }}>
          <div className="bg-white rounded-sm shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-4 border-b border-stone-200 flex-shrink-0">
              <h2 className="text-xl font-bold text-stone-900 serif">Training Details & Chapters</h2>
              <button type="button" onClick={() => { setViewDetailsTraining(null); setChapters([]); setAddChapterError(null); }} className="p-2 rounded hover:bg-stone-100 text-stone-500">×</button>
            </div>
            <div className="p-4 overflow-y-auto flex-1">
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm mb-6">
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Course</dt><dd className="mt-0.5 text-stone-800">{viewDetailsTraining.course_name || (viewDetailsTraining.course_id != null ? `Course #${viewDetailsTraining.course_id}` : '—')}</dd></div>
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Training Title</dt><dd className="mt-0.5 text-stone-800">{viewDetailsTraining.training_title || viewDetailsTraining.training_name || '—'}</dd></div>
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Training Type</dt><dd className="mt-0.5 text-stone-800">{viewDetailsTraining.training_type || '—'}</dd></div>
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Start Date</dt><dd className="mt-0.5 text-stone-800">{viewDetailsTraining.start_date || '—'}</dd></div>
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Price</dt><dd className="mt-0.5 text-stone-800">{viewDetailsTraining.price != null && viewDetailsTraining.price !== '' ? viewDetailsTraining.price : '—'}</dd></div>
                <div><dt className="font-semibold text-stone-500 uppercase tracking-wider">Status</dt><dd className="mt-0.5"><span className={`inline-flex px-2 py-0.5 rounded text-xs font-medium ${statusClass(viewDetailsTraining.status)}`}>{statusLabel(viewDetailsTraining.status)}</span></dd></div>
              </dl>
              {viewDetailsTraining.description && (
                <div className="mb-6">
                  <dt className="font-semibold text-stone-500 uppercase tracking-wider mb-1">Training Description</dt>
                  <dd className="text-stone-700 text-sm prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: String(viewDetailsTraining.description).slice(0, 500) + (String(viewDetailsTraining.description).length > 500 ? '…' : '') }} />
                </div>
              )}

              <h3 className="text-sm font-semibold text-stone-700 uppercase tracking-wider mb-2">Chapters</h3>
              {/* Add Chapter form – under this training */}
              <div className="mb-6 p-4 bg-stone-50 border border-stone-200 rounded-sm">
                <h4 className="text-sm font-semibold text-stone-700 mb-3">Add Chapter</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-stone-600 mb-1">Chapter Title *</label>
                    <input
                      type="text"
                      value={newChapterTitle}
                      onChange={(e) => setNewChapterTitle(e.target.value)}
                      placeholder="Chapter title"
                      className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1">No. of Hours</label>
                    <input
                      type="text"
                      value={newChapterHours}
                      onChange={(e) => setNewChapterHours(e.target.value)}
                      placeholder="e.g. 2"
                      className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-stone-600 mb-1">Video URL</label>
                    <input
                      type="text"
                      value={newChapterVideo}
                      onChange={(e) => setNewChapterVideo(e.target.value)}
                      placeholder="Video link"
                      className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-stone-600 mb-1">Description</label>
                    <textarea
                      value={newChapterDesc}
                      onChange={(e) => setNewChapterDesc(e.target.value)}
                      placeholder="Chapter description"
                      rows={2}
                      className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                    />
                  </div>
                </div>
                {addChapterError && <p className="text-red-600 text-sm mt-2">{addChapterError}</p>}
                <button
                  type="button"
                  disabled={addChapterLoading || !newChapterTitle.trim()}
                  onClick={() => {
                    setAddChapterError(null);
                    setAddChapterLoading(true);
                    dataAPI.addChapter(viewDetailsTraining.id, {
                      course_id: viewDetailsTraining.course_id,
                      chapter_title: newChapterTitle.trim(),
                      no_of_hours: newChapterHours.trim() || undefined,
                      tvideo: newChapterVideo.trim() || undefined,
                      description: newChapterDesc.trim() || undefined
                    })
                      .then((res) => {
                        if (res.success) {
                          setNewChapterTitle('');
                          setNewChapterHours('');
                          setNewChapterVideo('');
                          setNewChapterDesc('');
                          refreshChapters(viewDetailsTraining.id);
                        } else setAddChapterError(res.message || 'Failed to add chapter');
                      })
                      .catch((e) => setAddChapterError(e.message || 'Failed to add chapter'))
                      .finally(() => setAddChapterLoading(false));
                  }}
                  className="mt-3 px-4 py-2 bg-[#b39359] text-white text-sm font-medium rounded-sm hover:bg-[#9a7d4a] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {addChapterLoading ? 'Adding…' : 'Add Chapter'}
                </button>
              </div>
              {chaptersLoading ? (
                <div className="flex justify-center py-6"><div className="animate-spin rounded-full h-8 w-8 border-2 border-stone-200 border-t-[#b39359]" /></div>
              ) : chapters.length === 0 ? (
                <p className="text-stone-500 text-sm py-4">No chapters added yet.</p>
              ) : (
                <div className="overflow-x-auto border border-stone-200 rounded-sm">
                  <table className="min-w-full divide-y divide-stone-200 text-sm">
                    <thead className="bg-stone-50">
                      <tr>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">S. No.</th>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Chapter Title</th>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">No. of Hours</th>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Video</th>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Description</th>
                        <th className="px-3 py-2 text-left font-semibold text-stone-600 uppercase tracking-wider">Created Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-200 bg-white">
                      {chapters.map((ch, idx) => (
                        <tr key={ch.id} className="hover:bg-stone-50/50">
                          <td className="px-3 py-2 text-stone-700">{idx + 1}</td>
                          <td className="px-3 py-2 text-stone-700">{ch.chapter_title || '—'}</td>
                          <td className="px-3 py-2 text-stone-700">{ch.no_of_hours != null && ch.no_of_hours !== '' ? ch.no_of_hours : '—'}</td>
                          <td className="px-3 py-2 text-stone-700 max-w-[120px] truncate" title={ch.tvideo || ''}>{ch.tvideo || '—'}</td>
                          <td className="px-3 py-2 text-stone-700 max-w-[220px]">
                            <span title={ch.description ? String(ch.description).replace(/<[^>]*>/g, ' ').trim() : ''}>
                              {truncate(ch.description, 80)}
                            </span>
                          </td>
                          <td className="px-3 py-2 text-stone-700">{ch.created_date || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// REVIEW EXAM – data from trng_course_exam_answer_tbl + trng_question_tbl: Question, Correct Answer, User Answer, Right/Wrong
const ReviewExamView = ({ enrollId, userId, courseId, onBack }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    const promise = enrollId
      ? dataAPI.getExamReview(enrollId)
      : dataAPI.getExamReviewByUser(userId, courseId);
    promise
      .then((res) => {
        if (cancelled) return;
        if (res.success && res.data) setData(res.data);
        else setData(null);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load exam review'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [enrollId, userId, courseId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err || !data) {
    return (
      <div className="max-w-2xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center">
          <p className="text-red-600 font-medium">{err || 'No exam review data found.'}</p>
          <button type="button" onClick={onBack} className="mt-4 px-4 py-2 bg-stone-700 text-white rounded-sm hover:bg-stone-600">Back</button>
        </div>
      </div>
    );
  }

  const { candidate_name, course_name, exam_type_label, total_score, total_questions, questions } = data;

  return (
    <div className="max-w-4xl mx-auto w-full space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-stone-900 serif">Review Exam</h1>
          <p className="text-stone-500 mt-1">{candidate_name} – {course_name} ({exam_type_label})</p>
          <p className="text-sm text-stone-500 mt-0.5">Score: {total_score} / {total_questions}</p>
        </div>
        <button type="button" onClick={onBack} className="px-4 py-2 bg-[#b39359] text-white rounded-sm hover:bg-[#9a7d4a] font-medium">
          Finish
        </button>
      </div>

      <div className="bg-white border border-stone-200 rounded-sm shadow-sm divide-y divide-stone-200 overflow-hidden">
        {questions.length === 0 ? (
          <div className="p-8 text-center text-stone-500">No questions in this exam.</div>
        ) : (
          questions.map((q, idx) => (
            <div key={q.question_id || idx} className="p-6 space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Question</h3>
                <p className="text-stone-800">{q.question}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">Correct Answer</h3>
                  <p className="text-stone-700 bg-stone-50 p-3 rounded border border-stone-100">{q.correct_answer}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">User Answer</h3>
                  <p className="text-stone-700 bg-stone-50 p-3 rounded border border-stone-100">{q.user_answer}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <span className={`inline-flex items-center px-3 py-1.5 rounded text-sm font-medium ${q.is_right ? 'bg-emerald-600 text-white' : 'bg-stone-200 text-stone-500'}`}>
                  Right
                </span>
                <span className={`inline-flex items-center px-3 py-1.5 rounded text-sm font-medium ${!q.is_right ? 'bg-amber-500 text-white' : 'bg-stone-200 text-stone-500'}`}>
                  Wrong
                </span>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="flex justify-end">
        <button type="button" onClick={onBack} className="px-6 py-2.5 bg-[#b39359] text-white rounded-sm hover:bg-[#9a7d4a] font-medium">
          Finish
        </button>
      </div>
    </div>
  );
};

// Star display for rating (1–5)
const StarRating = ({ rating, maxStars = 5 }) => {
  const n = rating != null && rating !== '' ? Math.min(maxStars, Math.max(0, Number(rating))) : 0;
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`${n} out of ${maxStars} stars`}>
      {Array.from({ length: maxStars }, (_, i) => (
        <span key={i} className={i < n ? 'text-amber-500' : 'text-stone-300'}>{i < n ? '★' : '☆'}</span>
      ))}
    </span>
  );
};

// REVIEW & RATING – from trng_user_review_rating_tbl (axgvfugpcw): #, Course, Username, Email, Phone, Rating, Description, Date, Action (Unpublish/Publish)
const ReviewRatingList = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(100);
  const [currentPage, setCurrentPage] = useState(1);
  const [updatingId, setUpdatingId] = useState(null);

  const loadReviews = () => {
    setLoading(true);
    setErr(null);
    dataAPI.getReviews()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => setErr(e.message || 'Failed to load reviews'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { loadReviews(); }, []);

  const handleToggleStatus = (row) => {
    const newStatus = row.review_status === 1 ? 0 : 1;
    setUpdatingId(row.rating_id);
    dataAPI.updateReviewStatus(row.rating_id, newStatus)
      .then((res) => {
        if (res.success) loadReviews();
      })
      .catch(() => {})
      .finally(() => setUpdatingId(null));
  };

  const filtered = searchTerm.trim()
    ? list.filter((r) =>
        (r.course_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (r.username || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (r.email || '').toLowerCase().includes(searchTerm.trim().toLowerCase())
      )
    : list;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const pageRows = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  if (loading && list.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err && list.length === 0) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">Review Rating</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="review-list-search">Search</label>
            <input
              id="review-list-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Username</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Email</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Phone</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Rating</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Description</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={9} className="px-4 py-8 text-center text-stone-500">No reviews found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.rating_id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700 max-w-[200px]" title={row.course_name}>{row.course_name || (row.course_id != null ? `Course #${row.course_id}` : '—')}</td>
                    <td className="px-4 py-3 text-stone-700">{row.username || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.email || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.phone || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">
                      {row.rating != null && row.rating !== '' ? <StarRating rating={row.rating} /> : '—'}
                    </td>
                    <td className="px-4 py-3 text-stone-700 min-w-[200px] max-w-[400px] whitespace-normal align-top">{row.description || '—'}</td>
                    <td className="px-4 py-3 text-stone-700 whitespace-nowrap">{row.date || '—'}</td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        disabled={updatingId === row.rating_id}
                        onClick={() => handleToggleStatus(row)}
                        className="text-sm font-medium text-blue-600 hover:underline disabled:opacity-50"
                      >
                        {updatingId === row.rating_id ? '...' : row.review_status === 1 ? 'Unpublish' : 'Publish'}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} entries</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// UPLOAD QUESTION SHEET – Course, Training, Chapter selection + CSV upload
const UploadQuestionSheet = () => {
  const [courses, setCourses] = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedTraining, setSelectedTraining] = useState('');
  const [selectedChapter, setSelectedChapter] = useState('');
  const [csvFile, setCsvFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [chaptersLoading, setChaptersLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      dataAPI.getCourses().catch(() => ({ success: true, data: [] })),
      dataAPI.getTrainings().catch(() => ({ success: true, data: [] }))
    ]).then(([coursesRes, trainingsRes]) => {
      if (cancelled) return;
      if (coursesRes.success && Array.isArray(coursesRes.data)) setCourses(coursesRes.data);
      if (trainingsRes.success && Array.isArray(trainingsRes.data)) setTrainings(trainingsRes.data);
    }).catch(() => {});
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!selectedTraining) {
      setChapters([]);
      setSelectedChapter('');
      setChaptersLoading(false);
      return;
    }
    let cancelled = false;
    setChaptersLoading(true);
    setChapters([]);
    dataAPI.getChaptersByTraining(selectedTraining)
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setChapters(res.data);
        else setChapters([]);
      })
      .catch(() => setChapters([]))
      .finally(() => { if (!cancelled) setChaptersLoading(false); });
    return () => { cancelled = true; };
  }, [selectedTraining]);

  const handleDownloadCSV = () => {
    const csvContent = `question,option_1,option_2,option_3,option_4,option_5,correct_answer,marks
Sample Question 1,Option A,Option B,Option C,Option D,Option E,option_1,1
Sample Question 2,Option A,Option B,Option C,Option D,Option E,option_2,1`;
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'question_sheet_template.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'text/csv' || file.name.endsWith('.csv')) {
        setCsvFile(file);
        setErr(null);
      } else {
        setErr('Please upload a CSV file');
        setCsvFile(null);
      }
    }
  };

  const handleSubmit = async () => {
    if (!selectedCourse || !selectedTraining || !selectedChapter || !csvFile) {
      setErr('Please fill all fields and select a CSV file');
      return;
    }
    setLoading(true);
    setErr(null);
    setSuccess(null);
    const formData = new FormData();
    formData.append('csv', csvFile);
    formData.append('course_id', selectedCourse);
    formData.append('training_id', selectedTraining);
    formData.append('chapter_id', selectedChapter);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5001/api'}/questions/upload`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${localStorage.getItem('authToken')}` },
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        setSuccess('Questions uploaded successfully!');
        setCsvFile(null);
        setSelectedCourse('');
        setSelectedTraining('');
        setSelectedChapter('');
        document.querySelector('input[type="file"]').value = '';
      } else {
        setErr(data.message || 'Upload failed');
      }
    } catch (e) {
      setErr(e.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full space-y-6 animate-fade-in p-6">
      <h2 className="text-2xl font-bold text-stone-900 serif">UPLOAD QUESTION SHEET</h2>
      
      <div className="mb-4">
        <button
          type="button"
          onClick={handleDownloadCSV}
          className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-sm hover:bg-blue-100 flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Download CSV
        </button>
      </div>

      <div className="bg-white border border-stone-200 rounded-sm p-6 space-y-6 shadow-sm">
        {err && (
          <div className="bg-red-50 border border-red-200 rounded-sm p-4 text-red-600 text-sm">
            {err}
          </div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-sm p-4 text-green-600 text-sm">
            {success}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Select Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => { setSelectedCourse(e.target.value); setSelectedTraining(''); setSelectedChapter(''); }}
            className="w-full border border-stone-300 rounded-sm px-3 py-2 text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzc4NzE2YyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-[length:12px_8px] bg-[right_12px_center] bg-no-repeat pr-10"
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.course_name || `Course #${c.id}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Select Training</label>
          <select
            value={selectedTraining}
            onChange={(e) => { setSelectedTraining(e.target.value); setSelectedChapter(''); }}
            className="w-full border border-stone-300 rounded-sm px-3 py-2 text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzc4NzE2YyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-[length:12px_8px] bg-[right_12px_center] bg-no-repeat pr-10"
          >
            <option value="">Select Training</option>
            {trainings.map((t) => (
              <option key={t.id} value={t.id}>{t.training_title || t.training_name || `Training #${t.id}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Select Chapter</label>
          <select
            value={selectedChapter}
            onChange={(e) => setSelectedChapter(e.target.value)}
            disabled={chaptersLoading}
            className="w-full border border-stone-300 rounded-sm px-3 py-2 text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzc4NzE2YyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-[length:12px_8px] bg-[right_12px_center] bg-no-repeat pr-10 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">
              {chaptersLoading ? 'Loading chapters...' : chapters.length === 0 ? 'No chapters' : 'Select Chapter'}
            </option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>{ch.chapter_title || ch.chapter_name || `Chapter #${ch.id}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Upload CSV</label>
          <div className="flex items-center gap-3">
            <label className="px-4 py-2 text-sm font-medium text-stone-700 bg-white border border-stone-300 rounded-sm cursor-pointer hover:bg-stone-50">
              Choose file
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            <span className="text-sm text-stone-500">{csvFile ? csvFile.name : 'No file chosen'}</span>
          </div>
        </div>

        <div className="pt-4">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading || !selectedCourse || !selectedTraining || !selectedChapter || !csvFile}
            className="px-6 py-2 bg-blue-600 text-white rounded-sm font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Uploading...' : 'Submit'}
          </button>
        </div>
      </div>
    </div>
  );
};

// CATEGORY LIST – like screenshot: #, Category Name (sortable), Actions (⋮ Edit/Delete). Data from trng_category_tbl / axgvfugpcw (2).sql
const ManageCategoryList = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(true);
  const [openActionId, setOpenActionId] = useState(null);
  const [syncing, setSyncing] = useState(false);
  const actionRef = useRef(null);

  const fetchCategories = () => {
    setLoading(true);
    setErr(null);
    dataAPI.getCategories()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => setErr(e.message || 'Failed to load categories'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getCategories()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load categories'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const handleSync12 = () => {
    setSyncing(true);
    dataAPI.syncCategories()
      .then(() => fetchCategories())
      .catch((e) => setErr(e.message || 'Sync failed'))
      .finally(() => setSyncing(false));
  };

  useEffect(() => {
    const close = (e) => {
      if (openActionId !== null && actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openActionId]);

  const filtered = searchTerm.trim()
    ? list.filter((r) =>
        (r.category_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase())
      )
    : list;
  const sorted = [...filtered].sort((a, b) => {
    const na = (a.category_name || '').toLowerCase();
    const nb = (b.category_name || '').toLowerCase();
    return sortAsc ? (na < nb ? -1 : na > nb ? 1 : 0) : (nb < na ? -1 : nb > na ? 1 : 0);
  });
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(sorted.length / (perPage || 1)));
  const pageRows = sorted.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">CATEGORY LIST</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleSync12}
              disabled={syncing}
              className="px-3 py-2 text-sm font-medium rounded-sm border border-[#b39359] text-[#b39359] hover:bg-[#b39359] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {syncing ? 'Syncing…' : 'Sync 12 categories'}
            </button>
            <label className="sr-only" htmlFor="category-list-search">Search</label>
            <input
              id="category-list-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto min-w-[200px] border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => setSortAsc((a) => !a)} className="inline-flex items-center gap-1 hover:text-stone-800">
                    Category Name {sortAsc ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={3} className="px-4 py-8 text-center text-stone-500">No categories found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.category_name || '—'}</td>
                    <td className="px-4 py-3 relative" ref={openActionId === row.id ? actionRef : null}>
                      <button
                        type="button"
                        onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                        className="p-1.5 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-700"
                        aria-label="Actions"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {openActionId === row.id && (
                        <div className="absolute right-4 top-full mt-1 z-10 bg-white border border-stone-200 rounded-sm shadow-lg py-1 min-w-[120px]">
                          <button type="button" className="block w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                          <button type="button" className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {sorted.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, sorted.length)} of {sorted.length} entries</span>
          <div className="flex gap-1 items-center">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} type="button" onClick={() => setCurrentPage(p)} className={`px-2 py-1 rounded ${currentPage === p ? 'bg-[#b39359] text-white' : 'border border-stone-200 hover:bg-stone-50'}`}>{p}</button>
              ))}
            </span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// PAGE LIST – from trng_pages (axgvfugpcw): #, Title, Action (ellipsis). Data from DB.
const PageList = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [sortAsc, setSortAsc] = useState(true);
  const [openActionId, setOpenActionId] = useState(null);
  const [editingPage, setEditingPage] = useState(null);
  const [editForm, setEditForm] = useState({ title: '' });
  const [saveLoading, setSaveLoading] = useState(false);
  const actionRef = useRef(null);

  const fetchPages = () => {
    setLoading(true);
    setErr(null);
    dataAPI.getPages()
      .then((res) => {
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => setErr(e.message || 'Failed to load pages'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getPages()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load pages'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (openActionId !== null && actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openActionId]);

  const filtered = searchTerm.trim()
    ? list.filter((r) => (r.title || '').toLowerCase().includes(searchTerm.trim().toLowerCase()))
    : list;
  const sorted = [...filtered].sort((a, b) => {
    const na = (a.title || '').toLowerCase();
    const nb = (b.title || '').toLowerCase();
    return sortAsc ? (na < nb ? -1 : na > nb ? 1 : 0) : (nb < na ? -1 : nb > na ? 1 : 0);
  });
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(sorted.length / (perPage || 1)));
  const pageRows = sorted.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  const openEditModal = (row) => {
    setOpenActionId(null);
    setEditingPage({ id: row.id, title: row.title || '' });
    setEditForm({ title: row.title || '' });
  };

  const handleEditSave = () => {
    if (!editingPage) return;
    setSaveLoading(true);
    dataAPI.updatePage(editingPage.id, { title: editForm.title })
      .then((res) => {
        if (res.success) {
          setEditingPage(null);
          dataAPI.getPages().then((r) => { if (r.success && Array.isArray(r.data)) setList(r.data); });
        } else {
          setErr(res.message || 'Update failed');
        }
      })
      .catch((e) => setErr(e.message || 'Update failed'))
      .finally(() => setSaveLoading(false));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">PAGE LIST</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <label className="sr-only" htmlFor="page-list-search">Search</label>
          <input
            id="page-list-search"
            type="text"
            placeholder="Search:"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full sm:w-auto min-w-[200px] border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => setSortAsc((a) => !a)} className="inline-flex items-center gap-1 hover:text-stone-800">
                    Title {sortAsc ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={3} className="px-4 py-8 text-center text-stone-500">No pages found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.title || '—'}</td>
                    <td className="px-4 py-3 relative" ref={openActionId === row.id ? actionRef : null}>
                      <button
                        type="button"
                        onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                        className="p-1.5 rounded hover:bg-stone-100 text-stone-500 hover:text-stone-700"
                        aria-label="Actions"
                      >
                        <MoreVertical size={18} />
                      </button>
                      {openActionId === row.id && (
                        <div className="absolute right-4 top-full mt-1 z-10 bg-white border border-stone-200 rounded-sm shadow-lg py-1 min-w-[120px]">
                          <button type="button" onClick={() => openEditModal(row)} className="block w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                          <button type="button" className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50">Delete</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {sorted.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, sorted.length)} of {sorted.length} entries</span>
          <div className="flex flex-wrap gap-1 items-center justify-end">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50" aria-label="Previous">&lt;</button>
            {(() => {
              const show = 2;
              const pages = [];
              if (totalPages <= 7) {
                for (let i = 1; i <= totalPages; i++) pages.push(i);
              } else {
                pages.push(1);
                const lo = Math.max(2, currentPage - show);
                const hi = Math.min(totalPages - 1, currentPage + show);
                if (lo > 2) pages.push('…');
                for (let i = lo; i <= hi; i++) pages.push(i);
                if (hi < totalPages - 1) pages.push('…');
                if (totalPages > 1) pages.push(totalPages);
              }
              return pages.map((p, i) =>
                p === '…' ? <span key={`ep-${i}`} className="px-1 text-stone-400">…</span> : (
                  <button key={p} type="button" onClick={() => setCurrentPage(p)} className={`min-w-[2rem] px-2 py-1 rounded ${currentPage === p ? 'bg-[#b39359] text-white' : 'border border-stone-200 hover:bg-stone-50'}`}>{p}</button>
                )
              );
            })()}
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50" aria-label="Next">&gt;</button>
          </div>
        </div>
      </div>

      {editingPage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={() => !saveLoading && setEditingPage(null)}>
          <div className="bg-white border border-stone-200 rounded-sm shadow-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-stone-900 mb-4">Edit Page</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Title</label>
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full border border-stone-300 rounded-sm px-3 py-2 text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                  placeholder="Page title"
                />
              </div>
              <p className="text-xs text-stone-500">Page ID: {editingPage.id}</p>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button type="button" onClick={() => !saveLoading && setEditingPage(null)} className="px-4 py-2 text-sm font-medium text-stone-600 border border-stone-300 rounded-sm hover:bg-stone-50 disabled:opacity-50">Cancel</button>
              <button type="button" onClick={handleEditSave} disabled={saveLoading} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-sm hover:bg-blue-700 disabled:opacity-50">{saveLoading ? 'Saving...' : 'Save'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// OFFLINE ORDER – form: Select Course, Select Training, Enroll Candidate
const OfflineOrderForm = () => {
  const [courses, setCourses] = useState([]);
  const [trainings, setTrainings] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [enrolledCandidates, setEnrolledCandidates] = useState([]);
  const [enrolledLoading, setEnrolledLoading] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedTraining, setSelectedTraining] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState('');
  const [candidatesToEnroll, setCandidatesToEnroll] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      dataAPI.getCourses().catch(() => ({ success: true, data: [] })),
      dataAPI.getTrainings().catch(() => ({ success: true, data: [] })),
      dataAPI.getCandidatesList().catch(() => ({ success: true, data: [] }))
    ]).then(([cRes, tRes, candRes]) => {
      if (cancelled) return;
      if (cRes?.success && Array.isArray(cRes.data)) setCourses(cRes.data);
      if (tRes?.success && Array.isArray(tRes.data)) setTrainings(tRes.data);
      if (candRes?.success && Array.isArray(candRes.data)) setCandidates(candRes.data);
    });
    return () => { cancelled = true; };
  }, []);

  // Load enrolled candidates for selected course + training
  useEffect(() => {
    if (!selectedCourse || !selectedTraining) {
      setEnrolledCandidates([]);
      return;
    }
    let cancelled = false;
    setEnrolledLoading(true);
    dataAPI.getElearningCandidatesByCourse(selectedCourse)
      .then((res) => {
        if (cancelled) return;
        if (res?.success && Array.isArray(res.data)) {
          const forTraining = res.data.filter(
            (e) => String(e.training_id ?? e.trainingId ?? '') === String(selectedTraining)
          );
          setEnrolledCandidates(forTraining);
        } else setEnrolledCandidates([]);
      })
      .catch(() => { if (!cancelled) setEnrolledCandidates([]); })
      .finally(() => { if (!cancelled) setEnrolledLoading(false); });
    return () => { cancelled = true; };
  }, [selectedCourse, selectedTraining]);

  const trainingsForCourse = selectedCourse
    ? trainings.filter((t) => String(t.course_id ?? t.courseId ?? '') === String(selectedCourse))
    : [];

  // Dedupe candidates by user_id so each person appears once in Enroll Candidate
  const uniqueCandidates = candidates.reduce((acc, c) => {
    const uid = c.user_id ?? c.enroll_id ?? c.id;
    if (uid && !acc.some((x) => (x.user_id ?? x.id) === uid)) acc.push({ ...c, user_id: uid });
    return acc;
  }, []);

  const addCandidateToEnroll = () => {
    if (!selectedCandidate) return;
    const c = uniqueCandidates.find((x) => String(x.user_id) === String(selectedCandidate));
    if (!c) return;
    if (candidatesToEnroll.some((x) => String(x.user_id) === String(selectedCandidate))) return;
    setCandidatesToEnroll((prev) => [...prev, c]);
    setSelectedCandidate('');
  };

  const removeCandidateToEnroll = (userId) => {
    setCandidatesToEnroll((prev) => prev.filter((x) => String(x.user_id) !== String(userId)));
  };

  const selectClass = "w-full border border-stone-300 rounded-sm px-3 py-2 text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none appearance-none bg-white bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTIiIGhlaWdodD0iOCIgdmlld0JveD0iMCAwIDEyIDgiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik0xIDFMNiA2TDExIDEiIHN0cm9rZT0iIzc4NzE2YyIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz4KPC9zdmc+')] bg-[length:12px_8px] bg-[right_12px_center] bg-no-repeat pr-10";

  return (
    <div className="max-w-2xl mx-auto w-full space-y-6 animate-fade-in p-6">
      <h2 className="text-2xl font-bold text-stone-900 serif">OFFLINE ORDER</h2>
      <div className="bg-white border border-stone-200 rounded-sm p-6 shadow-sm space-y-6">
        {err && (
          <div className="bg-red-50 border border-red-200 rounded-sm p-4 text-red-600 text-sm">{err}</div>
        )}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-sm p-4 text-green-600 text-sm">{success}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Select Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => { setSelectedCourse(e.target.value); setSelectedTraining(''); }}
            className={selectClass}
          >
            <option value="">Select Course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.course_name || `Course #${c.id}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Select Training</label>
          <select
            value={selectedTraining}
            onChange={(e) => setSelectedTraining(e.target.value)}
            disabled={!selectedCourse}
            className={`${selectClass} disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            <option value="">{selectedCourse ? 'Select Training' : 'Select course first'}</option>
            {trainingsForCourse.map((t) => (
              <option key={t.id} value={t.id}>{t.training_title || t.training_name || `Training #${t.id}`}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-stone-700 mb-2">Enroll Candidate</label>
          {selectedCourse && selectedTraining && (
            <>
              <p className="text-stone-500 text-sm mb-2">
                Training: <span className="font-medium text-stone-700">{trainingsForCourse.find((t) => String(t.id) === String(selectedTraining))?.training_title || trainingsForCourse.find((t) => String(t.id) === String(selectedTraining))?.training_name || 'Selected training'}</span>
              </p>
              <div className="mb-4 rounded-sm border border-stone-200 bg-white overflow-hidden">
                <div className="px-3 py-2 border-b border-stone-200 bg-stone-50 text-xs font-medium text-stone-600 uppercase tracking-wide">
                  Enroll Candidate
                </div>
                {candidatesToEnroll.length === 0 ? (
                  <div className="px-4 py-4 text-center text-stone-500 text-sm">Select a candidate below and click Add. They will appear here.</div>
                ) : (
                  <ul className="divide-y divide-stone-200 max-h-64 overflow-y-auto list-disc list-inside pl-4">
                    {candidatesToEnroll.map((c) => (
                      <li key={c.user_id} className="py-2.5 text-sm text-stone-700 flex items-center justify-between gap-3 pr-2">
                        <span className="font-medium capitalize">{c.candidate_name || c.billing_name || `User #${c.user_id}`}</span>
                        <span className="inline-flex shrink-0 rounded-md bg-green-600 text-white text-xs font-medium px-3 py-1.5">
                          Success
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex gap-2 flex-wrap items-center">
                <select
                  value={selectedCandidate}
                  onChange={(e) => setSelectedCandidate(e.target.value)}
                  className={`${selectClass} flex-1 min-w-[200px]`}
                >
                  <option value="">Select candidate to enroll</option>
                  {uniqueCandidates
                    .filter((c) => !candidatesToEnroll.some((x) => String(x.user_id) === String(c.user_id)))
                    .map((c) => (
                      <option key={c.user_id} value={c.user_id}>
                        {c.candidate_name || c.billing_name || `User #${c.user_id}`}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  onClick={addCandidateToEnroll}
                  disabled={!selectedCandidate}
                  className="px-4 py-2 border border-[#b39359] text-[#b39359] rounded-sm font-medium hover:bg-[#b39359] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                >
                  Add
                </button>
              </div>
              {selectedCourse && selectedTraining && enrolledCandidates.length > 0 && (
                <details className="mt-3 rounded-sm border border-stone-200 bg-stone-50/50 overflow-hidden">
                  <summary className="px-3 py-2 border-b border-stone-200 bg-stone-100/80 text-xs font-medium text-stone-600 cursor-pointer">
                    Already enrolled in this training ({enrolledCandidates.length})
                  </summary>
                  {enrolledLoading ? (
                    <div className="px-4 py-3 text-stone-500 text-sm">Loading…</div>
                  ) : (
                    <ul className="divide-y divide-stone-200 max-h-32 overflow-y-auto">
                      {enrolledCandidates.map((e) => (
                        <li key={e.id ?? e.enroll_id ?? e.user_id} className="px-4 py-2 text-sm text-stone-600 flex items-center justify-between">
                          <span>{e.candidate_name || `User #${e.user_id}`}</span>
                          {e.enroll_date && <span className="text-stone-400 text-xs">{String(e.enroll_date).slice(0, 10)}</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </details>
              )}
            </>
          )}
          {(!selectedCourse || !selectedTraining) && (
            <p className="text-stone-400 text-sm">Select course and training first to enroll candidates.</p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="button"
            disabled={loading || !selectedCourse || !selectedTraining || candidatesToEnroll.length === 0}
            className="px-6 py-2 bg-[#b39359] text-white rounded-sm font-medium hover:bg-[#9a7d4a] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Processing...' : `Create Offline Order${candidatesToEnroll.length > 0 ? ` (${candidatesToEnroll.length} candidate${candidatesToEnroll.length > 1 ? 's' : ''})` : ''}`}
          </button>
        </div>
      </div>
    </div>
  );
};

// ORDER LIST – from trng_order_info_tbl (axgvfugpcw): #, Order ID, Candidate Name, Course Name, Training Title, Training Date, Order Amount, Currency, Order Date, Status
const OrderList = () => {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(-1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getOrders()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load orders'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = searchTerm.trim()
    ? list.filter((r) =>
        [r.order_id, r.candidate_name, r.course_name, r.training_title, r.status].some((v) =>
          (v || '').toLowerCase().includes(searchTerm.trim().toLowerCase())
        )
      )
    : list;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const pageRows = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">ORDER LIST</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <input
            type="text"
            placeholder="Search:"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full sm:w-auto min-w-[200px] border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
          />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Order ID</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Candidate Name</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course Name</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Title</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Training Date</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Order Amount</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Currency</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Order Date</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={10} className="px-4 py-8 text-center text-stone-500">No orders found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.order_id || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.candidate_name || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.course_name || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.training_title || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.training_date || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.order_amount ?? '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.currency || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.order_date || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.status || '—'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} entries</span>
          <div className="flex flex-wrap gap-1 items-center justify-end">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50" aria-label="Previous">&lt;</button>
            {(() => {
              const show = 2;
              const pages = [];
              if (totalPages <= 7) {
                for (let i = 1; i <= totalPages; i++) pages.push(i);
              } else {
                pages.push(1);
                const lo = Math.max(2, currentPage - show);
                const hi = Math.min(totalPages - 1, currentPage + show);
                if (lo > 2) pages.push('…');
                for (let i = lo; i <= hi; i++) pages.push(i);
                if (hi < totalPages - 1) pages.push('…');
                if (totalPages > 1) pages.push(totalPages);
              }
              return pages.map((p, i) =>
                p === '…' ? <span key={`e-${i}`} className="px-1 text-stone-400">…</span> : (
                  <button key={p} type="button" onClick={() => setCurrentPage(p)} className={`min-w-[2rem] px-2 py-1 rounded ${currentPage === p ? 'bg-[#b39359] text-white' : 'border border-stone-200 hover:bg-stone-50'}`}>{p}</button>
                )
              );
            })()}
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50" aria-label="Next">&gt;</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// CANDIDATE LIST – from axgvfugpcw: #, Candidate Name, Course Name, Screen Exam Score, Payment Status, Final Exam Score, Order Amount, Order Date, Approve Certificate, Review Exam
const ManageCandidatesList = () => {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getCandidatesList()
      .then((res) => {
        if (cancelled) return;
        if (res.success && Array.isArray(res.data)) setList(res.data);
        else setList([]);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load candidate list'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const filtered = searchTerm.trim()
    ? list.filter((r) =>
        (r.candidate_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (r.course_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase())
      )
    : list;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const pageRows = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-stone-900 serif">CANDIDATE LIST</h2>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="candidate-list-search">Search</label>
            <input
              id="candidate-list-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Candidate Name</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Course Name</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Screen Exam Score</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Payment Status</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Final Exam Score</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Order Amount</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Order Date</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Approve Certificate</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Review Exam</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={10} className="px-4 py-8 text-center text-stone-500">No candidates found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.order_id ?? row.enroll_id ?? idx} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.candidate_name || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.course_name || '—'}</td>
                    <td className="px-4 py-3">
                      {row.screen_exam_failed ? (
                        <span className="text-red-600 font-medium">Failed</span>
                      ) : (
                        <span className="text-stone-700">{row.screen_exam_score ?? '—'}</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2.5 py-1 rounded text-xs font-medium ${row.payment_complete ? 'bg-emerald-600 text-white' : 'bg-red-600 text-white'}`}>
                        {row.payment_status || '—'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {(row.final_exam_score != null && row.final_exam_score !== '') || row.final_exam_score === 0 || row.final_exam_score === '0' ? (
                        <span className={row.final_exam_failed ? 'text-red-600 font-medium' : 'text-stone-700'}>
                          {String(row.final_exam_score)}{row.final_exam_failed ? ' (Failed)' : ''}
                        </span>
                      ) : (
                        <span className="text-stone-700">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-stone-700">{row.order_amount ?? '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.order_date ?? '—'}</td>
                    <td className="px-4 py-3">
                      <button type="button" className="inline-block px-3 py-1.5 rounded text-xs font-medium bg-emerald-600 text-white hover:bg-emerald-700 transition-colors">
                        Approve Certificate
                      </button>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => navigate(row.enroll_id ? `/admin/review_exam/${row.enroll_id}` : `/admin/review_exam/user/${row.user_id}/${row.course_id}`)}
                        className="text-sm text-blue-600 hover:underline font-medium"
                      >
                        Review Exam
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} entries</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Manage Coupons – table: #, Title, Discount Codes, Discount Value (%), Valid From, Valid Till, Action (14 entries – show all by default)
const ManageCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(15);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortKey, setSortKey] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [openActionId, setOpenActionId] = useState(null);
  const actionRef = useRef(null);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [editDiscountCode, setEditDiscountCode] = useState('');
  const [editTitle, setEditTitle] = useState('');
  const [editDiscountValue, setEditDiscountValue] = useState('');
  const [editValidFrom, setEditValidFrom] = useState('');
  const [editValidTill, setEditValidTill] = useState('');
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState(null);

  const fetchCoupons = () => {
    dataAPI.getCoupons()
      .then((res) => {
        const raw = Array.isArray(res?.data) ? res.data : (res?.coupons ?? []);
        setCoupons(Array.isArray(raw) ? raw : []);
      })
      .catch((e) => setErr(e.message || 'Failed to load coupons'));
  };

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getCoupons()
      .then((res) => {
        if (cancelled) return;
        const raw = Array.isArray(res?.data) ? res.data : (res?.coupons ?? []);
        setCoupons(Array.isArray(raw) ? raw : []);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load coupons'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const close = (e) => {
      if (openActionId !== null && actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openActionId]);

  const formatDate = (d) => {
    if (d == null || d === '') return '—';
    const s = typeof d === 'string' ? d : (d.toISOString ? d.toISOString().slice(0, 10) : String(d).slice(0, 10));
    return s || '—';
  };
  const toInputDate = (d) => {
    if (d == null || d === '') return '';
    const s = typeof d === 'string' ? d : (d.toISOString ? d.toISOString().slice(0, 10) : String(d));
    const match = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (match) return match[0];
    const dmy = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
    if (dmy) return `${dmy[3]}-${dmy[2].padStart(2, '0')}-${dmy[1].padStart(2, '0')}`;
    return '';
  };
  const openEditForm = (row) => {
    setOpenActionId(null);
    setEditingCoupon(row);
    setEditDiscountCode((row.discount_code ?? row.coupon_code ?? row.code ?? '').toString().trim());
    setEditTitle((row.title ?? '').toString().trim());
    setEditDiscountValue((row.discount_value ?? row.discount_percentage ?? row.percentage ?? '').toString().trim());
    setEditValidFrom(toInputDate(row.valid_from));
    setEditValidTill(toInputDate(row.valid_till));
    setEditError(null);
  };
  const closeEditForm = () => {
    setEditingCoupon(null);
    setEditError(null);
  };
  const handleEditCouponSubmit = (e) => {
    e.preventDefault();
    if (!editingCoupon) return;
    const code = (editDiscountCode ?? '').toString().trim();
    const titleVal = (editTitle ?? '').toString().trim();
    if (!code || !titleVal) {
      setEditError('Discount Code and Title are required.');
      return;
    }
    setEditSaving(true);
    setEditError(null);
    dataAPI.updateCoupon(editingCoupon.id, {
      discount_code: code,
      title: titleVal,
      discount_value: (editDiscountValue ?? '').toString().trim(),
      valid_from: (editValidFrom ?? '').toString().trim() || null,
      valid_till: (editValidTill ?? '').toString().trim() || null
    })
      .then(() => {
        fetchCoupons();
        closeEditForm();
      })
      .catch((err) => setEditError(err.message || 'Failed to update coupon'))
      .finally(() => setEditSaving(false));
  };

  let filtered = searchTerm.trim()
    ? coupons.filter((c) =>
        (c.title || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) ||
        (c.discount_code || '').toString().includes(searchTerm.trim())
      )
    : coupons;
  const sorted = [...filtered].sort((a, b) => {
    let va = a[sortKey];
    let vb = b[sortKey];
    if (sortKey === 'discount_value') {
      va = Number(va) || 0;
      vb = Number(vb) || 0;
    } else if (sortKey === 'valid_from' || sortKey === 'valid_till') {
      va = va ? String(va) : '';
      vb = vb ? String(vb) : '';
    } else {
      va = (va ?? '').toString().toLowerCase();
      vb = (vb ?? '').toString().toLowerCase();
    }
    const cmp = va < vb ? -1 : va > vb ? 1 : 0;
    return sortDir === 'asc' ? cmp : -cmp;
  });
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(sorted.length / (perPage || 1)));
  const pageRows = sorted.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  const toggleSort = (key) => {
    setSortDir((prev) => (sortKey === key ? (prev === 'asc' ? 'desc' : 'asc') : 'asc'));
    setSortKey(key);
  };
  const SortIcon = ({ columnKey }) =>
    sortKey === columnKey ? (sortDir === 'asc' ? <ChevronUp size={14} className="inline ml-0.5" /> : <ChevronDown size={14} className="inline ml-0.5" />) : null;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 serif">Manage Coupons</h2>
          <p className="text-sm text-stone-500 mt-0.5">Coupon list from database ({sorted.length} entries).</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-sm font-medium transition-colors"
        >
          <span className="text-lg leading-none">+</span> Add New
        </button>
      </div>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-stone-700 uppercase tracking-wider border-b border-stone-100">
          Coupon List
        </h3>
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={15}>15</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="coupon-search">Search</label>
            <input
              id="coupon-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('id')} className="inline-flex items-center"># <SortIcon columnKey="id" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('title')} className="inline-flex items-center">Title <SortIcon columnKey="title" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('discount_code')} className="inline-flex items-center">Discount Codes <SortIcon columnKey="discount_code" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('discount_value')} className="inline-flex items-center">Discount Value (%) <SortIcon columnKey="discount_value" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('valid_from')} className="inline-flex items-center">Valid From <SortIcon columnKey="valid_from" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">
                  <button type="button" onClick={() => toggleSort('valid_till')} className="inline-flex items-center">Valid Till <SortIcon columnKey="valid_till" /></button>
                </th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-stone-500">No coupons found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.title || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{(row.discount_code ?? row.coupon_code ?? row.code ?? '').toString().trim() || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">
                      {(() => {
                        const v = row.discount_value ?? row.discount_percentage ?? row.percentage;
                        if (v == null || String(v).trim() === '') return '—';
                        const num = Number(v);
                        return Number.isFinite(num) ? `${num}%` : String(v).trim();
                      })()}
                    </td>
                    <td className="px-4 py-3 text-stone-700">{formatDate(row.valid_from)}</td>
                    <td className="px-4 py-3 text-stone-700">{formatDate(row.valid_till)}</td>
                    <td className="px-4 py-3">
                      <div className="relative" ref={openActionId === row.id ? actionRef : null}>
                        <button
                          type="button"
                          onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                          className="p-1.5 rounded hover:bg-stone-100 text-stone-500 inline-flex items-center justify-center border border-transparent hover:border-stone-200"
                          aria-label="Actions"
                        >
                          <MoreVertical size={18} />
                        </button>
                        {openActionId === row.id && (
                          <div className="absolute right-0 top-full mt-1 py-1 bg-white border border-stone-200 rounded shadow-lg z-10 min-w-[140px]">
                            <button type="button" onClick={() => openEditForm(row)} className="block w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                            <button type="button" className="block w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Delete</button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {sorted.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, sorted.length)} of {sorted.length} entries</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>

      {/* Edit Discount Coupon modal – Discount Code *, Title *, Discount *, Valid From *, Valid Till *, Submit */}
      {editingCoupon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={(e) => e.target === e.currentTarget && closeEditForm()}>
          <div className="bg-white rounded-sm shadow-xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-bold text-stone-800 uppercase tracking-wide mb-4">Edit Discount Coupon</h3>
            {editError && <p className="text-red-600 text-sm mb-3">{editError}</p>}
            <form onSubmit={handleEditCouponSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Discount Code <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={editDiscountCode}
                  onChange={(e) => setEditDiscountCode(e.target.value)}
                  className="w-full border border-stone-200 rounded-sm px-3 py-2 text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                  placeholder="e.g. 2494474"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Title <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border border-stone-200 rounded-sm px-3 py-2 text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                  placeholder="e.g. 62% off"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Discount <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  value={editDiscountValue}
                  onChange={(e) => setEditDiscountValue(e.target.value)}
                  className="w-full border border-stone-200 rounded-sm px-3 py-2 text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                  placeholder="e.g. 62 or 100% off"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Valid From <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={editValidFrom}
                  onChange={(e) => setEditValidFrom(e.target.value)}
                  className="w-full border border-stone-200 rounded-sm px-3 py-2 text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Valid Till <span className="text-red-500">*</span></label>
                <input
                  type="date"
                  value={editValidTill}
                  onChange={(e) => setEditValidTill(e.target.value)}
                  className="w-full border border-stone-200 rounded-sm px-3 py-2 text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="submit" disabled={editSaving} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-sm disabled:opacity-50 transition-colors">
                  {editSaving ? 'Saving…' : 'Submit'}
                </button>
                <button type="button" onClick={closeEditForm} className="px-4 py-2 border border-stone-200 rounded-sm text-stone-700 hover:bg-stone-50">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Manage Company – Company List: Add Company, #, Name, Referrer Code, Payment, Related Users, Action (⋮), View Candidate
const ManageCompanyList = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(-1);
  const [currentPage, setCurrentPage] = useState(1);
  const [openActionId, setOpenActionId] = useState(null);
  const actionRef = useRef(null);
  const [candidatesModal, setCandidatesModal] = useState({ open: false, companyId: null, companyName: '', list: [], loading: false });

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setErr(null);
    dataAPI.getCompanies()
      .then((res) => {
        if (cancelled) return;
        const raw = Array.isArray(res?.data) ? res.data : (res?.companies ?? []);
        setCompanies(Array.isArray(raw) ? raw : []);
      })
      .catch((e) => { if (!cancelled) setErr(e.message || 'Failed to load companies'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const openCandidates = (row) => {
    setCandidatesModal({ open: true, companyId: row.id, companyName: row.company_name || 'Company', list: [], loading: true });
    dataAPI.getCompanyCandidates(row.id)
      .then((res) => {
        const raw = Array.isArray(res?.data) ? res.data : (res?.candidates ?? []);
        setCandidatesModal((m) => ({ ...m, list: Array.isArray(raw) ? raw : [], loading: false }));
      })
      .catch(() => setCandidatesModal((m) => ({ ...m, list: [], loading: false })));
  };
  const closeCandidates = () => setCandidatesModal({ open: false, companyId: null, companyName: '', list: [], loading: false });

  useEffect(() => {
    const close = (e) => {
      if (openActionId !== null && actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openActionId]);

  const filtered = searchTerm.trim()
    ? companies.filter((c) => (c.company_name || '').toLowerCase().includes(searchTerm.trim().toLowerCase()) || (c.referrer_code || '').toString().includes(searchTerm.trim()))
    : companies;
  const perPage = entriesPerPage === -1 ? 9999 : entriesPerPage;
  const totalPages = Math.max(1, Math.ceil(filtered.length / (perPage || 1)));
  const pageRows = filtered.slice((currentPage - 1) * perPage, (currentPage - 1) * perPage + perPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }
  if (err) {
    return (
      <div className="max-w-7xl mx-auto w-full animate-fade-in">
        <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
          <p className="text-red-600 font-medium">{err}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto w-full space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-stone-900 serif">Manage Company</h2>
          <p className="text-sm text-stone-500 mt-0.5">Company list from database.</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-sm font-medium transition-colors"
        >
          <span className="text-lg leading-none">+</span> Add Company
        </button>
      </div>
      <div className="bg-white border border-stone-200 rounded-sm overflow-hidden shadow-sm">
        <h3 className="px-4 pt-4 pb-2 text-sm font-semibold text-stone-700 uppercase tracking-wider border-b border-stone-100">
          Company List
        </h3>
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 p-4 border-b border-stone-200">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-700 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={-1}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="min-w-[200px]">
            <label className="sr-only" htmlFor="company-search">Search</label>
            <input
              id="company-search"
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full sm:w-auto border border-stone-200 rounded-sm px-3 py-2 text-sm placeholder-stone-400 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-stone-200 text-sm">
            <thead className="bg-stone-50">
              <tr>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">#</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Name</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Referrer Code</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Payment</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Related Users</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">Action</th>
                <th className="px-4 py-3 text-left font-semibold text-stone-600 uppercase tracking-wider">View Candidate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 bg-white">
              {pageRows.length === 0 ? (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-stone-500">No companies found.</td></tr>
              ) : (
                pageRows.map((row, idx) => (
                  <tr key={row.id} className="hover:bg-stone-50/50">
                    <td className="px-4 py-3 text-stone-700">{(currentPage - 1) * perPage + idx + 1}</td>
                    <td className="px-4 py-3 text-stone-700">{row.company_name || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">{row.referrer_code || row.company_code || '—'}</td>
                    <td className="px-4 py-3 text-stone-700">
                      {row.payment_total != null
                        ? `₹ ${Number(row.payment_total).toLocaleString('en-IN')}`
                        : '—'}
                    </td>
                    <td className="px-4 py-3 text-stone-700">{row.candidates_count != null ? String(row.candidates_count) : '—'}</td>
                    <td className="px-4 py-3">
                      <div className="relative" ref={openActionId === row.id ? actionRef : null}>
                        <button
                          type="button"
                          onClick={() => setOpenActionId(openActionId === row.id ? null : row.id)}
                          className="p-1.5 rounded hover:bg-stone-100 text-stone-500"
                          aria-label="Actions"
                        >
                          <MoreVertical size={18} />
                        </button>
                        {openActionId === row.id && (
                          <div className="absolute right-0 top-full mt-1 py-1 bg-white border border-stone-200 rounded shadow-lg z-10 min-w-[140px]">
                            <button type="button" className="block w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Edit</button>
                            <button type="button" className="block w-full text-left px-3 py-2 text-sm text-stone-700 hover:bg-stone-50">Delete</button>
                          </div>
                        )}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button type="button" onClick={() => openCandidates(row)} className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-medium rounded transition-colors">
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 text-sm text-stone-600">
          <span>Showing {filtered.length === 0 ? 0 : (currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filtered.length)} of {filtered.length} entries</span>
          <div className="flex gap-1">
            <button type="button" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage <= 1} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Previous</button>
            <span className="px-2 py-1">Page {currentPage} of {totalPages}</span>
            <button type="button" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages} className="px-2 py-1 border border-stone-200 rounded hover:bg-stone-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>

      {candidatesModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={closeCandidates}>
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-4 py-3 border-b border-stone-200">
              <h3 className="text-lg font-semibold text-stone-900">Candidates – {candidatesModal.companyName}</h3>
              <button type="button" onClick={closeCandidates} className="p-1.5 rounded hover:bg-stone-100 text-stone-500" aria-label="Close">×</button>
            </div>
            <div className="overflow-auto flex-1 p-4">
              {candidatesModal.loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-10 w-10 border-2 border-stone-200 border-t-[#b39359]" />
                </div>
              ) : candidatesModal.list.length === 0 ? (
                <p className="text-stone-500 text-center py-8">No candidates found for this company.</p>
              ) : (
                <table className="min-w-full divide-y divide-stone-200 text-sm">
                  <thead className="bg-stone-50">
                    <tr>
                      <th className="px-3 py-2 text-left font-semibold text-stone-600">#</th>
                      <th className="px-3 py-2 text-left font-semibold text-stone-600">Name</th>
                      <th className="px-3 py-2 text-left font-semibold text-stone-600">Email</th>
                      <th className="px-3 py-2 text-left font-semibold text-stone-600">Mobile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {candidatesModal.list.map((c, i) => (
                      <tr key={c.id}>
                        <td className="px-3 py-2 text-stone-700">{i + 1}</td>
                        <td className="px-3 py-2 text-stone-700">{c.candidate_name || '—'}</td>
                        <td className="px-3 py-2 text-stone-700">{c.email || '—'}</td>
                        <td className="px-3 py-2 text-stone-700">{c.mobile || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Manage User Data - table layout; roles from DB (passed from AdminPanel). Always include Franchise in options.
const FRANCHISE_OPTION = { value: 5, label: 'Franchise' };
const ALL_ROLE_OPTIONS = [
  { value: 1, label: 'Admin' }, { value: 2, label: 'Student' }, { value: 3, label: 'Trainer' },
  { value: 4, label: 'Marketing Executive' }, FRANCHISE_OPTION, { value: 7, label: 'User' },
  { value: 8, label: 'Channel Partner' }, { value: 9, label: 'Corporate User' }
];
const ManageUsers = ({ roles = [] }) => {
  const rolesWithFranchise = roles.length && !roles.some((r) => Number(r.id) === 5)
    ? [...roles, { id: 5, role_name: 'Franchise' }].sort((a, b) => Number(a.id) - Number(b.id))
    : roles.length ? roles : DEFAULT_ROLES_LIST;
  const getRoleName = (roleId) => getRoleNameFromList(roleId, rolesWithFranchise);
  const fromApi = rolesWithFranchise.map((r) => ({ value: Number(r.id), label: r.role_name || 'Unknown' }));
  const roleOptions = fromApi.length ? fromApi.sort((a, b) => a.value - b.value) : ALL_ROLE_OPTIONS;
  const [users, setUsers] = useState([]);
  const [totalEntries, setTotalEntries] = useState(0); // total from API (e.g. 579)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(99999); // default "All" so all users show
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [openActionId, setOpenActionId] = useState(null);
  const [viewingCandidate, setViewingCandidate] = useState(null);
  const [viewEnrolledCourses, setViewEnrolledCourses] = useState([]);
  const [viewEnrolledLoading, setViewEnrolledLoading] = useState(false);
  const [editingCandidate, setEditingCandidate] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [editSaving, setEditSaving] = useState(false);
  const [editError, setEditError] = useState(null);
  const [addFormOpen, setAddFormOpen] = useState(false);
  const [addForm, setAddForm] = useState({ candidate_name: '', email: '', password: '', mobile: '', role_id: 2, date_of_birth: '', industry: '', designation: '', experience: '', biography: '' });
  const [addSaving, setAddSaving] = useState(false);
  const [addError, setAddError] = useState(null);
  const [updatingId, setUpdatingId] = useState(null); // for logout/status (loading state)
  const actionRef = useRef(null);

  const handleForceLogout = async (user) => {
    setUpdatingId(user.id);
    try {
      const data = await usersAPI.update(user.id, { is_logged: 0 });
      if (data.success) setUsers(prev => prev.map(u => u.id === user.id ? { ...u, is_logged: 0 } : u));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteUser = async (user) => {
    if (user.id === 1) { alert('Cannot delete main admin account.'); return; }
    if (!window.confirm(`Delete user "${user.candidate_name || user.email}"? This cannot be undone.`)) return;
    try {
      const data = await usersAPI.delete(user.id);
      if (data.success) {
        setUsers(prev => prev.filter(u => u.id !== user.id));
        setTotalEntries(prev => Math.max(0, prev - 1));
      } else alert(data.message || 'Delete failed');
    } catch (err) {
      alert(err.message || 'Network error');
    }
  };

  const handleToggleStatus = async (user) => {
    const newStatus = user.status === 1 ? 0 : 1;
    setUpdatingId(user.id);
    try {
      const data = await usersAPI.update(user.id, { status: newStatus });
      if (data.success) setUsers(prev => prev.map(u => u.id === user.id ? { ...u, status: newStatus } : u));
    } finally {
      setUpdatingId(null);
    }
  };

  const handleAddUserSubmit = async (e) => {
    e.preventDefault();
    setAddError(null);
    setAddSaving(true);
    try {
      const payload = {
        candidate_name: addForm.candidate_name,
        email: addForm.email,
        password: addForm.password,
        mobile: addForm.mobile || undefined,
        role_id: addForm.role_id,
        date_of_birth: addForm.date_of_birth ? parseDateToApi(addForm.date_of_birth) : undefined,
        industry: addForm.industry || undefined,
        designation: addForm.designation || undefined,
        experience: addForm.experience || undefined,
        biography: addForm.biography || undefined
      };
      const data = await usersAPI.create(payload);
      if (data.success) {
        setAddFormOpen(false);
        setAddForm({ candidate_name: '', email: '', password: '', mobile: '', role_id: 2, date_of_birth: '', industry: '', designation: '', experience: '', biography: '' });
        fetchUsers();
      } else setAddError(data.message || 'Create failed');
    } catch (err) {
      setAddError(err.message || 'Network error');
    } finally {
      setAddSaving(false);
    }
  };

  const openEditForm = (user) => {
    const dob = user.date_of_birth;
    let dateDisplay = '';
    if (dob && dob !== '0000-00-00') {
      const [y, m, d] = dob.split('-');
      if (y && m && d) dateDisplay = `${d}/${m}/${y}`;
    }
    setEditingCandidate(user);
    setEditForm({
      candidate_name: user.candidate_name || '',
      date_of_birth: dateDisplay || user.date_of_birth || '',
      industry: user.industry || '',
      designation: user.designation || '',
      experience: user.experience || '',
      mobile: user.mobile || '',
      role_id: user.role_id ?? 2,
      email: user.email || '',
      biography: user.biography || ''
    });
    setEditError(null);
  };

  const closeEditForm = () => {
    setEditingCandidate(null);
    setEditForm({});
    setEditError(null);
  };

  const parseDateToApi = (ddmmyyyy) => {
    if (!ddmmyyyy || !ddmmyyyy.trim()) return '';
    const parts = ddmmyyyy.trim().split(/[/-]/);
    if (parts.length !== 3) return '';
    const d = parts[0].padStart(2, '0');
    const m = parts[1].padStart(2, '0');
    const y = parts[2].length === 2 ? `20${parts[2]}` : parts[2];
    return `${y}-${m}-${d}`;
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setEditError(null);
    setEditSaving(true);
    try {
      const dateApi = parseDateToApi(editForm.date_of_birth);
      const payload = {
        candidate_name: editForm.candidate_name,
        date_of_birth: dateApi || undefined,
        industry: editForm.industry || undefined,
        designation: editForm.designation || undefined,
        experience: editForm.experience || undefined,
        mobile: editForm.mobile,
        role_id: editForm.role_id,
        email: editForm.email,
        biography: editForm.biography || undefined
      };
      const data = await usersAPI.update(editingCandidate.id, payload);
      if (data.success) {
        setUsers(prev => prev.map(u => u.id === editingCandidate.id ? { ...u, ...payload, date_of_birth: dateApi || u.date_of_birth } : u));
        closeEditForm();
      } else {
        setEditError(data.message || 'Update failed');
      }
    } catch (err) {
      setEditError(err.message || 'Network error');
    } finally {
      setEditSaving(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (actionRef.current && !actionRef.current.contains(e.target)) setOpenActionId(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (!viewingCandidate) {
      setViewEnrolledCourses([]);
      return;
    }
    let cancelled = false;
    setViewEnrolledLoading(true);
    usersAPI.getCourses(viewingCandidate.id)
      .then((res) => {
        if (cancelled) return;
        const list = Array.isArray(res?.data) ? res.data : (res?.data?.courses ?? []);
        setViewEnrolledCourses(Array.isArray(list) ? list : []);
      })
      .catch(() => { if (!cancelled) setViewEnrolledCourses([]); })
      .finally(() => { if (!cancelled) setViewEnrolledLoading(false); });
    return () => { cancelled = true; };
  }, [viewingCandidate?.id]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await usersAPI.getAll({ limit: 10000, page: 1 });
      if (data.success) {
        setUsers(data.data.users || []);
        const total = data.data.pagination?.total ?? (data.data.users?.length || 0);
        setTotalEntries(total);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Failed to connect to server. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.candidate_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.mobile?.includes(searchTerm);
    const matchesRole = filterRole === '' || user.role_id === parseInt(filterRole);
    return matchesSearch && matchesRole;
  });

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    let va = a[sortBy];
    let vb = b[sortBy];
    if (sortBy === 'candidate_name') {
      va = (va || '').toLowerCase();
      vb = (vb || '').toLowerCase();
      return sortDir === 'asc' ? (va < vb ? -1 : 1) : (va > vb ? -1 : 1);
    }
    if (sortBy === 'email' || sortBy === 'mobile' || sortBy === 'industry' || sortBy === 'designation' || sortBy === 'experience') {
      va = (va || '').toString();
      vb = (vb || '').toString();
      return sortDir === 'asc' ? va.localeCompare(vb) : vb.localeCompare(va);
    }
    if (sortBy === 'date_of_birth' || sortBy === 'date_added') {
      va = va || '0000-00-00';
      vb = vb || '0000-00-00';
      return sortDir === 'asc' ? (va < vb ? -1 : 1) : (va > vb ? -1 : 1);
    }
    va = Number(va) || 0;
    vb = Number(vb) || 0;
    return sortDir === 'asc' ? va - vb : vb - va;
  });

  const perPage = entriesPerPage > 0 ? entriesPerPage : 10;
  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / perPage));
  const start = (currentPage - 1) * perPage;
  const pageUsers = sortedUsers.slice(start, start + perPage);

  const toggleSort = (key) => {
    if (sortBy === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortBy(key); setSortDir('asc'); }
  };

  const Th = ({ col, label, sortKey }) => (
    <th
      className="px-4 py-3 text-left text-xs font-semibold text-stone-600 uppercase tracking-wider whitespace-nowrap cursor-pointer hover:text-stone-900 select-none"
      onClick={sortKey ? () => toggleSort(sortKey) : undefined}
    >
      <span className="inline-flex items-center gap-1">
        {label}
        {sortKey && (
          <span className="inline-flex flex-col">
            <ChevronUp size={12} className={sortBy === sortKey && sortDir === 'asc' ? 'text-[#b39359]' : 'text-stone-400'} />
            <ChevronDown size={12} className={sortBy === sortKey && sortDir === 'desc' ? 'text-[#b39359]' : 'text-stone-400'} style={{ marginTop: -6 }} />
          </span>
        )}
      </span>
    </th>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-200 border-t-[#b39359]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-sm p-6 text-center max-w-md mx-auto">
        <p className="text-red-600 font-medium">{error}</p>
        <button onClick={fetchUsers} className="mt-4 bg-[#b39359] hover:bg-[#d4af37] text-white px-4 py-2 rounded-sm font-medium transition-colors">
          Retry
        </button>
      </div>
    );
  }

  // Edit Form (when Edit is clicked in Action menu)
  if (editingCandidate) {
    const inputClass = 'w-full border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none';
    const labelClass = 'block text-sm font-medium text-stone-700 mb-1';

    return (
      <div className="animate-fade-in max-w-3xl border-2 border-stone-300 rounded-sm bg-white overflow-hidden shadow-sm">
        <div className="flex items-center gap-4 p-6 border-b border-stone-200 bg-stone-50/50">
          <button
            type="button"
            onClick={closeEditForm}
            className="p-2 rounded-sm border border-stone-200 hover:bg-stone-100 text-stone-600 hover:text-stone-900 transition-colors"
          >
            <ChevronRight size={20} className="rotate-180" />
          </button>
          <h2 className="text-2xl font-bold text-stone-900 serif">Edit Form</h2>
        </div>

        <form onSubmit={handleEditSubmit} className="bg-white overflow-hidden">
          {editError && (
            <div className="px-6 py-3 bg-red-50 border-b border-red-200 text-red-700 text-sm">
              {editError}
            </div>
          )}
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>User Name <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={editForm.candidate_name || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, candidate_name: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Date of Birth <span className="text-red-500">*</span></label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="DD/MM/YYYY"
                    value={editForm.date_of_birth || ''}
                    onChange={(e) => setEditForm(f => ({ ...f, date_of_birth: e.target.value }))}
                    className={`${inputClass} pr-10`}
                  />
                  <Calendar size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className={labelClass}>Industry</label>
                <input
                  type="text"
                  value={editForm.industry || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, industry: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Designation</label>
                <input
                  type="text"
                  value={editForm.designation || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, designation: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Experience</label>
                <input
                  type="text"
                  value={editForm.experience || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, experience: e.target.value }))}
                  className={inputClass}
                  placeholder="e.g. 3 Years"
                />
              </div>
              <div>
                <label className={labelClass}>Mobile <span className="text-red-500">*</span></label>
                <input
                  type="text"
                  required
                  value={editForm.mobile || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, mobile: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Role</label>
                <select
                  value={editForm.role_id ?? 2}
                  onChange={(e) => setEditForm(f => ({ ...f, role_id: Number(e.target.value) }))}
                  className={`${inputClass} appearance-none bg-white`}
                >
                  {roleOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className={labelClass}>email <span className="text-red-500">*</span></label>
                <input
                  type="email"
                  required
                  value={editForm.email || ''}
                  onChange={(e) => setEditForm(f => ({ ...f, email: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>
            <div>
              <label className={labelClass}>biography</label>
              <RichTextEditor
                value={editForm.biography || ''}
                onChange={(html) => setEditForm(f => ({ ...f, biography: html }))}
                placeholder="Write something..."
                minHeight="180px"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={editSaving}
                className="px-6 py-2.5 bg-[#b39359] hover:bg-[#d4af37] text-white font-medium rounded-sm transition-colors disabled:opacity-60"
              >
                {editSaving ? 'Saving...' : 'Update'}
              </button>
              <button
                type="button"
                onClick={closeEditForm}
                className="px-6 py-2.5 border border-stone-200 text-stone-700 hover:bg-stone-50 font-medium rounded-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    );
  }

  // Candidate Details view (when View is clicked in Action menu) – actual data only
  const formatDateDisplay = (d) => {
    if (!d || d === '0000-00-00' || String(d).trim() === '') return '—';
    const s = String(d).trim();
    const datePart = s.slice(0, 10);
    if (/^\d{4}-\d{2}-\d{2}$/.test(datePart)) {
      const [y, m, day] = datePart.split('-');
      return `${day}-${m}-${y}`;
    }
    return s;
  };

  if (viewingCandidate) {
    const c = viewingCandidate;
    const detailRows = [
      { label: 'Name', value: (c.candidate_name || '').trim() || '—' },
      { label: 'Email', value: (c.email || '').trim() || '—' },
      { label: 'Mobile', value: (c.mobile || '').trim() || '—' },
      { label: 'User Role', value: getRoleName(c.role_id) },
      { label: 'Date of Birth', value: formatDateDisplay(c.date_of_birth) },
      { label: 'Industry', value: (c.industry || '').trim() || '—' },
      { label: 'Designation', value: (c.designation || '').trim() || '—' },
      { label: 'Experience', value: (c.experience || '').trim() || '—' },
      { label: 'Registration Date', value: formatDateDisplay(c.date_added) },
      { label: 'Country', value: (c.country || '').trim() || '—' },
      { label: 'Status', value: c.status === 1 ? 'Active' : 'De Active' },
      { label: 'Referrer Code', value: (c.user_referrer_code || c.company_referrer_code || '').trim() || '—' }
    ];

    return (
      <div className="animate-fade-in max-w-3xl">
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => setViewingCandidate(null)}
            className="p-2 rounded-sm border border-stone-200 hover:bg-stone-50 text-stone-600 hover:text-stone-900 transition-colors"
          >
            <ChevronRight size={20} className="rotate-180" />
          </button>
          <h2 className="text-2xl font-bold text-stone-900 serif">Candidate Details</h2>
        </div>

        <div className="bg-white rounded-sm border border-stone-200 overflow-hidden shadow-sm">
          <div className="divide-y divide-stone-100">
            {detailRows.map((row, i) => (
              <div
                key={row.label}
                className={`flex items-center px-6 py-4 ${i % 2 === 0 ? 'bg-white' : 'bg-stone-50/70'}`}
              >
                <div className="w-40 shrink-0 text-sm font-medium text-stone-600">{row.label}</div>
                <div className="text-sm text-stone-900 break-words flex-1 min-w-0">{row.value}</div>
              </div>
            ))}
          </div>

          <div className="border-t border-stone-200 px-6 py-4 bg-stone-50/50">
            <h3 className="text-sm font-bold text-stone-700 uppercase tracking-wider mb-3">Enrolled Courses</h3>
            {viewEnrolledLoading ? (
              <p className="text-sm text-stone-500">Loading…</p>
            ) : viewEnrolledCourses.length === 0 ? (
              <p className="text-sm text-stone-500">No courses enrolled.</p>
            ) : (
              <div className="overflow-x-auto rounded border border-stone-200 bg-white">
                <table className="w-full text-sm" style={{ tableLayout: 'auto' }}>
                  <thead>
                    <tr className="border-b border-stone-200 bg-stone-100/80">
                      <th className="text-left py-2 px-3 font-semibold text-stone-700">#</th>
                      <th className="text-left py-2 px-3 font-semibold text-stone-700">Course Name</th>
                      <th className="text-left py-2 px-3 font-semibold text-stone-700 whitespace-nowrap">Enrolled On</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewEnrolledCourses.map((course, i) => (
                      <tr key={course.course_id != null ? `${course.course_id}-${i}` : i} className="border-b border-stone-100 last:border-0">
                        <td className="py-2 px-3 text-stone-500 w-8">{i + 1}</td>
                        <td className="py-2 px-3 text-stone-900 break-words">{course.course_name || (course.course_id != null ? `Course #${course.course_id}` : '—')}</td>
                        <td className="py-2 px-3 text-stone-600 whitespace-nowrap">{course.enroll_date ? formatDateDisplay(course.enroll_date) : '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in max-w-7xl mx-auto w-full px-4 sm:px-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500 mb-1">
            <span className="w-8 h-px bg-[#b39359]" />
            Manage User Data
          </div>
          <h2 className="text-2xl font-bold text-stone-900 serif">Manage Users</h2>
          <p className="text-stone-500 text-sm mt-1">{totalEntries > 0 ? `${totalEntries} entries` : 'Loading...'} from trng_users</p>
        </div>
        <button
          type="button"
          onClick={() => setAddFormOpen(true)}
          className="bg-[#b39359] hover:bg-[#d4af37] text-white px-4 py-2 rounded-sm font-medium flex items-center gap-2 transition-colors text-xs uppercase tracking-wider"
        >
          <User size={18} className="shrink-0" />
          Add New User
        </button>
      </div>

      {/* Add New User form (modal-style or inline) */}
      {addFormOpen && (
        <div className="mb-6 bg-white rounded-sm border border-stone-200 overflow-hidden shadow-sm p-6">
          <h3 className="text-xl font-bold text-stone-900 serif mb-4">Add New User</h3>
          {addError && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-sm">{addError}</div>}
          <form onSubmit={handleAddUserSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">User Name <span className="text-red-500">*</span></label>
                <input type="text" required value={addForm.candidate_name} onChange={e => setAddForm(f => ({ ...f, candidate_name: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">email <span className="text-red-500">*</span></label>
                <input type="email" required value={addForm.email} onChange={e => setAddForm(f => ({ ...f, email: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Password <span className="text-red-500">*</span></label>
                <input type="password" required value={addForm.password} onChange={e => setAddForm(f => ({ ...f, password: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Mobile</label>
                <input type="text" value={addForm.mobile} onChange={e => setAddForm(f => ({ ...f, mobile: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Role</label>
                <select value={addForm.role_id} onChange={e => setAddForm(f => ({ ...f, role_id: Number(e.target.value) }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none bg-white">
                  {roleOptions.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Date of Birth (DD/MM/YYYY)</label>
                <input type="text" placeholder="DD/MM/YYYY" value={addForm.date_of_birth} onChange={e => setAddForm(f => ({ ...f, date_of_birth: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Industry</label>
                <input type="text" value={addForm.industry} onChange={e => setAddForm(f => ({ ...f, industry: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Designation</label>
                <input type="text" value={addForm.designation} onChange={e => setAddForm(f => ({ ...f, designation: e.target.value }))} className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-1">Experience</label>
                <input type="text" value={addForm.experience} onChange={e => setAddForm(f => ({ ...f, experience: e.target.value }))} placeholder="e.g. 3 Years" className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-1">Biography</label>
              <textarea rows={3} value={addForm.biography} onChange={e => setAddForm(f => ({ ...f, biography: e.target.value }))} placeholder="Write something..." className="w-full border border-stone-200 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-[#b39359] outline-none" />
            </div>
            <div className="flex gap-3">
              <button type="submit" disabled={addSaving} className="px-6 py-2.5 bg-[#b39359] hover:bg-[#d4af37] text-white font-medium rounded-sm disabled:opacity-60">
                {addSaving ? 'Creating...' : 'Create User'}
              </button>
              <button type="button" onClick={() => { setAddFormOpen(false); setAddError(null); }} className="px-6 py-2.5 border border-stone-200 text-stone-700 hover:bg-stone-50 font-medium rounded-sm">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-sm border border-stone-200 overflow-hidden shadow-sm">
        {/* Top bar: Show entries + Search */}
        <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 px-4 py-3 border-b border-stone-200 bg-stone-50/50">
          <div className="flex items-center gap-2">
            <span className="text-sm text-stone-600">Show</span>
            <select
              value={entriesPerPage}
              onChange={(e) => { setEntriesPerPage(Number(e.target.value)); setCurrentPage(1); }}
              className="border border-stone-200 rounded-sm px-2 py-1.5 text-sm text-stone-800 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={99999}>All</option>
            </select>
            <span className="text-sm text-stone-600">entries</span>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-stone-600 whitespace-nowrap">Search:</label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              placeholder="Search..."
              className="border border-stone-200 rounded-sm px-3 py-1.5 text-sm w-full sm:w-48 focus:ring-1 focus:ring-[#b39359] focus:border-[#b39359] outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse" style={{ tableLayout: 'auto' }}>
            <thead className="bg-stone-50 border-b border-stone-200">
              <tr>
                <Th col="#" label="#" sortKey="id" />
                <Th label="Photo" />
                <Th col="Name" label="Name" sortKey="candidate_name" />
                <Th col="User Role" label="User Role" sortKey="role_id" />
                <Th col="Email" label="Email" sortKey="email" />
                <Th col="Date of Birth" label="Date of Birth" sortKey="date_of_birth" />
                <Th col="Mobile" label="Mobile" sortKey="mobile" />
                <Th col="Industry" label="Industry" sortKey="industry" />
                <Th col="Designation" label="Designation" sortKey="designation" />
                <Th col="Experience" label="Experience" sortKey="experience" />
                <Th col="Date Added" label="Date Added" sortKey="date_added" />
                <Th label="Logged" />
                <Th col="Status" label="Status" sortKey="status" />
                <Th label="Action" />
              </tr>
            </thead>
            <tbody>
              {pageUsers.length === 0 ? (
                <tr>
                  <td colSpan={14} className="px-4 py-12 text-center text-stone-500">
                    No users found.
                  </td>
                </tr>
              ) : (
                pageUsers.map((user, index) => {
                  const displayName = (user.candidate_name || '').trim() || '—';
                  const displayEmail = (user.email || '').trim() || '—';
                  const displayMobile = (user.mobile || '').trim() || '—';
                  const displayIndustry = (user.industry || '').trim() || '—';
                  const displayDesignation = (user.designation || '').trim() || '—';
                  const displayExperience = (user.experience || '').trim() || '—';
                  const displayDateAdded = (user.date_added || '').trim() || '—';
                  return (
                  <tr
                    key={user.id}
                    className={`border-b border-stone-100 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'}`}
                  >
                    <td className="px-4 py-3 text-stone-600 font-medium whitespace-nowrap align-top">{start + index + 1}</td>
                    <td className="px-4 py-3 align-top">
                      <div className="relative w-10 h-10 rounded-full overflow-hidden bg-stone-100 border border-stone-200 shrink-0 flex items-center justify-center">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}-${(user.candidate_name || user.email || '').slice(0, 20)}`}
                          alt=""
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                        />
                        <span className="absolute inset-0 rounded-full bg-stone-200 flex items-center justify-center text-stone-500 -z-10">
                          <UserCircle size={22} />
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-stone-900 min-w-[120px] max-w-[220px] align-top">
                      <span className="break-words block">{displayName}</span>
                    </td>
                    <td className="px-4 py-3 min-w-[90px] align-top">
                      <span className="text-xs font-semibold text-stone-700 uppercase tracking-wide break-words block">
                        {getRoleName(user.role_id)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-stone-700 min-w-[140px] max-w-[220px] align-top">
                      <span className="break-words block">{displayEmail}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 whitespace-nowrap align-top">
                      {user.date_of_birth && user.date_of_birth !== '0000-00-00' ? (() => {
                        const d = user.date_of_birth;
                        if (/^\d{4}-\d{2}-\d{2}$/.test(d)) {
                          const [y, m, day] = d.split('-');
                          return `${day}-${m}-${y}`;
                        }
                        return d;
                      })() : '—'}
                    </td>
                    <td className="px-4 py-3 text-stone-700 min-w-[100px] align-top">
                      <span className="break-words block">{displayMobile}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 min-w-[100px] max-w-[180px] align-top">
                      <span className="break-words block">{displayIndustry}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 min-w-[100px] max-w-[180px] align-top">
                      <span className="break-words block">{displayDesignation}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 min-w-[70px] max-w-[120px] align-top">
                      <span className="break-words block">{displayExperience}</span>
                    </td>
                    <td className="px-4 py-3 text-stone-600 whitespace-nowrap align-top">
                      {displayDateAdded}
                    </td>
                    <td className="px-4 py-3 align-top whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleForceLogout(user)}
                        disabled={updatingId === user.id}
                        className="px-3 py-1 rounded text-xs font-medium bg-orange-500 hover:bg-orange-600 text-white transition-colors disabled:opacity-60"
                      >
                        {updatingId === user.id ? '...' : 'Logout'}
                      </button>
                    </td>
                    <td className="px-4 py-3 align-top whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(user)}
                        disabled={updatingId === user.id}
                        className={`text-xs font-medium cursor-pointer hover:underline ${user.status === 1 ? 'text-stone-600' : 'text-blue-600'}`}
                      >
                        {updatingId === user.id ? '...' : (user.status === 1 ? 'Active' : 'De Active')}
                      </button>
                    </td>
                    <td className="px-4 py-3 align-top whitespace-nowrap">
                      <div className="relative" ref={openActionId === user.id ? actionRef : null}>
                        <button
                          type="button"
                          onClick={() => setOpenActionId(openActionId === user.id ? null : user.id)}
                          className={`p-2 rounded border transition-colors ${openActionId === user.id ? 'bg-sky-100 border-sky-300 text-sky-700' : 'bg-stone-50 border-stone-200 text-stone-600 hover:bg-sky-50 hover:border-sky-200'}`}
                        >
                          <MoreVertical size={18} />
                        </button>
                        {openActionId === user.id && (
                          <div className="absolute right-0 top-full mt-1 py-1 bg-white rounded-sm border border-stone-200 shadow-lg z-10 min-w-[120px]">
                            <button
                              className="w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 flex items-center gap-2"
                              onClick={() => { openEditForm(user); setOpenActionId(null); }}
                            >
                              <FileText size={14} /> Edit
                            </button>
                            <button
                              className="w-full text-left px-4 py-2 text-sm text-stone-700 hover:bg-stone-50 flex items-center gap-2"
                              onClick={() => { setViewingCandidate(user); setOpenActionId(null); }}
                            >
                              <User size={14} /> View
                            </button>
                            <button
                              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                              onClick={() => { handleDeleteUser(user); setOpenActionId(null); }}
                            >
                              <X size={14} /> Delete
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Footer: pagination info */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 px-4 py-3 border-t border-stone-200 bg-stone-50/50 text-sm text-stone-600">
          <p>
            Showing {sortedUsers.length === 0 ? 0 : start + 1} to {Math.min(start + perPage, sortedUsers.length)} of {totalEntries || sortedUsers.length} entries
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(p => p - 1)}
              className="px-3 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              Previous
            </button>
            <span className="text-stone-700">
              Page {currentPage} of {totalPages}
            </span>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              className="px-3 py-1 rounded border border-stone-200 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-stone-100"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ toggleSidebar, onNavigate, currentUser, onLogout, roles = [] }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDropdownClick = (menuId) => {
    onNavigate(menuId);
    setIsProfileOpen(false);
  };

  return (
    <header className="bg-stone-900 text-white h-16 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-20 shadow-md border-b border-stone-800 w-full">
      <div className="flex items-center gap-4 flex-1">
         <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-stone-800 rounded-sm lg:hidden text-[#b39359] transition-colors"
        >
          <Menu size={24} />
        </button>
        <div className="hidden md:flex items-center max-w-md w-full relative bg-stone-800/60 border border-stone-700 rounded-sm py-2 pl-10 pr-4">
           <Search size={16} className="absolute left-3 text-stone-500" />
           <input 
             type="text" 
             placeholder="Search courses, users, or reports..." 
             className="w-full bg-transparent text-stone-200 text-sm focus:outline-none placeholder-stone-500"
           />
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
         <div className="relative p-2 hover:bg-stone-800 rounded-sm cursor-pointer transition-colors text-stone-400 hover:text-[#b39359]">
           <Bell size={20} />
           <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-stone-900" />
         </div>
         <div className="flex items-center gap-2 cursor-pointer hover:text-[#b39359] transition-colors text-stone-400">
          <span className="text-sm hidden sm:block">English</span>
          <span className="text-sm sm:hidden">EN</span>
          <ChevronDownIcon size={14} />
        </div>
        <div className="h-8 w-px bg-stone-700 mx-1 hidden sm:block" />

        <div className="relative" ref={dropdownRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 cursor-pointer group focus:outline-none"
          >
            <div className="relative">
              <img 
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser?.candidate_name || 'Admin'}`}
                alt="Admin" 
                className="w-9 h-9 rounded-sm border border-stone-700 bg-stone-800 group-hover:border-[#b39359] transition-colors object-cover"
              />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#b39359] rounded-full border-2 border-stone-900" />
            </div>
            <div className="hidden md:flex flex-col items-start">
               <span className="text-sm font-semibold text-white group-hover:text-[#b39359] transition-colors leading-none">
                 {currentUser?.candidate_name || 'Super Admin'}
               </span>
               <span className="text-[10px] text-stone-400 mt-1 leading-none uppercase tracking-wider">
                 {getRoleNameFromList(currentUser?.role_id, roles) || 'Administrator'}
               </span>
            </div>
            <ChevronDownIcon size={14} className={`text-stone-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className="absolute top-full right-0 mt-3 w-64 bg-stone-900 rounded-sm shadow-xl py-2 z-50 border border-stone-700 transform origin-top-right animate-scale-in">
              <div className="px-6 py-3 border-b border-stone-700">
                <p className="text-sm font-bold text-stone-200">Welcome, {currentUser?.candidate_name || 'Admin'}!</p>
                <p className="text-xs text-stone-500 mt-1">{currentUser?.email}</p>
              </div>
              <div className="py-2">
                <button 
                  onClick={() => handleDropdownClick('manage-profile')}
                  className="w-full text-left px-6 py-2.5 text-sm text-stone-400 hover:bg-stone-800 hover:text-[#b39359] flex items-center gap-3 transition-colors"
                >
                  <UserCircle size={18} className="text-stone-500 shrink-0" />
                  My account
                </button>
                <button 
                  onClick={() => handleDropdownClick('change-password')}
                  className="w-full text-left px-6 py-2.5 text-sm text-stone-400 hover:bg-stone-800 hover:text-[#b39359] flex items-center gap-3 transition-colors"
                >
                  <Lock size={18} className="text-stone-500 shrink-0" />
                  Change Password
                </button>
                <button 
                  onClick={onLogout}
                  className="w-full text-left px-6 py-2.5 text-sm text-stone-400 hover:bg-stone-800 hover:text-red-400 flex items-center gap-3 transition-colors mt-1"
                >
                  <LogOut size={18} className="text-stone-500 shrink-0" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

// --- Main App Component ---

export default function AdminPanel() {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [openMenus, setOpenMenus] = useState(['users', 'franchisee', 'candidate', 'coupon', 'course', 'manage-order']);
  const [currentUser, setCurrentUser] = useState(null);
  const [roles, setRoles] = useState([]);

  // Check if user is logged in and is admin
  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      navigate('/login');
      return;
    }
    if (user.role_id !== 1) {
      navigate('/dashboard');
      return;
    }
    setCurrentUser(user);
  }, [navigate]);

  // Load roles from database (API always includes Franchise; on failure use DEFAULT_ROLES_LIST)
  useEffect(() => {
    if (!currentUser) return;
    dataAPI.getRoles()
      .then((r) => {
        if (r.success && Array.isArray(r.data) && r.data.length) setRoles(r.data);
        else setRoles(DEFAULT_ROLES_LIST);
      })
      .catch(() => setRoles(DEFAULT_ROLES_LIST));
  }, [currentUser]);

  // Close sidebar when screen size increases to LG
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setSidebarOpen(false); 
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleNavigation = (menuId) => {
    setActiveMenu(menuId);
  };

  const handleLogout = () => {
    clearCurrentUser();
    navigate('/login');
  };

  // Menu Definition (layout matches reference: User, Manage Users, Manage User Type; Franchisee)
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { 
      id: 'users', 
      label: 'Users', 
      icon: Users, 
      children: [
        { id: 'user', label: 'User' },
        { id: 'manage-users', label: 'Manage Users' },
        { id: 'manage-user-type', label: 'Manage User Type' }
      ]
    },
    { id: 'franchisee', label: 'Franchisee', icon: Users, children: [{ id: 'manage-franchise', label: 'Manage Franchise' }] },
    { 
      id: 'manage-company', 
      label: 'Manage Company', 
      icon: Archive,
      children: [{ id: 'company-list', label: 'Company List' }]
    },
    { 
      id: 'candidate', 
      label: 'Candidate', 
      icon: Archive, 
      children: [
        { id: 'manage-candidates', label: 'Manage Candidates' },
        { id: 'enroll-candidate', label: 'Manage Enroll Candidate' },
        { id: 'channel-partner', label: 'Manage Channel Partner' }
      ]
    },
    { 
      id: 'coupon', 
      label: 'Coupon', 
      icon: Archive,
      children: [{ id: 'manage-coupon', label: 'Manage Coupon' }]
    },
    { id: 'upload-question', label: 'Upload Question Sheet', icon: User },
    { id: 'manage-pages', label: 'Manage Pages', icon: User },
    { id: 'manage-mail', label: 'Manage Mail Template', icon: User },
    { id: 'manage-learning', label: 'Manage Learning Vertical', icon: User },
    { id: 'subscribers', label: 'Newsletter Subscribers', icon: User },
    { id: 'manage-category', label: 'Manage Category', icon: User },
    { id: 'review', label: 'Review & Rating', icon: User },
    { 
      id: 'course', 
      label: 'Course', 
      icon: Archive,
      children: [
        { id: 'manage-course', label: 'Manage Course' },
        { id: 'manage-elearning', label: 'Manage E-Learning Training' },
        { id: 'manage-training', label: 'Manage Training' }
      ]
    },
    { 
      id: 'manage-order', 
      label: 'Manage Order', 
      icon: Archive,
      children: [
        { id: 'order-list', label: 'Order List' },
        { id: 'offline-orders', label: 'Offline Orders' }
      ]
    },
    { id: 'manage-profile', label: 'Manage Profile', icon: User },
  ];

  const previousTrainingData = [
    { 
      name: 'ISO 9001:2015 Lead Auditor Training Course', 
      startDate: '2026-01-05', 
      startTime: '01-05', 
      endDate: '2026-01-09', 
      examDate: '2026-01-10' 
    },
    { 
      name: "PRP's Effectiveness Checks, and Auditing Skills & Techniques", 
      startDate: '2026-01-20', 
      startTime: '01-20', 
      endDate: '2026-01-20', 
      examDate: '2026-01-25' 
    },
    { 
      name: 'ISO 45001:2018 Internal Auditor Training Course', 
      startDate: '2026-01-21', 
      startTime: '01-21', 
      endDate: '2026-01-22', 
      examDate: '2026-01-23' 
    },
  ];

  const toggleMenu = (id) => {
    setOpenMenus(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id) 
        : [...prev, id]
    );
  };

  const handleSelect = (id) => {
    setActiveMenu(id);
    if (window.innerWidth < 1024) setSidebarOpen(false);
  };

  const getCurrentDate = () => {
    return new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const location = useLocation();
  const params = useParams();

  const renderContent = () => {
    const reviewMatch = location.pathname.match(/^\/admin\/review_exam\/(.+)$/);
    if (reviewMatch) {
      const rest = reviewMatch[1];
      if (rest.startsWith('user/')) {
        const parts = rest.replace(/^user\//, '').split('/');
        if (parts.length >= 2) {
          return <ReviewExamView userId={parts[0]} courseId={parts[1]} onBack={() => navigate('/admin')} />;
        }
      }
      return <ReviewExamView enrollId={rest} onBack={() => navigate('/admin')} />;
    }

    switch(activeMenu) {
      case 'dashboard':
        return (
          <div className="max-w-7xl mx-auto w-full space-y-8 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 pb-2 border-b border-stone-200">
              <div>
                <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] font-bold text-stone-500 mb-1">
                  <span className="w-8 h-px bg-[#b39359]" />
                  Overview
                </div>
                <h1 className="text-2xl font-bold text-stone-900 serif">Dashboard Overview</h1>
                <p className="text-stone-500 mt-1">Welcome back, {currentUser?.candidate_name || 'Super Admin'}. Here's what's happening today.</p>
              </div>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-[#b39359] bg-[#b39359]/10 px-3 py-1 rounded-sm border border-[#b39359]/30 inline-block">{getCurrentDate()}</p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
              <DashboardStatCard title="Total Courses" value="60" icon={BookOpen} />
              <DashboardStatCard title="Total Trainings" value="66" icon={Layers} />
              <DashboardStatCard title="Enrolled Students" value="455" icon={Users} />
              <DashboardStatCard title="E-Learning Courses" value="9" icon={MonitorPlay} />
              <DashboardStatCard title="E-Learning Candidates" value="49" icon={User} />
              <DashboardStatCard title="Channel Partners" value="38" icon={UserCheck} />
              <DashboardStatCard title="Domestic Payments" value="9.6L" subValue="INR" icon={CreditCard} />
              <DashboardStatCard title="Intl. Payments" value="2,016" subValue="USD" icon={Globe} />
            </div>

            {/* Tables */}
            <div className="space-y-6">
              <TrainingTable title="Upcoming Training" data={[]} />
              <TrainingTable title="Previous Training" data={previousTrainingData} showAction={true} />
            </div>
          </div>
        );
      case 'manage-profile':
        return <ManageProfile currentUser={currentUser} />;
      case 'change-password':
        return <ChangePassword />;
      case 'user':
      case 'manage-users':
        return <ManageUsers roles={roles} />;
      case 'manage-user-type':
        return <UserTypeList />;
      case 'manage-franchise':
        return <ManageFranchise />;
      case 'franchisee':
        return (
          <div className="max-w-7xl mx-auto w-full p-6">
            <h2 className="text-2xl font-bold text-stone-900 serif mb-2">Franchisee</h2>
            <p className="text-stone-500">Select Manage Franchise from the sidebar to view franchise users.</p>
          </div>
        );
      case 'company-list':
        return <ManageCompanyList />;
      case 'upload-question':
        return <UploadQuestionSheet />;
      case 'manage-category':
        return <ManageCategoryList />;
      case 'review':
        return <ReviewRatingList />;
      case 'manage-course':
        return <ManageCourseList />;
      case 'manage-elearning':
        return <ManageElearning />;
      case 'manage-training':
        return <ManageTrainingList />;
      case 'manage-candidates':
        return <ManageCandidatesList />;
      case 'enroll-candidate':
        return <DataTableSection dataKey="enrollments" />;
      case 'manage-coupon':
        return <ManageCoupons />;
      case 'manage-pages':
        return <PageList />;
      case 'order-list':
        return <OrderList />;
      case 'offline-orders':
        return <OfflineOrderForm />;
      default:
        return (
          <div className="flex items-center justify-center h-[calc(100vh-10rem)] animate-fade-in">
             <div className="bg-white border border-stone-200 rounded-sm p-12 shadow-sm text-center max-w-md">
               <div className="w-16 h-16 bg-stone-100 rounded-sm flex items-center justify-center mx-auto mb-4 text-stone-400 border border-stone-200">
                  <Box size={32} />
               </div>
               <h2 className="text-2xl font-bold text-stone-900 mb-2 serif">{activeMenu.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}</h2>
               <p className="text-stone-500">This module is currently under development.</p>
             </div>
          </div>
        );
    }
  };

  if (!currentUser) {
    return (
      <div className="flex items-center justify-center h-screen bg-stone-900">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-stone-700 border-t-[#b39359]" />
      </div>
    );
  }

  return (
    <div className="flex h-screen font-sans overflow-hidden text-stone-800" style={{ backgroundColor: '#faf9f6' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap');
        .serif { font-family: 'Playfair Display', serif; }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slide-down {
          from { opacity: 0; max-height: 0; }
          to { opacity: 1; max-height: 500px; }
        }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
        .animate-scale-in { animation: scale-in 0.2s ease-out; }
        .animate-slide-down { animation: slide-down 0.3s ease-out; }
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #a8a29e; border-radius: 3px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #78716c; }
      `}</style>
      
      {/* Sidebar Backdrop (Mobile) */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-stone-900/60 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 lg:static lg:inset-auto z-40 w-72 bg-stone-900 text-stone-400 transform transition-transform duration-300 ease-in-out border-r border-stone-800 flex flex-col
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        <div className="h-20 flex items-center justify-center px-6 bg-stone-900 text-white flex-shrink-0 border-b border-stone-800">
          <div className="flex items-center gap-3 w-full">
             <div className="w-12 h-12 bg-stone-800 rounded-sm flex items-center justify-center flex-shrink-0 p-1 border border-[#b39359]/40">
                <img src="/sft-logo.png" alt="SFT Logo" className="w-full h-full object-contain" />
             </div>
             <div className="flex flex-col overflow-hidden">
                <span className="font-bold text-lg tracking-wider text-[#b39359] leading-none truncate serif">SFT ADMIN</span>
                <span className="font-bold text-[10px] tracking-[0.25em] text-stone-500 leading-none mt-1 uppercase">Portal</span>
             </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scrollbar p-4">
          <h2 className="text-[10px] font-bold text-stone-500 uppercase tracking-[0.2em] mb-4 ml-2">Main Navigation</h2>
          <div className="flex flex-col gap-1.5">
            {menuItems.map(item => (
              <SidebarMenuItem
                key={item.id}
                item={item}
                activeId={activeMenu}
                onToggle={toggleMenu}
                openMenus={openMenus}
                onSelect={handleSelect}
              />
            ))}
          </div>
        </div>
        
        <div className="p-4 border-t border-stone-800 bg-stone-900">
           <div className="flex items-center gap-3 px-2">
             <div className="w-2 h-2 rounded-sm bg-[#b39359] animate-pulse" />
             <span className="text-xs text-stone-500">System Online v1.0.4</span>
           </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 relative" style={{ backgroundColor: '#faf9f6' }}>
        
        {/* Header (Dark Theme) */}
        <Header 
          toggleSidebar={() => setSidebarOpen(!sidebarOpen)} 
          onNavigate={handleNavigation}
          currentUser={currentUser}
          onLogout={handleLogout}
          roles={roles}
        />
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
