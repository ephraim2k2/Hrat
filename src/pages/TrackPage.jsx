import React, { useState, useEffect } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  Home,
  FileText,
  Search,
  Bell,
  Headphones,
  Heart,
  BookOpen,
  PlusCircle,
  Settings,
  LogOut,
  Moon,
  Sun,
  MoreVertical,
  Menu,
  X,
  CheckCircle2,
  Clock,
  ShieldAlert,
  User,
  Users,
  MapPin,
  Calendar,
  Building,
  Download,
  AlertCircle,
  Sparkles,
  Shield,
  ShieldCheck,
  ArrowLeft,
  Image as ImageIcon,
  Eye,
  Paperclip,
  Plus,
  Trash2,
  AlertOctagon,
  Check,
  ChevronLeft,
  ChevronRight,
  Edit3,
  FilePlus,
  EyeOff,
  Layers
} from 'lucide-react';
import '../styles/style.css';
import MobileBottomNav from '../components/MobileBottomNav';
import MakeComplaintModal from '../components/modals/MakeComplaintModal';
import ComplaintWizardForm from '../components/forms/ComplaintWizardForm';

// Initial sample cases
const sampleCasesData = [
  {
    id: 'HR-2026-8942',
    title: 'Petition Against Unlawful Demolition & Forced Eviction at Kuchingoro Extension',
    category: 'Property & Housing Rights',
    dateFiled: 'Jul 24, 2026',
    currentStageIndex: 4, // Stage 5: Under Investigation
    victim: {
      name: 'Chief Kenneth Okafor (Representing 143 Displaced Residents)',
      email: 'alicia@example.com',
      phone: '+234 803 123 4567',
      address: 'Plot 42, Kuchingoro Resettlement Layout, AMAC, Abuja (FCT)'
    },
    violator: {
      name: 'Federal Capital Development Authority (FCDA) Taskforce',
      office: 'FCDA Department of Development Control, Zone 6, Abuja'
    },
    assignedDesk: 'NHRC Directorate of Economic, Social & Cultural Rights',
    leadOfficer: 'Senior Investigator Barrister Chukwuemeka Eze',
    description: 'Petition filed on behalf of 143 community residents regarding summary demolition of residential and commercial properties by FCDA enforcement officers without the 90-day statutory notice required under the FCT Urban & Regional Planning Law, causing severe hardship and mass displacement.',
    evidenceFiles: [
      { id: 'ev-1', title: 'Official Land Title Deed & Approved Building Blueprint.pdf', type: 'image', url: '/evidence_land_deed.png', size: '3.1 MB', date: 'Jul 24, 2026' }
    ],
    timeline: [
      { stageId: 1, title: 'Case Created', date: 'Jul 24, 2026 - 09:15 AM', note: 'Formal petition registered on behalf of 143 displaced Kuchingoro residents.', completed: true },
      { stageId: 2, title: 'Admissibility Check', date: 'Jul 24, 2026 - 11:30 AM', note: 'Declared admissible under Article 14 (Right to Property) of the African Charter.', completed: true },
      { stageId: 3, title: 'Assigned to dept.', date: 'Jul 25, 2026 - 08:45 AM', note: 'Assigned to NHRC Directorate of Economic, Social & Cultural Rights.', completed: true },
      { stageId: 4, title: 'Assigned to Supervisor', date: 'Jul 25, 2026 - 02:10 PM', note: 'Lead Officer Barrister Chukwuemeka Eze assigned to conduct field audit.', completed: true },
      { stageId: 5, title: 'Under Investigation', date: 'Jul 26, 2026 - 10:00 AM', note: 'On-site field inspection completed. Subpoena served on FCDA Director for demolition logs.', completed: false, current: true },
      { stageId: 6, title: 'Executive Secretary', date: 'Pending', note: 'Awaiting completion of investigation report.', completed: false },
      { stageId: 7, title: 'Governing Council', date: 'Pending', note: 'Final statutory determination pending.', completed: false }
    ]
  },
  {
    id: 'HR-2026-7310',
    title: 'Arbitrary Land Seizure & Property Eviction',
    category: 'Property Rights',
    dateFiled: 'Jul 18, 2026',
    currentStageIndex: 2, // Stage 3: Assigned to dept.
    victim: {
      name: 'David O. Adeleke',
      email: 'david@example.com',
      phone: '+234 803 111 2233',
      address: 'Mararaba Karu LGA, Nasarawa State'
    },
    violator: {
      name: 'Urban Task Force & Municipal Bureau',
      office: 'State Ministry of Housing'
    },
    assignedDesk: 'NHRC Property & Environmental Desk',
    leadOfficer: 'Counsel Amina Bello',
    description: 'Commercial property demolished without prior statutory 90-day notice or adequate compensation offer.',
    evidenceFiles: [
      { id: 'ev-2', title: 'Land Title Deed & Property Survey Blueprint', type: 'image', url: '/evidence_land_deed.png', size: '3.1 MB', date: 'Jul 18, 2026' }
    ],
    timeline: [
      { stageId: 1, title: 'Case Created', date: 'Jul 18, 2026 - 02:20 PM', note: 'Case registered with submitted land deeds and demolition photos.', completed: true },
      { stageId: 2, title: 'Admissibility Check', date: 'Jul 20, 2026 - 09:00 AM', note: 'Screened and declared admissible under Article 14 of the Charter.', completed: true },
      { stageId: 3, title: 'Assigned to dept.', date: 'Jul 22, 2026 - 01:15 PM', note: 'Transferred to Directorate of Economic, Social & Cultural Rights.', completed: false, current: true },
      { stageId: 4, title: 'Assigned to Supervisor', date: 'Pending', note: 'Awaiting supervisor allocation.', completed: false },
      { stageId: 5, title: 'Under Investigation', date: 'Pending', note: 'Pending field inspection.', completed: false },
      { stageId: 6, title: 'Executive Secretary', date: 'Pending', note: 'Pending report submission.', completed: false },
      { stageId: 7, title: 'Governing Council', date: 'Pending', note: 'Pending final review.', completed: false }
    ]
  },
  {
    id: 'HR-2026-5129',
    title: 'Gender-Based Discrimination & Workplace Dismissal',
    category: 'Women & Children Rights',
    dateFiled: 'Jul 10, 2026',
    currentStageIndex: 6, // Stage 7: Governing Council
    victim: {
      name: 'Grace N. Okon',
      email: 'grace@example.com',
      phone: '+234 812 999 8877',
      address: 'Maitama District, Abuja FCT'
    },
    violator: {
      name: 'Apex Finance Corp HR Dept.',
      office: 'Abuja Regional Headquarters'
    },
    assignedDesk: 'NHRC Gender & Vulnerable Groups Directorate',
    leadOfficer: 'Director Grace Danjuma',
    description: 'Terminated from employment post-maternity leave in direct violation of Labour Act provisions.',
    timeline: [
      { stageId: 1, title: 'Case Created', date: 'Jul 10, 2026 - 10:00 AM', note: 'Filed with employer correspondence and termination letter.', completed: true },
      { stageId: 2, title: 'Admissibility Check', date: 'Jul 11, 2026 - 11:00 AM', note: 'Verified admissible under CEDAW convention principles.', completed: true },
      { stageId: 3, title: 'Assigned to dept.', date: 'Jul 12, 2026 - 03:30 PM', note: 'Assigned to Women & Children Rights Directorate.', completed: true },
      { stageId: 4, title: 'Assigned to Supervisor', date: 'Jul 14, 2026 - 09:15 AM', note: 'Supervisor assigned for employer conciliation.', completed: true },
      { stageId: 5, title: 'Under Investigation', date: 'Jul 16, 2026 - 02:00 PM', note: 'Joint hearing conducted with respondent corporate counsel.', completed: true },
      { stageId: 6, title: 'Executive Secretary', date: 'Jul 21, 2026 - 04:45 PM', note: 'Executive Secretary approved recommendation for reinstatement & damages.', completed: true },
      { stageId: 7, title: 'Governing Council', date: 'Jul 25, 2026 - 11:30 AM', note: 'Governing Council issued final binding enforcement directive to respondent.', completed: false, current: true }
    ]
  }
];

