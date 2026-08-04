import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Home,
  FileText,
  Search,
  Headphones,
  Heart,
  BookOpen,
  PlusCircle,
  Settings,
  LogOut,
  Moon,
  Sun,
  MoreVertical,
  Layers,
  ShieldCheck,
  Clock,
  Menu,
  X,
  ExternalLink,
  Filter,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Cpu,
  Mic,
  MicOff,
  Square,
  CheckCircle2,
  Edit3,
  Send,
  Loader2,
  Shield,
  User,
  Users,
  ShieldAlert,
  MapPin,
  FileCheck,
  Eye,
  EyeOff,
  Bell,
  AlertCircle,
  FilePlus,
  Radar
} from 'lucide-react';
import '../styles/style.css';
import '../styles/mobile-dashboard.css';
import MobileBottomNav from '../components/MobileBottomNav';
import MakeComplaintModal from '../components/modals/MakeComplaintModal';

const initialComplaintsData = [
  {
    id: 'HR-2026-8942',
    title: 'Petition Against Unlawful Demolition & Forced Eviction at Kuchingoro Extension',
    category: 'Property & Housing Rights',
    date: 'Jul 24, 2026',
    dateFiled: 'Jul 24, 2026',
    agency: 'Federal Capital Development Authority (FCDA) Taskforce',
    department: 'NHRC Directorate of Economic, Social & Cultural Rights',
    leadOfficer: 'Senior Investigator Barrister Chukwuemeka Eze',
    status: 'Under Investigation',
    currentStageIndex: 4,
    timeline: [
      { stageId: 1, title: 'Complaint Submitted', date: 'Jul 24, 2026', note: 'Formal petition registered on behalf of 143 displaced Kuchingoro residents.', completed: true },
      { stageId: 2, title: 'Admissibility Review', date: 'Jul 24, 2026', note: 'Declared admissible under Article 14 (Right to Property) of African Charter.', completed: true },
      { stageId: 3, title: 'Assigned to Department', date: 'Jul 25, 2026', note: 'Assigned to NHRC Directorate of Economic, Social & Cultural Rights.', completed: true },
      { stageId: 4, title: 'Assigned to Supervisor', date: 'Jul 25, 2026', note: 'Lead Officer Barrister Chukwuemeka Eze assigned to conduct field audit.', completed: true },
      { stageId: 5, title: 'Under Investigation', date: 'Jul 26, 2026', note: 'On-site field inspection completed. Subpoena served on FCDA Director for demolition logs.', completed: true },
      { stageId: 6, title: 'Legal Opinion', date: 'Pending', note: 'Legal advisory preparation.', completed: false },
      { stageId: 7, title: 'Governing Council', date: 'Pending', note: 'Final statutory determination pending.', completed: false }
    ]
  },
  {
    id: 'HR-2026-0742',
    title: 'Workplace Discrimination & Gender Harassment',
    category: 'Economic & Social Rights',
    date: 'Jul 15, 2026',
    agency: 'Gender Desk NHRC',
    status: 'Resolved'
  },
  {
    id: 'HR-2026-0619',
    title: 'Illegal Land Seizure & Displacement',
    category: 'Property Rights',
    date: 'Jul 04, 2026',
    agency: 'Special Human Rights Taskforce',
    status: 'Pending'
  },
  {
    id: 'HR-2026-0504',
    title: 'Denial of Basic Medical Healthcare Access',
    category: 'Health & Well-being',
    date: 'Jun 28, 2026',
    agency: 'Public Interest Legal Desk',
    status: 'Resolved'
  },
  {
    id: 'HR-2026-0412',
    title: 'Arbitrary Property Confiscation',
    category: 'Economic & Social Rights',
    date: 'Jun 18, 2026',
    agency: 'NHRC Enforcement Desk',
    status: 'Pending'
  },
  {
    id: 'HR-2026-0309',
    title: 'Violation of Freedom of Expression & Press',
    category: 'Civil & Political Rights',
    date: 'Jun 05, 2026',
    agency: 'Media Oversight Division',
    status: 'Resolved'
  },
  {
    id: 'HR-2026-0288',
    title: 'Unlawful Police Detention & Extortion Allegation',
    category: 'Civil & Political Rights',
    date: 'May 22, 2026',
    agency: 'Police Accountability Desk',
    status: 'Pending'
  },
  {
    id: 'HR-2026-0215',
    title: 'Denial of Equal Access in Public Educational Institution',
    category: 'Education & Child Rights',
    date: 'May 10, 2026',
    agency: 'Education Rights Commission',
    status: 'Resolved'
  },
  {
    id: 'HR-2026-0174',
    title: 'Environmental Oil Spill & Community Displacement',
    category: 'Environmental & Health Rights',
    date: 'Apr 29, 2026',
    agency: 'Environmental Rights Desk',
    status: 'Pending'
  },
  {
    id: 'HR-2026-0102',
    title: 'Child Labour Violation & Minors Protection Intervention',
    category: 'Child Rights Desk',
    date: 'Apr 14, 2026',
    agency: 'Vulnerable Groups Directorate',
    status: 'Resolved'
  }
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('hrat-theme') === 'dark';
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);

  // Make a Complaint Modal State
  const [isMakeComplaintModalOpen, setIsMakeComplaintModalOpen] = useState(false);

  const [complaintsList, setComplaintsList] = useState(() => {
    try {
      const saved = localStorage.getItem('hrat_user_complaints');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const userOnly = parsed.filter(p => !initialComplaintsData.some(i => i.id === p.id));
          return [...userOnly, ...initialComplaintsData];
        }
      }
    } catch (e) { }
    return initialComplaintsData;
  });
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Voice Quick Report Modal States
  const [voiceStep, setVoiceStep] = useState('recording'); // 'recording' | 'processing' | 'review'
  const [activeFormTab, setActiveFormTab] = useState('incident'); // 'scope' | 'victim' | 'violator' | 'category' | 'incident'
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [recognitionRef, setRecognitionRef] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Complete Make-a-Complaint Auto-Filled Form State
  const [reportForm, setReportForm] = useState({
    scope: 'single',
    victimName: 'Banks',
    victimEmail: 'banks@example.com',
    victimPhone: '+234 802 345 6789',
    victimGender: 'female',
    victimAddress: 'Plot 14, Victoria Island, Lagos',
    violatorName: 'Officer Johnson & Team',
    violatorOffice: 'Central District Police Station',
    category: 'Civil & Political Rights',
    subject: 'Unlawful Arrest & Detention Without Warrant',
    date: '2026-07-24',
    location: 'Central District Police Station, Ikeja, Lagos',
    office: 'NHRC Legal Directorate',
    description: ''
  });

  const ITEMS_PER_PAGE = 3;

  const totalCount = complaintsList.length;
  const resolvedCount = complaintsList.filter(c => c.status === 'Resolved').length;
  const pendingCount = totalCount - resolvedCount;

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('hrat-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('hrat-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterStatus, searchQuery]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) {
      return 'Good morning';
    } else if (hour >= 12 && hour < 17) {
      return 'Good afternoon';
    } else {
      return 'Good evening';
    }
  };

  const handleOpenVoiceReport = (e) => {
    if (e) e.preventDefault();
    setIsVoiceModalOpen(true);
    setVoiceStep('recording');
    setActiveFormTab('incident');
    setVoiceTranscript('');
    startSpeechRecognition();
  };

  const startSpeechRecognition = () => {
    setIsListening(true);
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          let current = '';
          for (let i = 0; i < event.results.length; i++) {
            current += event.results[i][0].transcript;
          }
          setVoiceTranscript(current);
        };

        recognition.onerror = () => {
          simulateSpeechTranscript();
        };

        recognition.start();
        setRecognitionRef(recognition);
      } catch (err) {
        simulateSpeechTranscript();
      }
    } else {
      simulateSpeechTranscript();
    }
  };

  const simulateSpeechTranscript = () => {
    const text = "I want to report an unlawful arrest and detention without warrant that occurred yesterday at Central District Police Station by Officer Johnson. I was detained for over 24 hours without access to legal counsel.";
    let index = 0;
    const interval = setInterval(() => {
      if (index <= text.length) {
        setVoiceTranscript(text.slice(0, index));
        index += 4;
      } else {
        clearInterval(interval);
      }
    }, 60);
  };

  const stopSpeechRecognition = () => {
    setIsListening(false);
    if (recognitionRef) {
      try {
        recognitionRef.stop();
      } catch (err) { }
    }
    processVoiceToReport();
  };

  const processVoiceToReport = async () => {
    setVoiceStep('processing');
    const finalStatement = voiceTranscript || "I want to report an unlawful arrest and detention without warrant that occurred yesterday at Central District Police Station by Officer Johnson. I was detained for over 24 hours without access to legal counsel.";

    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('No API Key found in .env.local');
      }
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      const prompt = `You are a legal assistant for a human rights complaint portal. Extract information from the following voice transcript and output ONLY a raw JSON object (without markdown wrappers like \`\`\`json) matching this exact schema:
      {
        "victimName": "string",
        "victimEmail": "string (invent one if missing)",
        "victimPhone": "string (invent one if missing)",
        "victimGender": "string (male, female, or other)",
        "victimAddress": "string (invent if missing)",
        "violatorName": "string",
        "violatorOffice": "string",
        "category": "string (Civil & Political Rights, Economic & Social Rights, Property Rights, Health & Well-being, or Women & Children Rights)",
        "subject": "string (a short headline)",
        "date": "string (YYYY-MM-DD)",
        "location": "string",
        "office": "string (invent an appropriate Human Rights Commission office if missing)"
      }
      
      Transcript: "${finalStatement}"`;

      const result = await model.generateContent(prompt);
      const response = await result.response;
      let text = response.text().trim();

      // Clean up potential markdown formatting from LLM response
      if (text.startsWith('\`\`\`json')) {
        text = text.substring(7, text.length - 3).trim();
      } else if (text.startsWith('\`\`\`')) {
        text = text.substring(3, text.length - 3).trim();
      }

      const data = JSON.parse(text);

      setReportForm({
        scope: 'single',
        victimName: data.victimName || '',
        victimEmail: data.victimEmail || '',
        victimPhone: data.victimPhone || '',
        victimGender: data.victimGender || 'other',
        victimAddress: data.victimAddress || '',
        violatorName: data.violatorName || '',
        violatorOffice: data.violatorOffice || '',
        category: data.category || 'Civil & Political Rights',
        subject: data.subject || 'Incident Report',
        date: data.date || new Date().toISOString().split('T')[0],
        location: data.location || '',
        office: data.office || 'NHRC General Desk',
        description: finalStatement
      });

    } catch (err) {
      console.warn('Failed to parse with Gemini API (using smart local NLP parser):', err);
      const extractedLocalData = parseTranscriptLocally(finalStatement);
      setReportForm(extractedLocalData);
    }

    setVoiceStep('review');
  };

  const parseTranscriptLocally = (transcript) => {
    const text = transcript || "";
    const lower = text.toLowerCase();
    let victimName = "Banks";
    const nameMatch = text.match(/(?:my name is|i am|victim is|reporter is)\s+([A-Za-z]+(?:\s+[A-Za-z]+)?)/i);
    if (nameMatch && nameMatch[1]) {
      victimName = nameMatch[1].trim();
    }
    let victimEmail = "banks@example.com";
    const emailMatch = text.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
    if (emailMatch) {
      victimEmail = emailMatch[1];
    }
    let victimPhone = "+234 802 345 6789";
    const phoneMatch = text.match(/(\+?\d[\d\s-]{8,})/);
    if (phoneMatch) {
      victimPhone = phoneMatch[1].trim();
    }
    let location = "Central District Police Station, Ikeja, Lagos";
    const locMatch = text.match(/(?:at|in|near|around)\s+([A-Za-z0-9\s,]+?(?:Station|Street|Road|Area|Lagos|Abuja|State|District|Building|Market))/i);
    if (locMatch && locMatch[1]) {
      location = locMatch[1].trim();
    }
    let subject = "Human Rights Violation Incident Report";
    if (lower.includes("arrest") || lower.includes("detain")) {
      subject = "Unlawful Arrest & Extended Detention";
    } else if (lower.includes("assault") || lower.includes("beaten") || lower.includes("brutality")) {
      subject = "Physical Assault & Security Force Brutality";
    } else if (lower.includes("extortion") || lower.includes("bribe")) {
      subject = "Extortion & Abuse of Authority";
    } else if (lower.includes("eviction") || lower.includes("land") || lower.includes("property")) {
      subject = "Illegal Eviction & Property Rights Violation";
    }
    let violatorName = "Officer Johnson & Central Station Team";
    const violatorMatch = text.match(/(?:officer|agent|mr\.|mrs\.|inspector|sergeant|constable)\s+([A-Za-z]+(?:\s+[A-Za-z]+)?)/i);
    if (violatorMatch && violatorMatch[1]) {
      violatorName = `Officer ${violatorMatch[1].trim()}`;
    }
    let violatorOffice = "Central District Police Station";
    if (lower.includes("police") || lower.includes("station")) {
      violatorOffice = "Local Police Division";
    } else if (lower.includes("army") || lower.includes("military") || lower.includes("soldier")) {
      violatorOffice = "Military Barracks / Defense Forces";
    } else if (lower.includes("company") || lower.includes("work") || lower.includes("boss")) {
      violatorOffice = "Corporate / Workplace Desk";
    }
    let category = "Civil & Political Rights";
    if (lower.includes("land") || lower.includes("house") || lower.includes("money") || lower.includes("rent") || lower.includes("property")) {
      category = "Property Rights";
    } else if (lower.includes("salary") || lower.includes("wages") || lower.includes("job") || lower.includes("school") || lower.includes("work")) {
      category = "Economic & Social Rights";
    } else if (lower.includes("health") || lower.includes("hospital") || lower.includes("doctor") || lower.includes("sick")) {
      category = "Health & Well-being";
    } else if (lower.includes("woman") || lower.includes("women") || lower.includes("child") || lower.includes("kid") || lower.includes("wife") || lower.includes("domestic")) {
      category = "Women & Children Rights";
    }
    return {
      scope: 'single',
      victimName,
      victimEmail,
      victimPhone,
      victimGender: lower.includes("female") || lower.includes("woman") ? "female" : lower.includes("male") || lower.includes("man") ? "male" : "female",
      victimAddress: location,
      violatorName,
      violatorOffice,
      category,
      subject,
      date: new Date().toISOString().split('T')[0],
      location,
      office: 'NHRC Legal Directorate',
      description: text
    };
  };

  const handleCloseVoiceModal = () => {
    setIsVoiceModalOpen(false);
    setIsListening(false);
    if (recognitionRef && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) { }
    }
  };

  const handleSubmitVoiceReport = (e) => {
    e.preventDefault();
    const newId = `HR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newComplaint = {
      id: newId,
      title: reportForm.subject,
      category: reportForm.category,
      date: 'Jul 24, 2026',
      agency: reportForm.office,
      status: 'Pending'
    };
    const newFullCase = {
      ...newComplaint,
      ...reportForm,
      currentStageIndex: 0
    };
    const updatedList = [newFullCase, ...complaintsList];
    setComplaintsList(updatedList);
    try {
      const existingSaved = localStorage.getItem('hrat_user_complaints');
      const parsedExisting = existingSaved ? JSON.parse(existingSaved) : [];
      localStorage.setItem('hrat_user_complaints', JSON.stringify([newFullCase, ...parsedExisting]));
    } catch (e) {
      console.error(e);
    }
    setIsVoiceModalOpen(false);
    setToastMessage(`Complaint #${newId} submitted successfully!`);
    setTimeout(() => setToastMessage(''), 4000);
  };

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);
  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);

  const formatDisplayDate = (item) => {
    if (!item) return 'Jul 26, 2026';
    const val = item.dateFiled || item.date || item.dateSubmitted || item.createdAt;
    if (!val) return 'Jul 26, 2026';
    if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}/.test(val)) {
      const parts = val.split('-');
      if (parts.length === 3) {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const m = parseInt(parts[1], 10) - 1;
        const d = parseInt(parts[2], 10);
        if (m >= 0 && m < 12) {
          return `${months[m]} ${d < 10 ? '0' + d : d}, ${parts[0]}`;
        }
      }
    }
    return val;
  };

  const filteredComplaints = complaintsList.filter(item => {
    if (!item) return false;
    const matchesStatus = filterStatus === 'All' ? true : item.status === filterStatus;
    const q = (searchQuery || '').toLowerCase();
    const matchesSearch =
      (item.id || '').toLowerCase().includes(q) ||
      (item.title || item.subject || '').toLowerCase().includes(q) ||
      (item.category || '').toLowerCase().includes(q) ||
      (item.agency || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filteredComplaints.length / ITEMS_PER_PAGE);
  const paginatedComplaints = filteredComplaints.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="dashboard-container">
      {/* TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="toast-notification animated-fade">
          <CheckCircle2 size={18} className="toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MAKE A COMPLAINT MODAL */}
      <MakeComplaintModal
        open={isMakeComplaintModalOpen}
        onStartVoice={handleOpenVoiceReport}
        onClose={(newCase) => {
          setIsMakeComplaintModalOpen(false);
          if (newCase && newCase.id) {
            setComplaintsList(prev => [newCase, ...prev]);
            setToastMessage(`Complaint ${newCase.id} submitted successfully!`);
            setTimeout(() => setToastMessage(''), 4000);
          }
        }}
      />

      {/* Mobile Top App Bar */}
      <header className="mobile-app-header">
        <Link to="/dashboard" className="logo-container">
          <img src="/hrat_nhrc_logo.png" alt="HRAT Logo" className="logo-icon" />
        </Link>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Toggle Navigation Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Overlay Backdrop */}
      <div
        className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'show' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        {/* Sidebar Header */}
        <div className="sidebar-header">
          <Link to="/dashboard" className="logo-container" title="HRAT Portal Home">
            <img
              src={isSidebarCollapsed ? "/hrat_collapsed_logo.png" : "/hrat_nhrc_logo.png"}
              alt="HRAT Logo"
              className={`logo-icon ${isSidebarCollapsed ? 'collapsed-logo' : ''}`}
            />
          </Link>

          {/* Top Nav Collapse Toggle Switch Icon */}
          <button
            type="button"
            className={`sidebar-collapse-toggle ${isSidebarCollapsed ? 'collapsed' : ''}`}
            onClick={toggleSidebar}
            title={isSidebarCollapsed ? "Expand Navigation" : "Collapse Navigation"}
            aria-label="Toggle navigation collapse"
          >
            {isSidebarCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* Primary Navigation Section */}
        <nav className="nav-section">
          {/* 1. Home */}
          <Link to="/dashboard" className="nav-item active" title="Home" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Home size={19} />
              <span>Home</span>
            </div>
            <span className="dot"></span>
          </Link>

          {/* 2. Track Complaints */}
          <Link to="/track" className="nav-item" title="Track Complaints" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Search size={19} />
              <span>Track Complaints</span>
            </div>
          </Link>

          {/* 3. My Profile */}
          <Link to="/profile" className="nav-item" title="My Profile" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <User size={19} />
              <span>My Profile</span>
            </div>
          </Link>

          <div className="sidebar-divider"></div>

          {/* Individual Nav Items */}
          <Link to="/contact" className="nav-item" title="Contact Support" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Headphones size={19} />
              <span>Contact Support</span>
            </div>
          </Link>

          <Link to="/donation" className="nav-item" title="Make a Donation" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Heart size={19} />
              <span>Make a Donation</span>
            </div>
          </Link>

          <a
            href="https://www.nigeriarights.gov.ng/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-item"
            title="Learn about your rights"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="nav-item-content">
              <BookOpen size={19} />
              <span>Learn about your rights</span>
            </div>
          </a>
        </nav>

        {/* Sidebar Footer / User Profile */}
        <div className="sidebar-footer">
          {/* Profile Menu Popup */}
          <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
            <Link to="/profile" className="profile-menu-item" onClick={() => setIsMobileMenuOpen(false)}>
              <User size={16} />
              My Profile & Settings
            </Link>
            <div className="profile-menu-item" onClick={toggleTheme}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </div>
            <div className="sidebar-divider" style={{ margin: '4px 0' }}></div>
            <Link to="/login" className="profile-menu-item" style={{ color: '#EF4444' }} onClick={() => setIsMobileMenuOpen(false)}>
              <LogOut size={16} />
              Sign Out
            </Link>
          </div>

          <Link to="/profile" className="profile-card" title="User Profile">
            <div className="avatar-container">
              <img src="/alicia.png" alt="Banks" className="profile-avatar" />
              <span className="status-indicator"></span>
            </div>
            <div className="profile-info">
              <span className="profile-name">Banks</span>
              <span className="profile-email">banks@example.com</span>
            </div>
          </Link>

          <button
            type="button"
            className="settings-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            aria-label="User Options"
          >
            <MoreVertical size={20} />
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={`main-content dashboard-page-main ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>

        {/* ═══════════════════════════════════════════════════════
            DESKTOP-ONLY BODY (hidden on mobile via CSS)
            ═══════════════════════════════════════════════════════ */}
        <div className="desktop-dashboard-body">
          <header className="content-header">
            <div className="header-title-area">
              <h1>Dashboard Overview</h1>
              <p>Track and manage your complaints.</p>
            </div>
            <div className="header-actions">
              <button
                type="button"
                className="btn-primary"
                onClick={() => setIsMakeComplaintModalOpen(true)}
              >
                <PlusCircle size={18} />
                Make a Complaint
              </button>
            </div>
          </header>

          {/* Top Hero Banner Card */}
          <div className="hero-banner-card">
            <div className="hero-banner-main">
              <div className="hero-banner-content">
                <h2 className="hero-banner-title">{getGreeting()}, Banks.</h2>
                <p className="hero-banner-subtitle situation-report">
                  You have {totalCount} complaint{totalCount === 1 ? '' : 's'} on file — {pendingCount} actively under review and {resolvedCount} resolved.
                </p>
              </div>
              <button type="button" className="ai-orb-btn" onClick={handleOpenVoiceReport} title="Click to file a voice complaint" aria-label="Open AI Voice Quick Report">
                <div className="ai-orb-ring" style={{ animationDelay: '0s' }}></div>
                <div className="ai-orb-ring" style={{ animationDelay: '2.5s' }}></div>
                <div className="ai-orb-ring" style={{ animationDelay: '5s' }}></div>
                
                <div className="ai-orb-sphere">
                  <div className="ai-orb-core-simple"></div>
                </div>

                <div className="ai-orb-icon-center-simple">
                  <Mic size={22} color="#FFFFFF" strokeWidth={2.5} />
                </div>
              </button>
            </div>
            <div className="hero-stats-matrix">
              <div className="hero-stat-item">
                <div className="hero-stat-icon-box"><Layers size={18} /></div>
                <div className="hero-stat-info"><span className="hero-stat-value">{totalCount}</span><span className="hero-stat-label">Total Complaints</span></div>
              </div>
              <div className="hero-matrix-divider"></div>
              <div className="hero-stat-item">
                <div className="hero-stat-icon-box"><ShieldCheck size={18} /></div>
                <div className="hero-stat-info"><span className="hero-stat-value">{resolvedCount}</span><span className="hero-stat-label">Resolved Complaints</span></div>
              </div>
              <div className="hero-matrix-divider"></div>
              <div className="hero-stat-item">
                <div className="hero-stat-icon-box"><Clock size={18} /></div>
                <div className="hero-stat-info"><span className="hero-stat-value">{pendingCount}</span><span className="hero-stat-label">Pending Complaints</span></div>
              </div>
            </div>
          </div>

          {/* MOST RECENT CASE STAGE PROGRESS WIDGET */}
          {(() => {
            const mostRecentCase = complaintsList && complaintsList.length > 0 ? complaintsList[0] : null;
            if (!mostRecentCase) return null;
            const ALL_STAGES = ["Submitted", "Admissibility", "Dept. Assigned", "Supervisor", "Investigation", "Legal Opinion", "Council"];
            const currentIdx = mostRecentCase.currentStageIndex !== undefined ? mostRecentCase.currentStageIndex : 4;
            const stagePercent = Math.round(((currentIdx + 1) / ALL_STAGES.length) * 100);
            const currentStageTitle = ALL_STAGES[currentIdx] || 'Under Investigation';
            const latestTimelineNote = mostRecentCase.timeline && mostRecentCase.timeline[currentIdx]?.note ? mostRecentCase.timeline[currentIdx].note : 'Fact-finding & evidence review active by assigned lead officer.';
            return (
              <div className="recent-case-widget-card animated-fade">
                <div className="recent-widget-header">
                  <div className="recent-widget-title-area">
                    <div className="live-status-badge"><span className="live-pulse-dot"></span><span>MOST RECENT CASE STAGE PROGRESS</span></div>
                    <span className="case-id-badge">{mostRecentCase.id}</span>
                    <span className="case-category-pill">{mostRecentCase.category || 'Human Rights Violation'}</span>
                  </div>
                  <Link to={`/track?id=${mostRecentCase.id}`} className="btn-track-direct" title="Track complete case timeline"><span>Track Full Progress</span><ArrowRight size={16} /></Link>
                </div>
                <div className="recent-widget-body">
                  <div className="recent-case-info-row">
                    <div className="recent-info-main">
                      <h3 className="recent-case-title">{mostRecentCase.title || mostRecentCase.subject}</h3>
                      <p className="recent-case-meta"><span><strong>Filed:</strong> {formatDisplayDate(mostRecentCase)}</span></p>
                    </div>
                  </div>
                  <div className="recent-stage-progress-wrapper">
                    <div className="recent-progress-bar-bg"><div className="recent-progress-bar-fill" style={{ width: `${stagePercent}%` }}></div></div>
                    <div className="recent-stepper-nodes">
                      {ALL_STAGES.map((stgTitle, idx) => {
                        const isDone = idx < currentIdx; const isCurrent = idx === currentIdx;
                        return (<div key={idx} className={`mini-step-node ${isDone ? 'done' : isCurrent ? 'current' : ''}`}><div className="mini-node-circle">{isDone ? <CheckCircle2 size={12} /> : isCurrent ? <div className="mini-inner-dot" /> : (idx + 1)}</div><span className="mini-node-label">{stgTitle}</span></div>);
                      })}
                    </div>
                  </div>
                  <div className="recent-stage-footer-note"><span className="current-stage-title-tag">Stage {currentIdx + 1}: {currentStageTitle}</span><span className="stage-note-text">— {latestTimelineNote}</span></div>
                </div>
              </div>
            );
          })()}

          {/* Complaints Overview & Track Section Table */}
          <section className="complaints-table-container">
            <div className="complaints-table-header">
              <div className="table-title-area">
                <h2>Complaints Overview &amp; Track</h2>
                <p>Filter, search, and monitor your submitted cases in real time.</p>
              </div>
              <div className="table-controls">
                <div className="filter-tabs-pill">
                  <button type="button" className={`tab-btn ${filterStatus === 'All' ? 'active' : ''}`} onClick={() => setFilterStatus('All')}>All<span className="tab-count-badge">{totalCount}</span></button>
                  <button type="button" className={`tab-btn ${filterStatus === 'Pending' ? 'active' : ''}`} onClick={() => setFilterStatus('Pending')}>Pending<span className="tab-count-badge warning">{pendingCount}</span></button>
                  <button type="button" className={`tab-btn ${filterStatus === 'Resolved' ? 'active' : ''}`} onClick={() => setFilterStatus('Resolved')}>Resolved<span className="tab-count-badge success">{resolvedCount}</span></button>
                </div>
                <div className="table-search-box">
                  <Search size={15} className="search-icon" />
                  <input type="text" placeholder="Search ID, title, or agency..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                  {searchQuery && (<button type="button" className="clear-search-btn" onClick={() => setSearchQuery('')}>×</button>)}
                </div>
              </div>
            </div>
            <div className="table-wrapper">
              <table className="complaints-table">
                <thead><tr><th>Tracking ID</th><th>Complaint Details</th><th>Date Filed</th><th>Status</th><th style={{ textAlign: 'right' }}>Action</th></tr></thead>
                <tbody>
                  {paginatedComplaints.length > 0 ? paginatedComplaints.map((item) => (
                    <tr key={item.id}>
                      <td className="tracking-id-cell"><span className="id-code-tag">{item.id}</span></td>
                      <td className="details-cell"><div className="concatenated-details"><h4 className="complaint-item-title">{item.title}</h4><div className="concatenated-meta"><span className="category-tag">{item.category}</span><span className="meta-bullet">•</span><span className="agency-text"><strong>Agency:</strong> {item.agency}</span></div></div></td>
                      <td className="date-cell">{formatDisplayDate(item)}</td>
                      <td className="status-cell"><span className={`status-pill ${(item.status || 'Active').toLowerCase()}`}><span className="status-dot"></span>{item.status || 'Active'}</span></td>
                      <td className="action-cell" style={{ textAlign: 'right' }}><div className="table-actions-flex"><Link to={`/track?id=${encodeURIComponent(item.id)}`} state={{ selectedCaseId: item.id, viewMode: 'detail' }} className="btn-table-action" title="Track Case Progress"><span>Track</span><ExternalLink size={14} /></Link></div></td>
                    </tr>
                  )) : (
                    <tr><td colSpan={5} className="empty-table-state"><div className="empty-state-content"><Filter size={28} className="empty-icon" /><p>No complaints match your current filter criteria.</p><button type="button" className="btn-reset-filter" onClick={() => { setFilterStatus('All'); setSearchQuery(''); }}>Clear Filters</button></div></td></tr>
                  )}
                </tbody>
              </table>
            </div>
            {filteredComplaints.length > 0 && (
              <div className="table-pagination-footer">
                <div className="pagination-info">Showing <strong>{Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredComplaints.length)}</strong> to <strong>{Math.min(currentPage * ITEMS_PER_PAGE, filteredComplaints.length)}</strong> of <strong>{filteredComplaints.length}</strong> complaints</div>
                <div className="pagination-controls">
                  <button type="button" className="btn-pagination-nav" disabled={currentPage === 1} onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))} title="Previous Page"><ChevronLeft size={16} /><span>Previous</span></button>
                  <div className="pagination-pages">{Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (<button key={pageNum} type="button" className={`page-num-btn ${currentPage === pageNum ? 'active' : ''}`} onClick={() => setCurrentPage(pageNum)}>{pageNum}</button>))}</div>
                  <button type="button" className="btn-pagination-nav" disabled={currentPage === totalPages || totalPages === 0} onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))} title="Next Page"><span>Next</span><ChevronRight size={16} /></button>
                </div>
              </div>
            )}
          </section>
        </div>
        {/* END DESKTOP DASHBOARD BODY */}

        {/* ═══════════════════════════════════════════════════════
            MOBILE-ONLY DASHBOARD (Matches Reference Image)
            ═══════════════════════════════════════════════════════ */}
        <div className="mobile-dashboard-body">
          <div className="mob-app-header">
            <div className="mob-app-topbar">
              <Link to="/profile" className="mob-avatar-circle" title="View Profile">
                <img src="/alicia.png" alt="Banks" className="mob-avatar-img" />
              </Link>
              <button type="button" className="mob-bell-btn" aria-label="Notifications">
                <Bell size={20} color="#FFFFFF" />
                <span className="mob-bell-dot" />
              </button>
            </div>

            <div className="mob-app-greeting-area">
              <h1 className="mob-app-greeting">Hello, Banks 👋</h1>
              <p className="mob-app-subtext">Do not allow any evil go unreported</p>
            </div>

            <div className="mob-app-hero-card">
              <div className="mob-hero-stats-grid">
                <div className="mob-hero-stat-block">
                  <div className="mob-hero-icon-bg">
                    <AlertCircle size={18} color="#34D399" />
                  </div>
                  <span className="mob-hero-stat-val">{totalCount}</span>
                  <span className="mob-hero-stat-label">Total</span>
                </div>
                <div className="mob-hero-stat-divider"></div>
                <div className="mob-hero-stat-block">
                  <div className="mob-hero-icon-bg">
                    <ShieldCheck size={18} color="#34D399" />
                  </div>
                  <span className="mob-hero-stat-val">{resolvedCount}</span>
                  <span className="mob-hero-stat-label">Resolved</span>
                </div>
                <div className="mob-hero-stat-divider"></div>
                <div className="mob-hero-stat-block">
                  <div className="mob-hero-icon-bg">
                    <Clock size={18} color="#34D399" />
                  </div>
                  <span className="mob-hero-stat-val">{pendingCount}</span>
                  <span className="mob-hero-stat-label">Pending</span>
                </div>
              </div>

              <button
                type="button"
                className="mob-hero-report-btn"
                onClick={() => setIsMakeComplaintModalOpen(true)}
              >
                <FilePlus size={18} />
                <span>Report a Case</span>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="mob-app-content">
            <div className="mob-section-header">
              <h2 className="mob-section-title">Recent Complaints</h2>
              <Link to="/track" className="mob-view-all-link">
                <span>View all</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="mob-app-card-stack">
              {complaintsList && complaintsList.length > 0 ? (
                complaintsList.map((item, idx) => {
                  const currentIdx = item.currentStageIndex !== undefined ? item.currentStageIndex : (item.status === 'Resolved' ? 6 : 1);
                  const percent = item.status === 'Resolved' ? 100 : Math.round(((currentIdx + 1) / 7) * 100);
                  const pastelColors = ['#F3E8FF', '#E0E7FF', '#ECFDF5'];
                  const iconColors = ['#9333EA', '#4F46E5', '#059669'];
                  const bgCol = pastelColors[idx % 3];
                  const icCol = iconColors[idx % 3];

                  return (
                    <Link
                      key={item.id || idx}
                      to={`/track?id=${encodeURIComponent(item.id)}`}
                      state={{ selectedCaseId: item.id, viewMode: 'detail' }}
                      className="mob-app-card"
                    >
                      <div className="mob-card-top-row">
                        <div className="mob-card-main-info">
                          <div className="mob-card-title-row">
                            <h3 className="mob-card-title">{item.title || item.subject}</h3>
                            <span className="mob-orange-badge">
                              {item.status === 'Resolved' ? 'Resolved' : 'Under Investigation'}
                            </span>
                          </div>
                          <p className="mob-card-line">
                            <span className="mob-line-label">Victim:</span> {item.victimName || item.complainant || 'Banks'}
                          </p>
                          <p className="mob-card-line">
                            <span className="mob-line-label">Alleged Violator:</span> {item.violatorName || item.agency || 'Alleged Respondent'}
                          </p>
                        </div>
                        <ChevronRight size={18} className="mob-card-arrow" />
                      </div>

                      <div className="mob-card-bottom-progress">
                        <div className="mob-card-progress-bar">
                          <div
                            className="mob-card-progress-fill"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    </Link>
                  );
                })
              ) : (
                <div className="mob-empty-state">
                  <p>No complaints found.</p>
                </div>
              )}
            </div>
          </div>
        </div>
        {/* END MOBILE DASHBOARD BODY */}

      </main>

      {/* Voice Quick Report Modal Overlay (Follows Official Make-a-Complaint Wizard) */}
      {isVoiceModalOpen && (
        <div className="modal-backdrop-overlay">
          <div className="voice-report-modal large-wizard-modal">
            {/* Modal Header */}
            <div className="voice-modal-header">
              <div className="header-title">
                <Sparkles size={20} className="header-icon-sparkle" />
                <h3>Make a Complaint — AI Voice Autofill</h3>
              </div>
              <button
                type="button"
                className="close-modal-btn"
                onClick={handleCloseVoiceModal}
              >
                <X size={20} />
              </button>
            </div>

            {/* STEP 1: Voice Recording in Progress */}
            {voiceStep === 'recording' && (
              <div className="voice-step-recording">
                <div className="listening-visualizer">
                  <div className="siri-talking-liquid-blob mini">
                    <div className="siri-voice-wave wave-1"></div>
                    <div className="siri-voice-wave wave-2"></div>
                  </div>
                </div>

                <div className="voice-status-heading">
                  <span className="live-mic-pulse"></span>
                  <h4>Listening to your report...</h4>
                  <p>Describe what happened. AI will automatically populate all sections of the <strong>Make a Complaint</strong> form.</p>
                </div>

                {/* Transcribed Speech Text Box */}
                <div className="transcription-live-box">
                  <p>{voiceTranscript || "Start speaking now... (e.g. 'I want to report an unlawful arrest at Central Police Station by Officer Johnson yesterday...')"}</p>
                </div>

                {/* Action Controls */}
                <div className="voice-modal-actions">
                  <button
                    type="button"
                    className="btn-stop-recording"
                    onClick={stopSpeechRecognition}
                  >
                    <Square size={16} />
                    <span>Stop & Autofill Complaint Form</span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: AI Triaging & Structuring Report */}
            {voiceStep === 'processing' && (
              <div className="voice-step-processing">
                <Loader2 size={42} className="ai-processing-spinner" />
                <h4>AI Auto-Filling Complaint Form...</h4>
                <p>Structuring Victim, Alleged Violator, Rights Category, and Incident Details across the Make a Complaint wizard.</p>
              </div>
            )}

            {/* STEP 3: Review & Edit Pre-filled Make-a-Complaint Wizard Form */}
            {voiceStep === 'review' && (
              <form className="voice-step-review" onSubmit={handleSubmitVoiceReport}>
                <div className="review-intro-alert">
                  <CheckCircle2 size={18} />
                  <span>AI has auto-filled your <strong>Make a Complaint</strong> form. Review and edit any field below.</span>
                </div>

                {/* Official Make a Complaint Stepper Tab Navigation */}
                <div className="wizard-modal-stepper-tabs">
                  <button
                    type="button"
                    className={`stepper-tab-btn ${activeFormTab === 'incident' ? 'active' : ''}`}
                    onClick={() => setActiveFormTab('incident')}
                  >
                    <ShieldAlert size={15} />
                    <span>1. Incident Details</span>
                  </button>

                  <button
                    type="button"
                    className={`stepper-tab-btn ${activeFormTab === 'victim' ? 'active' : ''}`}
                    onClick={() => setActiveFormTab('victim')}
                  >
                    <User size={15} />
                    <span>2. Victim Info</span>
                  </button>

                  <button
                    type="button"
                    className={`stepper-tab-btn ${activeFormTab === 'violator' ? 'active' : ''}`}
                    onClick={() => setActiveFormTab('violator')}
                  >
                    <Users size={15} />
                    <span>3. Alleged Violator</span>
                  </button>

                  <button
                    type="button"
                    className={`stepper-tab-btn ${activeFormTab === 'category' ? 'active' : ''}`}
                    onClick={() => setActiveFormTab('category')}
                  >
                    <FileText size={15} />
                    <span>4. Rights Category</span>
                  </button>
                </div>

                {/* SECTION 1: Incident Details */}
                {activeFormTab === 'incident' && (
                  <div className="form-grid-modal animated-fade">
                    <div className="form-group-modal full-width">
                      <label>Incident Subject / Headline</label>
                      <input
                        type="text"
                        value={reportForm.subject}
                        onChange={(e) => setReportForm({ ...reportForm, subject: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal">
                      <label>Incident Date</label>
                      <input
                        type="date"
                        value={reportForm.date}
                        onChange={(e) => setReportForm({ ...reportForm, date: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal">
                      <label>Incident Location</label>
                      <input
                        type="text"
                        value={reportForm.location}
                        onChange={(e) => setReportForm({ ...reportForm, location: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal full-width">
                      <label>Assigned NHRC Office / Desk</label>
                      <input
                        type="text"
                        value={reportForm.office}
                        onChange={(e) => setReportForm({ ...reportForm, office: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal full-width">
                      <label>Detailed Incident Description (Voice Transcript)</label>
                      <textarea
                        rows={4}
                        value={reportForm.description}
                        onChange={(e) => setReportForm({ ...reportForm, description: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* SECTION 2: Victim Info */}
                {activeFormTab === 'victim' && (
                  <div className="form-grid-modal animated-fade">
                    <div className="form-group-modal">
                      <label>Victim Full Name</label>
                      <input
                        type="text"
                        value={reportForm.victimName}
                        onChange={(e) => setReportForm({ ...reportForm, victimName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal">
                      <label>Victim Email Address</label>
                      <input
                        type="email"
                        value={reportForm.victimEmail}
                        onChange={(e) => setReportForm({ ...reportForm, victimEmail: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal">
                      <label>Victim Phone Number</label>
                      <input
                        type="text"
                        value={reportForm.victimPhone}
                        onChange={(e) => setReportForm({ ...reportForm, victimPhone: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal">
                      <label>Gender</label>
                      <select
                        value={reportForm.victimGender}
                        onChange={(e) => setReportForm({ ...reportForm, victimGender: e.target.value })}
                      >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other / Prefer not to say</option>
                      </select>
                    </div>

                    <div className="form-group-modal full-width">
                      <label>Victim Residential Address</label>
                      <input
                        type="text"
                        value={reportForm.victimAddress}
                        onChange={(e) => setReportForm({ ...reportForm, victimAddress: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* SECTION 3: Alleged Violator */}
                {activeFormTab === 'violator' && (
                  <div className="form-grid-modal animated-fade">
                    <div className="form-group-modal full-width">
                      <label>Alleged Violator Name / Officer</label>
                      <input
                        type="text"
                        value={reportForm.violatorName}
                        onChange={(e) => setReportForm({ ...reportForm, violatorName: e.target.value })}
                        required
                      />
                    </div>

                    <div className="form-group-modal full-width">
                      <label>Violator Station / Agency / Office</label>
                      <input
                        type="text"
                        value={reportForm.violatorOffice}
                        onChange={(e) => setReportForm({ ...reportForm, violatorOffice: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                )}

                {/* SECTION 4: Rights Category */}
                {activeFormTab === 'category' && (
                  <div className="form-grid-modal animated-fade">
                    <div className="form-group-modal full-width">
                      <label>Primary Rights Category</label>
                      <select
                        value={reportForm.category}
                        onChange={(e) => setReportForm({ ...reportForm, category: e.target.value })}
                      >
                        <option value="Civil & Political Rights">Civil & Political Rights</option>
                        <option value="Economic & Social Rights">Economic & Social Rights</option>
                        <option value="Property Rights">Property Rights</option>
                        <option value="Health & Well-being">Health & Well-being</option>
                        <option value="Women & Children Rights">Women & Children Rights</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Modal Footer Actions */}
                <div className="review-modal-footer">
                  <button
                    type="button"
                    className="btn-modal-cancel"
                    onClick={handleCloseVoiceModal}
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="btn-modal-submit"
                  >
                    <Send size={16} />
                    <span>Submit Complaint</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ── MOBILE BOTTOM NAV BAR ── */}
      <MobileBottomNav
        onOpenWizard={() => setIsMakeComplaintModalOpen(true)}
      />
    </div>
  );
}