export default function TrackPage() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('hrat-theme') === 'dark';
  });

  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStage, setFilterStage] = useState('All');
  const [detailSubTab, setDetailSubTab] = useState('overview'); // 'overview' | 'details' | 'evidence'

  // The 7 official pipeline stages
  const STAGES = [
    { id: 1, name: 'Case Created', short: 'Created', desc: 'Complaint registered in database' },
    { id: 2, name: 'Admissibility Check', short: 'Admissibility', desc: 'Legal jurisdiction & merit screening' },
    { id: 3, name: 'Assigned to dept.', short: 'Dept. Assigned', desc: 'Routed to specialized directorate' },
    { id: 4, name: 'Assigned to Supervisor', short: 'Supervisor', desc: 'Lead investigator designated' },
    { id: 5, name: 'Under Investigation', short: 'Investigation', desc: 'Evidence gathering & hearings' },
    { id: 6, name: 'Executive Secretary', short: 'Exec. Sec.', desc: 'Final executive report review' },
    { id: 7, name: 'Governing Council', short: 'Council', desc: 'Final ruling & enforcement' }
  ];

  // Helper to load user submitted complaints + sample cases safely
  const loadAllCases = () => {
    try {
      const savedUserComplaints = localStorage.getItem('hrat_user_complaints');
      if (savedUserComplaints) {
        const parsed = JSON.parse(savedUserComplaints);
        if (Array.isArray(parsed)) {
          const formattedUserCases = parsed.map((item, idx) => ({
            id: item.id || `HR-2026-${1000 + idx}`,
            title: item.title || item.subject || 'Human Rights Incident Report',
            category: item.category || 'Civil & Political Rights',
            dateFiled: item.date || 'Jul 26, 2026',
            currentStageIndex: item.currentStageIndex !== undefined ? item.currentStageIndex : 0,
            victim: {
              name: item.victimName || item.victim?.name || 'Banks',
              email: item.victimEmail || item.victim?.email || 'banks@example.com',
              phone: item.victimPhone || item.victim?.phone || '+234 802 345 6789',
              address: item.victimAddress || item.victim?.address || 'Lagos, Nigeria'
            },
            violator: {
              name: item.violatorName || item.violator?.name || 'Alleged Respondent',
              office: item.violatorOffice || item.agency || 'Local Division'
            },
            assignedDesk: item.agency || 'NHRC Legal Directorate',
            leadOfficer: 'Duty Investigator (Triage Desk)',
            description: item.description || 'Submitted complaint undergoing initial administrative review.',
            timeline: [
              { stageId: 1, title: 'Case Created', date: `${item.date || 'Jul 26, 2026'} - Logged`, note: 'Complaint registered via portal. Tracking ID generated.', completed: true, current: true },
              { stageId: 2, title: 'Admissibility Check', date: 'Pending', note: 'Legal team reviewing jurisdiction & merit.', completed: false },
              { stageId: 3, title: 'Assigned to dept.', date: 'Pending', note: 'Awaiting department routing.', completed: false },
              { stageId: 4, title: 'Assigned to Supervisor', date: 'Pending', note: 'Awaiting lead supervisor allocation.', completed: false },
              { stageId: 5, title: 'Under Investigation', date: 'Pending', note: 'Awaiting field investigation.', completed: false },
              { stageId: 6, title: 'Executive Secretary', date: 'Pending', note: 'Awaiting report submission.', completed: false },
              { stageId: 7, title: 'Governing Council', date: 'Pending', note: 'Awaiting final determination.', completed: false }
            ]
          }));
          return [...formattedUserCases, ...sampleCasesData];
        }
      }
    } catch (e) {
      console.error("Error loading saved cases:", e);
    }
    return sampleCasesData;
  };

  const location = useLocation();
  const [searchParams] = useSearchParams();

  // Read initial target case ID directly from URL or navigation state
  const getInitialTargetId = () => {
    try {
      const urlId = new URLSearchParams(window.location.search).get('id');
      return urlId || location.state?.selectedCaseId || null;
    } catch (e) {
      return null;
    }
  };

  const initialTargetId = getInitialTargetId();

  const [casesList, setCasesList] = useState(() => loadAllCases());
  const [selectedCaseId, setSelectedCaseId] = useState(() => initialTargetId || 'HR-2026-8942');
  const [viewMode, setViewMode] = useState(() => (initialTargetId || location.state?.viewMode === 'detail') ? 'detail' : 'grid');
  const [previewImage, setPreviewImage] = useState(null); // { url, title }
  const [withdrawModalCase, setWithdrawModalCase] = useState(null);
  const [withdrawReason, setWithdrawReason] = useState('Settled Amicably / Out of Court');
  const [toastMessage, setToastMessage] = useState('');
  const [isMakeComplaintModalOpen, setIsMakeComplaintModalOpen] = useState(false);

  // Edit & Furnish Additional Information Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingCase, setEditingCase] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editVictimName, setEditVictimName] = useState('');
  const [editVictimEmail, setEditVictimEmail] = useState('');
  const [editVictimPhone, setEditVictimPhone] = useState('');
  const [editVictimAddress, setEditVictimAddress] = useState('');
  const [editViolatorName, setEditViolatorName] = useState('');
  const [editViolatorOffice, setEditViolatorOffice] = useState('');
  const [confidentialityRequest, setConfidentialityRequest] = useState('none'); // 'none' | 'partial' | 'full'
  const [additionalNoteInput, setAdditionalNoteInput] = useState('');

  const handleOpenEditModal = (targetCase) => {
    if (!targetCase || targetCase.isWithdrawn) return;
    setEditingCase(targetCase);
    setEditTitle(targetCase.title || targetCase.subject || '');
    setEditCategory(targetCase.category || 'Civil & Political Rights');
    setEditDescription(targetCase.description || '');
    setEditVictimName(targetCase.victim?.name || '');
    setEditVictimEmail(targetCase.victim?.email || '');
    setEditVictimPhone(targetCase.victim?.phone || '');
    setEditVictimAddress(targetCase.victim?.address || '');
    setEditViolatorName(targetCase.violator?.name || '');
    setEditViolatorOffice(targetCase.violator?.office || targetCase.agency || '');
    setConfidentialityRequest(targetCase.confidentialityRequest || 'none');
    setAdditionalNoteInput('');
    setIsEditModalOpen(true);
  };

  const handleSaveEditComplaint = () => {
    if (!editingCase) return;

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const timestampStr = `${formattedDate} • ${formattedTime}`;

    const origTitle = editingCase.title || editingCase.subject || '';
    const hasTitleChanged = editTitle.trim() && editTitle.trim() !== origTitle;
    const hasCategoryChanged = editCategory && editCategory !== editingCase.category;
    const hasDescChanged = editDescription.trim() && editDescription.trim() !== editingCase.description;
    const hasVictimNameChanged = editVictimName.trim() && editVictimName.trim() !== editingCase.victim?.name;
    const hasVictimEmailChanged = editVictimEmail.trim() && editVictimEmail.trim() !== editingCase.victim?.email;
    const hasPhoneChanged = editVictimPhone.trim() && editVictimPhone.trim() !== editingCase.victim?.phone;
    const hasAddressChanged = editVictimAddress.trim() && editVictimAddress.trim() !== editingCase.victim?.address;
    const hasViolatorNameChanged = editViolatorName.trim() && editViolatorName.trim() !== editingCase.violator?.name;
    const hasViolatorOfficeChanged = editViolatorOffice.trim() && editViolatorOffice.trim() !== (editingCase.violator?.office || editingCase.agency);
    const hasConfChanged = confidentialityRequest !== (editingCase.confidentialityRequest || 'none');

    const newModRecord = {
      id: `mod-${Date.now()}`,
      timestamp: timestampStr,
      author: 'Complainant (Banks)',
      statement: additionalNoteInput.trim() ? additionalNoteInput.trim() : null,
      updatedTitle: hasTitleChanged ? editTitle.trim() : null,
      updatedCategory: hasCategoryChanged ? editCategory : null,
      updatedDescription: hasDescChanged ? editDescription.trim() : null,
      updatedVictimName: hasVictimNameChanged ? editVictimName.trim() : null,
      updatedVictimEmail: hasVictimEmailChanged ? editVictimEmail.trim() : null,
      updatedPhone: hasPhoneChanged ? editVictimPhone.trim() : null,
      updatedAddress: hasAddressChanged ? editVictimAddress.trim() : null,
      updatedViolatorName: hasViolatorNameChanged ? editViolatorName.trim() : null,
      updatedViolatorOffice: hasViolatorOfficeChanged ? editViolatorOffice.trim() : null,
      confidentialityRequest: hasConfChanged ? confidentialityRequest : null,
    };

    const updatedCases = casesList.map(c => {
      if (c.id === editingCase.id) {
        const existingMods = c.modificationsHistory || [];
        const existingTimeline = c.timeline || [];

        const newTimelineEntry = {
          stageId: existingTimeline.length + 1,
          title: 'Case Information Updated',
          date: timestampStr,
          note: additionalNoteInput.trim()
            ? `Complainant statement added: "${additionalNoteInput.trim()}"`
            : 'Complainant updated case fields & information.',
          completed: true,
          isUserEdit: true
        };

        return {
          ...c,
          title: editTitle.trim() || c.title,
          subject: editTitle.trim() || c.subject,
          category: editCategory || c.category,
          description: editDescription.trim() || c.description,
          confidentialityRequest: confidentialityRequest,
          victim: {
            ...c.victim,
            name: editVictimName.trim() || c.victim?.name,
            email: editVictimEmail.trim() || c.victim?.email,
            phone: editVictimPhone.trim() || c.victim?.phone,
            address: editVictimAddress.trim() || c.victim?.address
          },
          violator: {
            ...c.violator,
            name: editViolatorName.trim() || c.violator?.name,
            office: editViolatorOffice.trim() || c.violator?.office
          },
          agency: editViolatorName.trim() || c.agency,
          modificationsHistory: [newModRecord, ...existingMods],
          timeline: [...existingTimeline, newTimelineEntry]
        };
      }
      return c;
    });

    setCasesList(updatedCases);
    try {
      localStorage.setItem('hrat_user_complaints', JSON.stringify(updatedCases));
    } catch (e) {
      console.error("Error saving updated case modifications:", e);
    }

    setToastMessage(`Case updates recorded with timestamp (${timestampStr}).`);
    setIsEditModalOpen(false);
    setEditingCase(null);

    setTimeout(() => setToastMessage(''), 4500);
  };

  useEffect(() => {
    const caseIdFromUrl = searchParams.get('id') || location.state?.selectedCaseId;
    const isEditRequested = searchParams.get('edit') === 'true' || location.state?.openEdit === true;

    if (caseIdFromUrl) {
      setSelectedCaseId(caseIdFromUrl);
      setViewMode('detail');
      window.scrollTo(0, 0);

      if (isEditRequested) {
        const foundCase = casesList.find(c => c.id === caseIdFromUrl);
        if (foundCase) {
          handleOpenEditModal(foundCase);
        }
      }
    }
  }, [location.state, searchParams]);

  useEffect(() => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('hrat-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('hrat-theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(prev => !prev);
  const toggleSidebar = () => setIsSidebarCollapsed(prev => !prev);

  const handleConfirmWithdraw = () => {
    if (!withdrawModalCase) return;

    const updatedCases = casesList.map(c => {
      if (c.id === withdrawModalCase.id) {
        return {
          ...c,
          isWithdrawn: true,
          timeline: [
            ...(c.timeline || []),
            {
              stageId: (c.timeline?.length || 0) + 1,
              title: 'Case Formally Withdrawn',
              date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
              note: `Complaint formally withdrawn by complainant. Reason: ${withdrawReason || 'Settled Amicably'}.`,
              completed: true
            }
          ]
        };
      }
      return c;
    });

    setCasesList(updatedCases);
    try {
      localStorage.setItem('hrat_user_complaints', JSON.stringify(updatedCases));
    } catch (e) {
      console.error("Error saving updated complaints:", e);
    }

    setToastMessage(`Complaint ${withdrawModalCase.id} has been successfully withdrawn.`);
    setWithdrawModalCase(null);

    setTimeout(() => setToastMessage(''), 4500);
  };

  // Safe search & filtering
  const filteredCases = casesList.filter(item => {
    if (!item) return false;
    const titleStr = item.title || '';
    const idStr = item.id || '';
    const violatorStr = item.violator?.name || '';
    const catStr = item.category || '';
    const q = searchQuery.toLowerCase();

    const matchesSearch =
      idStr.toLowerCase().includes(q) ||
      titleStr.toLowerCase().includes(q) ||
      violatorStr.toLowerCase().includes(q) ||
      catStr.toLowerCase().includes(q);

    if (filterStage === 'All') return matchesSearch;
    if (filterStage === 'Active') return matchesSearch && (item.currentStageIndex || 0) < 6;
    if (filterStage === 'Completed') return matchesSearch && (item.currentStageIndex === 6);
    return matchesSearch;
  });

  let selectedCase = casesList.find(
    c => c && c.id && String(c.id).trim().toLowerCase() === String(selectedCaseId).trim().toLowerCase()
  );

  if (!selectedCase) {
    selectedCase = sampleCasesData.find(
      c => c && c.id && String(c.id).trim().toLowerCase() === String(selectedCaseId).trim().toLowerCase()
    );
  }

  if (!selectedCase) {
    selectedCase = casesList[0] || sampleCasesData[0];
  }

  const safeStageIdx = selectedCase?.currentStageIndex !== undefined ? selectedCase.currentStageIndex : 0;
  const currentStageObj = STAGES[safeStageIdx] || STAGES[0];
  const safeTimeline = selectedCase?.timeline || [];

  return (
    <div className="dashboard-container">
      {/* Mobile Top Header */}
      <header className="mobile-app-header">
        <Link to="/dashboard" className="logo-container">
          <img src="/hrat_nhrc_logo.png" alt="HRAT Logo" className="logo-icon" />
        </Link>
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      <div
        className={`mobile-sidebar-overlay ${isMobileMenuOpen ? 'show' : ''}`}
        onClick={() => setIsMobileMenuOpen(false)}
      ></div>

      {/* Sidebar Navigation */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''} ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="logo-container">
            <img
              src={isSidebarCollapsed ? "/hrat_collapsed_logo.png" : "/hrat_nhrc_logo.png"}
              alt="HRAT Logo"
              className="logo-icon"
            />
          </Link>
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

        <nav className="nav-section">
          <Link to="/dashboard" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Home size={19} />
              <span>Home</span>
            </div>
          </Link>

          <Link to="/track" className="nav-item active" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Search size={19} />
              <span>Track Complaints</span>
            </div>
            <span className="dot"></span>
          </Link>

          <Link to="/profile" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <User size={19} />
              <span>My Profile</span>
            </div>
          </Link>

          <div className="sidebar-divider"></div>

          <Link to="/contact" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="nav-item-content">
              <Headphones size={19} />
              <span>Contact Support</span>
            </div>
          </Link>

          <Link to="/donation" className="nav-item" onClick={() => setIsMobileMenuOpen(false)}>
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
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <div className="nav-item-content">
              <BookOpen size={19} />
              <span>Learn about your rights</span>
            </div>
          </a>
        </nav>

        {/* Sidebar Footer */}
        <div className="sidebar-footer">
          <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
            <div className="profile-menu-item" onClick={toggleTheme}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </div>
            <Link to="/login" className="profile-menu-item" style={{ color: '#EF4444' }}>
              <LogOut size={16} />
              Sign Out
            </Link>
          </div>

          <div className="profile-card" onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <div className="avatar-container">
              <img src="/alicia.png" alt="Banks" className="profile-avatar" />
              <span className="status-indicator"></span>
            </div>
            <div className="profile-info">
              <span className="profile-name">Banks</span>
              <span className="profile-email">banks@example.com</span>
            </div>
          </div>
          <button type="button" className="settings-btn" onClick={() => setShowProfileMenu(!showProfileMenu)}>
            <MoreVertical size={20} />
          </button>
        </div>
      </aside>

      {/* Main Track Content */}
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        {viewMode === 'grid' ? (
          /* ============================================================
             VIEW MODE 1: COMPLAINTS WIDGETS OVERVIEW GRID
             ============================================================ */
          <div className="track-grid-page-wrapper animated-fade">
            <header className="content-header">
              <div className="header-title-row">
                <div className="header-title-area">
                  <h1>Track Complaints</h1>
                  <p>View live administrative progress for your case.</p>
                </div>

                <button type="button" className="header-bell-btn" aria-label="Notifications">
                  <Bell size={19} />
                  <span className="header-bell-dot"></span>
                </button>
              </div>

              <div className="header-actions">
                <button type="button" className="btn-primary" onClick={() => setIsMakeComplaintModalOpen(true)}>
                  <PlusCircle size={18} />
                  File New Complaint
                </button>
              </div>
            </header>

            {/* Filter & Search Bar */}
            <div className="widgets-filter-bar">
              <div className="widgets-search-box">
                <Search size={16} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search complaint ID, title, category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="widgets-filter-pills">
                {['All', 'Active', 'Completed'].map(stage => (
                  <button
                    key={stage}
                    type="button"
                    className={`filter-pill ${filterStage === stage ? 'active' : ''}`}
                    onClick={() => setFilterStage(stage)}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>

            {/* Complaints Cards Grid */}
            <div className="complaints-widgets-grid">
              {filteredCases.map(item => {
                const stageIdx = item.currentStageIndex !== undefined ? item.currentStageIndex : 0;
                const stageObj = STAGES[stageIdx] || STAGES[0];
                const completionPct = Math.round(((stageIdx + 1) / 7) * 100);

                return (
                  <div
                    key={item.id}
                    className="complaint-widget-card"
                    onClick={() => {
                      setSelectedCaseId(item.id);
                      setViewMode('detail');
                    }}
                  >
                    <div className="widget-inner">
                      {/* Header: ID + category */}
                      <div className="widget-card-header">
                        <div className="widget-id-tags">
                          <span className="widget-tracking-code">{item.id}</span>
                        </div>
                        {item.isWithdrawn && (
                          <span className="withdrawn-tag">Withdrawn</span>
                        )}
                      </div>

                      {/* Body: title + description */}
                      <div className="widget-card-body">
                        <h3 className="widget-card-title">{item.title}</h3>
                        <p className="widget-card-desc">{item.description}</p>
                      </div>

                      {/* Meta: officer + filed date */}
                      <div className="widget-meta-row">
                        {item.leadOfficer && (
                          <span className="widget-meta-chip">
                            <User size={11} />
                            <span><strong>Officer:</strong> {item.leadOfficer}</span>
                          </span>
                        )}
                        <span className="widget-meta-chip">
                          <Calendar size={11} />
                          <span><strong>Filed:</strong> {item.dateFiled || 'Jul 26, 2026'}</span>
                        </span>
                      </div>

                      {/* Progress: bar + 7 stage dots */}
                      <div className="widget-progress-section">
                        <div className="widget-progress-labels">
                          <span className="widget-stage-name">Stage {stageIdx + 1} of 7 — {stageObj.name}</span>
                        </div>
                        <div className="widget-progress-track">
                          <div
                            className="widget-progress-fill"
                            style={{ width: `${completionPct}%` }}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="widget-card-footer">
                      <div className="widget-meta-info">
                        <MapPin size={12} />
                        <span>{item.victim?.address?.split(',').slice(-2).join(',').trim() || 'Abuja, FCT'}</span>
                      </div>
                      <button type="button" className="widget-action-btn">
                        <span>View Details</span>
                        <ArrowLeft size={13} style={{ transform: 'rotate(180deg)' }} />
                      </button>
                    </div>
                  </div>
                );
              })}

              {filteredCases.length === 0 && (
                <div className="empty-cases-box full-width">
                  <AlertCircle size={28} />
                  <p>No complaints match your search filter.</p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ============================================================
             VIEW MODE 2: CASE DETAIL VIEW (EXACT MATCH TO UI SCREENSHOT)
             ============================================================ */
          <div className="case-detail-page-container animated-fade">
            {/* Top Navigation & Actions Bar */}
            <div className="detail-top-nav-bar">
              <button
                type="button"
                className="back-to-cases-btn"
                onClick={() => setViewMode('grid')}
              >
                <ArrowLeft size={16} />
                <span>Back to all cases</span>
              </button>

              {selectedCase.isWithdrawn ? (
                <span className="withdrawn-badge-banner">
                  <AlertOctagon size={14} />
                  <span>Case Formally Withdrawn</span>
                </span>
              ) : (
                <div className="detail-actions-group">
                  <button
                    type="button"
                    className="btn-edit-header"
                    onClick={() => handleOpenEditModal(selectedCase)}
                    title="Add extra statements, witness information, or update contact info"
                  >
                    <Edit3 size={14} />
                    <span>Add More Details</span>
                  </button>

                  <button
                    type="button"
                    className="btn-withdraw-header"
                    onClick={() => setWithdrawModalCase(selectedCase)}
                  >
                    <Trash2 size={14} />
                    <span>Withdraw Complaint</span>
                  </button>
                </div>
              )}
            </div>

            {/* Case Header Hero Banner */}
            <div className="case-detail-hero">
              <div className="hero-left-content">
                <div className="hero-tags-row">
                  <span className="detail-tracking-code">{selectedCase.id}</span>
                  <span className="category-pill">{selectedCase.category}</span>
                  <span className="status-stage-pill">
                    Status: {currentStageObj.name}
                  </span>
                </div>
                <h1 className="hero-case-title">{selectedCase.title}</h1>
                <p className="hero-case-description">{selectedCase.description}</p>
                <div className="hero-meta-row">
                  <span><Calendar size={13} /> Filed on {selectedCase.dateFiled || 'Jul 24, 2026'} • 09:15 AM</span>
                  <span>•</span>
                  <span><Sparkles size={13} /> Filed via AI Voice Portal</span>
                  <span>•</span>
                  <span><User size={13} /> Assigned to {selectedCase.leadOfficer || 'Chukwuemeka Eze'}</span>
                </div>
              </div>
            </div>

            {/* Sub-Tab Navigation Bar for Mobile Detail View */}
            <div className="detail-subtabs-nav">
              <button
                type="button"
                className={`detail-subtab-btn ${detailSubTab === 'overview' ? 'active' : ''}`}
                onClick={() => setDetailSubTab('overview')}
              >
                <Clock size={15} />
                <span>Status & Timeline</span>
              </button>
              <button
                type="button"
                className={`detail-subtab-btn ${detailSubTab === 'details' ? 'active' : ''}`}
                onClick={() => setDetailSubTab('details')}
              >
                <FileText size={15} />
                <span>Case Details</span>
              </button>
              <button
                type="button"
                className={`detail-subtab-btn ${detailSubTab === 'evidence' ? 'active' : ''}`}
                onClick={() => setDetailSubTab('evidence')}
              >
                <Layers size={15} />
                <span>Evidence </span>
              </button>
            </div>

            {/* 7-STAGE PIPELINE STEPPER VISUALIZER */}
            <div className={`stepper-visualizer-card mob-section-overview ${detailSubTab !== 'overview' ? 'mob-tab-hidden' : ''}`}>
              <div className="stepper-line-track">
                <div
                  className="stepper-line-fill"
                  style={{ width: `${(safeStageIdx / 6) * 100}%` }}
                ></div>
              </div>

              <div className="stepper-nodes-grid">
                {STAGES.map((stage, idx) => {
                  const isCompleted = idx < safeStageIdx;
                  const isCurrent = idx === safeStageIdx;

                  return (
                    <div
                      key={stage.id}
                      className={`stepper-node-item ${
                        isCompleted ? 'completed' : ''
                      } ${isCurrent ? 'current' : ''}`}
                    >
                      <div className="stepper-circle">
                        {isCompleted ? (
                          <CheckCircle2 size={18} />
                        ) : (
                          <span>{stage.id}</span>
                        )}
                      </div>
                      <div className="stepper-node-label">
                        <span className="stepper-step-num">{stage.id}</span>
                        <h5 className="stepper-step-title">{stage.name}</h5>
                        <span className="stepper-step-date">
                          {isCompleted ? 'Jul 24, 2026' : isCurrent ? 'Current' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 2-COLUMN MAIN CONTENT GRID */}
            <div className="case-detail-content-grid">
              {/* LEFT COLUMN: Activity Timeline */}
              <div className="detail-column-left">
                <div className={`detail-section-card mob-section-overview ${detailSubTab !== 'overview' ? 'mob-tab-hidden' : ''}`}>
                  <h3 className="section-card-title">Activity Timeline</h3>

                  <div className="activity-vertical-timeline">
                    {safeTimeline.map((entry, idx) => {
                      const isPassed = idx <= safeStageIdx;
                      return (
                        <div
                          key={entry.stageId}
                          className={`activity-timeline-item ${isPassed ? 'passed' : 'locked'} ${
                            entry.current ? 'active-current' : ''
                          }`}
                        >
                          <div className="activity-node-icon">
                            {entry.completed ? (
                              <CheckCircle2 size={16} />
                            ) : entry.current ? (
                              <div className="current-ring-inner"></div>
                            ) : (
                              <span className="locked-circle"></span>
                            )}
                          </div>

                          <div className="activity-item-content">
                            <div className="activity-item-header">
                              <h4>{entry.stageId}. {entry.title}</h4>
                              <span className="activity-item-date">{entry.date}</span>
                            </div>
                            <p className="activity-item-note">{entry.note}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Complainant Timestamped Modifications Audit Log Card */}
                <div className={`detail-section-card margin-top-card mob-section-evidence ${detailSubTab !== 'evidence' ? 'mob-tab-hidden' : ''}`}>
                  <div className="section-header-flex">
                    <h3 className="section-card-title">Complainant Additions & Audit History</h3>
               
                  </div>

                  {selectedCase.modificationsHistory && selectedCase.modificationsHistory.length > 0 ? (
                    <div className="modifications-audit-list">
                      {selectedCase.modificationsHistory.map((mod) => (
                        <div key={mod.id} className="modification-audit-item">
                          <div className="mod-audit-header">
                            <div className="mod-author-tag">
                              <User size={13} />
                              <span>{mod.author || 'Complainant'}</span>
                            </div>
                            <div className="mod-timestamp-badge">
                              <Clock size={12} />
                              <span>{mod.timestamp}</span>
                            </div>
                          </div>

                          <div className="mod-audit-body">
                            {mod.statement && (
                              <div className="mod-statement-box">
                                <span className="mod-box-label">Statement Addition:</span>
                                <p className="mod-statement-text">"{mod.statement}"</p>
                              </div>
                            )}

                            {(mod.updatedTitle || mod.updatedCategory || mod.updatedDescription || mod.updatedVictimName || mod.updatedVictimEmail || mod.updatedPhone || mod.updatedAddress || mod.updatedViolatorName || mod.updatedViolatorOffice || mod.confidentialityRequest) && (
                              <div className="mod-fields-tags">
                                {mod.updatedTitle && (
                                  <span className="mod-field-tag">
                                    <strong>Title:</strong> {mod.updatedTitle}
                                  </span>
                                )}
                                {mod.updatedCategory && (
                                  <span className="mod-field-tag">
                                    <strong>Category:</strong> {mod.updatedCategory}
                                  </span>
                                )}
                                {mod.updatedDescription && (
                                  <span className="mod-field-tag">
                                    <strong>Description Updated:</strong> {mod.updatedDescription}
                                  </span>
                                )}
                                {mod.updatedVictimName && (
                                  <span className="mod-field-tag">
                                    <strong>Victim Name:</strong> {mod.updatedVictimName}
                                  </span>
                                )}
                                {mod.updatedVictimEmail && (
                                  <span className="mod-field-tag">
                                    <strong>Email:</strong> {mod.updatedVictimEmail}
                                  </span>
                                )}
                                {mod.updatedPhone && (
                                  <span className="mod-field-tag">
                                    <strong>Phone:</strong> {mod.updatedPhone}
                                  </span>
                                )}
                                {mod.updatedAddress && (
                                  <span className="mod-field-tag">
                                    <strong>Address:</strong> {mod.updatedAddress}
                                  </span>
                                )}
                                {mod.updatedViolatorName && (
                                  <span className="mod-field-tag">
                                    <strong>Respondent:</strong> {mod.updatedViolatorName}
                                  </span>
                                )}
                                {mod.updatedViolatorOffice && (
                                  <span className="mod-field-tag">
                                    <strong>Office:</strong> {mod.updatedViolatorOffice}
                                  </span>
                                )}
                                {mod.confidentialityRequest && (
                                  <span className="mod-field-tag">
                                    <strong>Confidentiality:</strong> {mod.confidentialityRequest === 'none' ? 'Standard' : mod.confidentialityRequest === 'partial' ? 'Partial Confidentiality' : 'Full Anonymity'}
                                  </span>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-modifications-box">
                      <Clock size={20} className="empty-clock-icon" />
                      <p>No additional information has been furnished yet for this case.</p>
                      <button
                        type="button"
                        className="btn-furnish-inline"
                        onClick={() => handleOpenEditModal(selectedCase)}
                        disabled={selectedCase.isWithdrawn}
                      >
                        <Edit3 size={13} />
                        <span>Add Details Now</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT COLUMN: Stacked Cards (Documents & Evidence + Case Details) */}
              <div className="detail-column-right">
                {/* Documents & Evidence Card */}
                <div className={`detail-section-card mob-section-evidence ${detailSubTab !== 'evidence' ? 'mob-tab-hidden' : ''}`}>
                  <div className="section-header-flex">
                    <h3 className="section-card-title">Documents & Evidence</h3>
                    <button type="button" className="btn-link">View all</button>
                  </div>

                  <div className="documents-file-list">
                    <div className="doc-file-row" onClick={() => setPreviewImage({ url: '/evidence_police_log.png', title: 'Police Arrest Report.pdf' })}>
                      <div className="doc-file-icon pdf">
                        <FileText size={18} />
                      </div>
                      <div className="doc-file-info">
                        <span className="doc-name">Police Arrest Report.pdf</span>
                        <span className="doc-meta">PDF • 1.2 MB</span>
                      </div>
                      <a href="/evidence_police_log.png" download className="doc-download-btn" onClick={(e) => e.stopPropagation()}>
                        <Download size={15} />
                      </a>
                    </div>

                    <div className="doc-file-row" onClick={() => setPreviewImage({ url: '/evidence_police_log.png', title: 'Medical Examination Report.pdf' })}>
                      <div className="doc-file-icon pdf">
                        <FileText size={18} />
                      </div>
                      <div className="doc-file-info">
                        <span className="doc-name">Medical Examination Report.pdf</span>
                        <span className="doc-meta">PDF • 1.8 MB</span>
                      </div>
                      <a href="/evidence_police_log.png" download className="doc-download-btn" onClick={(e) => e.stopPropagation()}>
                        <Download size={15} />
                      </a>
                    </div>

                    <div className="doc-file-row" onClick={() => setPreviewImage({ url: '/evidence_police_log.png', title: 'CCTV Footage.mp4' })}>
                      <div className="doc-file-icon media">
                        <ImageIcon size={18} />
                      </div>
                      <div className="doc-file-info">
                        <span className="doc-name">CCTV Footage.mp4</span>
                        <span className="doc-meta">MP4 • 24.5 MB</span>
                      </div>
                      <a href="/evidence_police_log.png" download className="doc-download-btn" onClick={(e) => e.stopPropagation()}>
                        <Download size={15} />
                      </a>
                    </div>

                    <div className="doc-file-row" onClick={() => setPreviewImage({ url: '/evidence_police_log.png', title: 'Witness Statement - Amina Yusuf.pdf' })}>
                      <div className="doc-file-icon pdf">
                        <FileText size={18} />
                      </div>
                      <div className="doc-file-info">
                        <span className="doc-name">Witness Statement - Amina Yusuf.pdf</span>
                        <span className="doc-meta">PDF • 1.1 MB</span>
                      </div>
                      <a href="/evidence_police_log.png" download className="doc-download-btn" onClick={(e) => e.stopPropagation()}>
                        <Download size={15} />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Case Details Card */}
                <div className={`detail-section-card mob-section-details ${detailSubTab !== 'details' ? 'mob-tab-hidden' : ''}`}>
                  <h3 className="section-card-title">Case Details</h3>

                  <div className="case-spec-list">
                    <div className="spec-item">
                      <span className="spec-label">Case ID</span>
                      <strong className="spec-value mono">{selectedCase.id}</strong>
                    </div>

                    <div className="spec-item">
                      <span className="spec-label">Category</span>
                      <strong className="spec-value">{selectedCase.category}</strong>
                    </div>

                    <div className="spec-item">
                      <span className="spec-label">Filed On</span>
                      <strong className="spec-value">{selectedCase.dateFiled || 'Jul 24, 2026'} • 09:15 AM</strong>
                    </div>

                    <div className="spec-item">
                      <span className="spec-label">Source</span>
                      <strong className="spec-value">AI Voice Portal</strong>
                    </div>

                    <div className="spec-item">
                      <span className="spec-label">Assigned To</span>
                      <div className="spec-value officer-row">
                        <img src="/alicia.png" alt="Officer" className="officer-avatar" />
                        <span>{selectedCase.leadOfficer || 'Chukwuemeka Eze'}</span>
                      </div>
                    </div>

                    <div className="spec-item">
                      <span className="spec-label">Department</span>
                      <strong className="spec-value">{selectedCase.assignedDesk || 'Civil & Political Rights Directorate'}</strong>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* EVIDENCE LIGHTBOX MODAL */}
      {previewImage && (
        <div className="evidence-modal-overlay" onClick={() => setPreviewImage(null)}>
          <div className="evidence-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="evidence-modal-header">
              <div className="evidence-modal-title">
                <ImageIcon size={18} />
                <span>{previewImage.title}</span>
              </div>
              <button
                type="button"
                className="close-modal-btn"
                onClick={() => setPreviewImage(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="evidence-modal-body">
              <img src={previewImage.url} alt={previewImage.title} className="evidence-modal-full-img" />
            </div>
            <div className="evidence-modal-footer">
              <a
                href={previewImage.url}
                download
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Download size={16} />
                <span>Download Original Exhibit</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* WITHDRAW COMPLAINT CONFIRMATION MODAL */}
      {withdrawModalCase && (
        <div className="evidence-modal-overlay" onClick={() => setWithdrawModalCase(null)}>
          <div className="evidence-modal-content withdraw-dialog-card" onClick={(e) => e.stopPropagation()}>
            <div className="evidence-modal-header">
              <div className="evidence-modal-title text-danger">
                <AlertOctagon size={20} className="icon-danger" />
                <span>Withdraw Complaint ({withdrawModalCase.id})</span>
              </div>
              <button
                type="button"
                className="close-modal-btn"
                onClick={() => setWithdrawModalCase(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="withdraw-modal-body">
              <p className="withdraw-warning-text">
                Are you sure you want to formally withdraw complaint <strong>{withdrawModalCase.id}</strong>?
                This action will notify lead investigator <strong>{withdrawModalCase.leadOfficer || 'assigned desk officer'}</strong> and officially close active investigation proceedings.
              </p>

              <div className="withdraw-reason-field">
                <label htmlFor="withdraw-reason-select">Select Reason for Withdrawal:</label>
                <select
                  id="withdraw-reason-select"
                  value={withdrawReason}
                  onChange={(e) => setWithdrawReason(e.target.value)}
                >
                  <option value="Settled Amicably / Out of Court">Settled Amicably / Out of Court</option>
                  <option value="Satisfactory Remedy Obtained">Satisfactory Remedy Obtained</option>
                  <option value="Filed in Error">Filed in Error</option>
                  <option value="No Longer Wish to Pursue">No Longer Wish to Pursue</option>
                </select>
              </div>
            </div>

            <div className="evidence-modal-footer flex-space">
              <button type="button" className="btn-secondary" onClick={() => setWithdrawModalCase(null)}>
                Cancel
              </button>
              <button type="button" className="btn-danger" onClick={handleConfirmWithdraw}>
                <Trash2 size={16} />
                <span>Confirm Withdrawal</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOAST NOTIFICATION BANNER */}
      {toastMessage && (
        <div className="toast-notification-banner animated-fade">
          <CheckCircle2 size={18} className="toast-icon" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* MAKE A COMPLAINT MODAL */}
      <MakeComplaintModal
        open={isMakeComplaintModalOpen}
        onClose={() => setIsMakeComplaintModalOpen(false)}
        title="Make a Complaint"
        subtitle="Fill in the details below to submit a complaint."
      >
        <ComplaintWizardForm
          onComplete={(newCase) => {
            setIsMakeComplaintModalOpen(false);
            if (newCase && newCase.id) {
              setCasesList(prev => [newCase, ...prev]);
              setToastMessage(`Complaint ${newCase.id} submitted successfully!`);
              setTimeout(() => setToastMessage(''), 4500);
            }
          }}
        />
      </MakeComplaintModal>

      {/* ADD MORE DETAILS MODAL */}
      {isEditModalOpen && editingCase && (
        <div className="evidence-modal-overlay" onClick={() => setIsEditModalOpen(false)}>
          <div className="evidence-modal-content add-details-modal-size" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="evidence-modal-header">
              <div className="evidence-modal-title-group">
                <div className="modal-header-icon-circle">
                  <Edit3 size={18} />
                </div>
                <div>
                  <div className="modal-title-flex">
                    <span className="modal-main-title">Update Case Details</span>
                    <span className="modal-case-badge">{editingCase.id}</span>
                  </div>
                  <p className="modal-sub-desc">Modify complaint information and record timestamped updates</p>
                </div>
              </div>
              <button
                type="button"
                className="close-modal-btn"
                onClick={() => setIsEditModalOpen(false)}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="evidence-modal-body add-details-modal-body">
              <div className="edit-info-alert-banner">
                <Clock size={16} className="alert-clock-icon" />
                <span>All modifications are recorded with an official timestamp: <strong>{new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} • {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</strong></span>
              </div>

              {/* ── SECTION 1: GENERAL INCIDENT DETAILS ── */}
              <div className="edit-modal-card-box">
                <div className="edit-card-title-row">
                  <div className="edit-card-icon-pill">
                    <FileText size={15} />
                  </div>
                  <h4 className="edit-card-title">Incident & Petition Details</h4>
                </div>

                <div className="form-group margin-top-12">
                  <label className="form-label">Petition Title / Subject</label>
                  <input
                    type="text"
                    className="form-input"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    placeholder="Subject title of the petition..."
                  />
                </div>

                <div className="form-group margin-top-12">
                  <label className="form-label">Rights Category</label>
                  <select
                    className="form-input"
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value)}
                  >
                    <option value="Civil & Political Rights">Civil & Political Rights</option>
                    <option value="Property & Housing Rights">Property & Housing Rights</option>
                    <option value="Women & Children Rights">Women & Children Rights</option>
                    <option value="Economic, Social & Cultural Rights">Economic, Social & Cultural Rights</option>
                  </select>
                </div>

                <div className="form-group margin-top-12">
                  <label className="form-label">Detailed Case Description</label>
                  <textarea
                    className="form-input text-area-large"
                    rows={3}
                    placeholder="Chronological narrative of events..."
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                  ></textarea>
                </div>
              </div>

              {/* ── SECTION 2: CONFIDENTIALITY / ANONYMITY REQUEST ── */}
              <div className="edit-modal-card-box">
                <div className="edit-card-title-row">
                  <div className="edit-card-icon-pill amber">
                    <EyeOff size={15} />
                  </div>
                  <h4 className="edit-card-title">Confidentiality & Anonymity</h4>
                </div>

                <div className="modal-conf-options margin-top-12">
                  {[
                    { value: 'none',    label: 'Standard',           desc: 'Identity shared with assigned investigator & departments.', color: 'blue' },
                    { value: 'partial', label: 'Partial Confidentiality', desc: 'Name disclosed to assigned officer only; case reference used in public communications.', color: 'amber' },
                    { value: 'full',    label: 'Full Anonymity',     desc: 'Identity strictly protected from all parties including the respondent.', color: 'red' }
                  ].map(opt => (
                    <label
                      key={opt.value}
                      className={`modal-conf-card ${confidentialityRequest === opt.value ? 'selected' : ''} conf-${opt.color}`}
                    >
                      <input
                        type="radio"
                        name="modalConfidentiality"
                        value={opt.value}
                        checked={confidentialityRequest === opt.value}
                        onChange={() => setConfidentialityRequest(opt.value)}
                        className="sr-only"
                      />
                      <div className="modal-conf-card-dot" />
                      <div className="modal-conf-card-text">
                        <span className="modal-conf-card-title">{opt.label}</span>
                        <span className="modal-conf-card-desc">{opt.desc}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {confidentialityRequest !== 'none' && (
                  <div className="modal-conf-notice margin-top-12">
                    <Shield size={14} />
                    <span>
                      {confidentialityRequest === 'partial'
                        ? 'Partial Confidentiality — your name will only be disclosed to the assigned NHRC investigator.'
                        : 'Full Anonymity — your identity will be strictly protected throughout all stages of investigation.'}
                    </span>
                  </div>
                )}
              </div>

              {/* ── SECTION 3: VICTIM & COMPLAINANT CONTACT ── */}
              <div className="edit-modal-card-box">
                <div className="edit-card-title-row">
                  <div className="edit-card-icon-pill green">
                    <User size={15} />
                  </div>
                  <h4 className="edit-card-title">Victim & Complainant Contact</h4>
                </div>

                <div className="form-grid-2col margin-top-12">
                  <div className="form-group">
                    <label className="form-label">Victim / Representative Name</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editVictimName}
                      onChange={(e) => setEditVictimName(e.target.value)}
                      placeholder="Full name..."
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Victim Email Address</label>
                    <input
                      type="email"
                      className="form-input"
                      value={editVictimEmail}
                      onChange={(e) => setEditVictimEmail(e.target.value)}
                      placeholder="Email address..."
                    />
                  </div>
                </div>

                <div className="form-grid-2col margin-top-12">
                  <div className="form-group">
                    <label className="form-label">Victim Contact Phone</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editVictimPhone}
                      onChange={(e) => setEditVictimPhone(e.target.value)}
                      placeholder="Phone number..."
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Victim Location / Address</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editVictimAddress}
                      onChange={(e) => setEditVictimAddress(e.target.value)}
                      placeholder="Residential / property address..."
                    />
                  </div>
                </div>
              </div>

              {/* ── SECTION 4: ALLEGED VIOLATOR / RESPONDENT ── */}
              <div className="edit-modal-card-box">
                <div className="edit-card-title-row">
                  <div className="edit-card-icon-pill red">
                    <ShieldAlert size={15} />
                  </div>
                  <h4 className="edit-card-title">Alleged Violator / Respondent Info</h4>
                </div>

                <div className="form-grid-2col margin-top-12">
                  <div className="form-group">
                    <label className="form-label">Respondent Agency / Individual</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editViolatorName}
                      onChange={(e) => setEditViolatorName(e.target.value)}
                      placeholder="Respondent agency or name..."
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Respondent Office / Division</label>
                    <input
                      type="text"
                      className="form-input"
                      value={editViolatorOffice}
                      onChange={(e) => setEditViolatorOffice(e.target.value)}
                      placeholder="Department, station or office location..."
                    />
                  </div>
                </div>
              </div>

              {/* ── SECTION 5: ADDITIONAL STATEMENT / FURTHER NOTES ── */}
              <div className="edit-modal-card-box">
                <div className="edit-card-title-row">
                  <div className="edit-card-icon-pill blue">
                    <Clock size={15} />
                  </div>
                  <h4 className="edit-card-title">Additional Statement or Updates</h4>
                </div>

                <div className="form-group margin-top-12">
                  <textarea
                    className="form-input text-area-large"
                    rows={3}
                    placeholder="Provide further facts, timeline updates, witness names, or clarifications for the lead investigator..."
                    value={additionalNoteInput}
                    onChange={(e) => setAdditionalNoteInput(e.target.value)}
                  ></textarea>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="evidence-modal-footer flex-space">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setIsEditModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn-primary edit-save-btn"
                onClick={handleSaveEditComplaint}
              >
                <CheckCircle2 size={16} />
                <span>Save Case Updates & Timestamp</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ── MOBILE BOTTOM NAV BAR ── */}
      <MobileBottomNav />
    </div>
  );
}
