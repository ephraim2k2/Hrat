import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  Search,
  Headphones,
  Heart,
  BookOpen,
  LogOut,
  Moon,
  Sun,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  ShieldAlert,
  MessageSquare
} from 'lucide-react';
import '../styles/style.css';
import MobileBottomNav from '../components/MobileBottomNav';

export default function ContactPage() {
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('hrat-theme') === 'dark';
  });
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: 'Banks',
    email: 'banks@example.com',
    category: 'General Inquiry',
    priority: 'Normal',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Accordion state
  const [openFaq, setOpenFaq] = useState(null);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setFormData(prev => ({ ...prev, subject: '', message: '' }));
      setTimeout(() => setShowSuccess(false), 6000);
    }, 1500);
  };

  const faqs = [
    {
      q: "How quickly will I receive a response to my inquiry?",
      a: "Urgent emergency reports are routed immediately to our 24/7 rapid response team. General inquiries and support tickets are typically answered within 24 business hours."
    },
    {
      q: "Are my communications with NHRC confidential?",
      a: "Yes. All inquiries and messages submitted through this portal are protected by standard end-to-end legal confidentiality guidelines."
    },
    {
      q: "Can I visit an NHRC office in person?",
      a: "Absoluty. You can visit our Headquarters in Abuja or any of our 36 state branch offices across Nigeria during regular working hours (8:00 AM – 4:00 PM)."
    },
    {
      q: "What should I do if I am in immediate danger?",
      a: "If you or someone else is in immediate danger, please use our 24/7 Toll-Free Emergency Hotline at 0800-48626-74448 or click 'Urgent Emergency' when sending your request."
    }
  ];

  return (
    <div className={`dashboard-container ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      {/* ─── SIDEBAR NAVIGATION (Desktop) ─── */}
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <Link to="/dashboard" className="logo-container" title="HRAT Portal Home">
            <img
              src={isSidebarCollapsed ? "/hrat_collapsed_logo.png" : "/hrat_nhrc_logo.png"}
              alt="HRAT Logo"
              className={`logo-icon ${isSidebarCollapsed ? 'collapsed-logo' : ''}`}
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
          <Link to="/dashboard" className="nav-item" title="Home">
            <div className="nav-item-content">
              <Home size={19} />
              <span>Home</span>
            </div>
          </Link>

          <Link to="/track" className="nav-item" title="Track Complaints">
            <div className="nav-item-content">
              <Search size={19} />
              <span>Track Complaints</span>
            </div>
          </Link>

          <Link to="/profile" className="nav-item" title="My Profile">
            <div className="nav-item-content">
              <User size={19} />
              <span>My Profile</span>
            </div>
          </Link>

          <div className="sidebar-divider"></div>

          <Link to="/contact" className="nav-item active" title="Contact Support">
            <div className="nav-item-content">
              <Headphones size={19} />
              <span>Contact Support</span>
            </div>
            <span className="dot"></span>
          </Link>

          <Link to="/donation" className="nav-item" title="Make a Donation">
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
          >
            <div className="nav-item-content">
              <BookOpen size={19} />
              <span>Learn about your rights</span>
            </div>
          </a>
        </nav>

        <div className="sidebar-footer">
          <div className={`profile-menu ${showProfileMenu ? 'show' : ''}`}>
            <Link to="/profile" className="profile-menu-item">
              <User size={16} />
              My Profile & Settings
            </Link>
            <div className="profile-menu-item" onClick={toggleTheme}>
              {isDark ? <Sun size={16} /> : <Moon size={16} />}
              {isDark ? 'Light Mode' : 'Dark Mode'}
            </div>
            <div className="sidebar-divider" style={{ margin: '4px 0' }}></div>
            <Link to="/login" className="profile-menu-item" style={{ color: '#EF4444' }}>
              <LogOut size={16} />
              Sign Out
            </Link>
          </div>

          <div className="profile-card" onClick={() => setShowProfileMenu(!showProfileMenu)} title="User Profile">
            <div className="avatar-container">
              <img src="/alicia.png" alt="Banks" className="profile-avatar" />
              <span className="status-indicator"></span>
            </div>
            <div className="profile-info">
              <span className="profile-name">Banks</span>
              <span className="profile-email">banks@example.com</span>
            </div>
            <MoreVertical size={16} className="profile-more-icon" />
          </div>
        </div>
      </aside>

      {/* ─── MAIN CONTENT ─── */}
      <main className={`main-content ${isSidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
        <div style={{ position: 'relative', width: '100%', minHeight: '100%', background: 'var(--bg-color)' }}>
          
          {/* Subtle background glow */}
          <div style={{ position: 'absolute', top: '-5%', right: '-5%', width: '45vw', height: '45vw', background: 'radial-gradient(circle, rgba(16,185,129,0.12) 0%, rgba(0,0,0,0) 70%)', filter: 'blur(70px)', borderRadius: '50%', zIndex: 0, pointerEvents: 'none' }}></div>

          <div className="content-wrapper" style={{ position: 'relative', zIndex: 1, maxWidth: 1200, margin: '0 auto', width: '100%', paddingBottom: 120, display: 'flex', flexDirection: 'column', gap: 36 }}>
            
            {/* Page Header */}
            <header>
              <h1 style={{ fontSize: 32, fontWeight: 800, color: 'var(--text-primary)', letterSpacing: '-0.02em', marginBottom: 8 }}>Contact Support</h1>
              <p style={{ fontSize: 16, color: 'var(--text-secondary)' }}>Get in touch with the National Human Rights Commission assistance team.</p>
            </header>

            {/* Support Channels Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 20 }}>
              
              {/* Channel 1 */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(16,185,129,0.1)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Toll-Free Hotline</h3>
                  <p style={{ fontSize: 14, color: '#10B981', fontWeight: 700, marginBottom: 4 }}>0800-HUMAN-RIGHTS</p>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Available 24 Hours / 7 Days</span>
                </div>
              </div>

              {/* Channel 2 */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(59,130,246,0.1)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>Email Support</h3>
                  <p style={{ fontSize: 14, color: '#3B82F6', fontWeight: 600, marginBottom: 4 }}>support@nhrc.gov.ng</p>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Response within 24 hours</span>
                </div>
              </div>

              {/* Channel 3 */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 20, padding: 24, display: 'flex', flexDirection: 'column', gap: 12, boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(245,158,11,0.1)', color: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>National HQ</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: 4 }}>19 Aguiyi Ironsi St, Maitama, Abuja</p>
                  <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Mon – Fri: 8am – 4pm</span>
                </div>
              </div>

            </div>

            {/* Main Form & FAQ Section (2 Columns on Desktop) */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 32, alignItems: 'flex-start' }}>
              
              {/* Form Card */}
              <div style={{ background: 'var(--card-bg)', border: '1px solid var(--card-border)', borderRadius: 24, padding: 32, boxShadow: '0 10px 30px rgba(0,0,0,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(16,185,129,0.1)', color: '#10B981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MessageSquare size={20} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>Send us a Message</h2>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Fill out the form below to reach our team.</p>
                  </div>
                </div>

                {showSuccess && (
                  <div style={{ background: '#ECFDF5', border: '1px solid #10B981', color: '#065F46', padding: '16px 20px', borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                    <CheckCircle2 size={22} color="#10B981" />
                    <div>
                      <strong style={{ display: 'block', fontSize: 14 }}>Message Received!</strong>
                      <span style={{ fontSize: 13 }}>Your support ticket has been submitted. Reference: #NHRC-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Your Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14 }}
                      />
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14 }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Inquiry Category</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14 }}
                      >
                        <option value="General Inquiry">General Inquiry</option>
                        <option value="Legal Aid Request">Legal Aid Request</option>
                        <option value="Urgent Assistance">Urgent Assistance</option>
                        <option value="Portal Feedback">Portal Feedback</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Priority Level</label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                        style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14 }}
                      >
                        <option value="Normal">Normal Priority</option>
                        <option value="High">High Priority</option>
                        <option value="Urgent Emergency">Urgent Emergency</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Subject</label>
                    <input
                      type="text"
                      placeholder="Brief title of your inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      required
                      style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14 }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: 'var(--text-primary)', marginBottom: 8 }}>Message</label>
                    <textarea
                      rows={5}
                      placeholder="How can our support team assist you?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      style={{ width: '100%', borderRadius: 12, padding: '12px 14px', border: '1px solid var(--border-color)', background: 'var(--bg-color)', color: 'var(--text-primary)', fontSize: 14, resize: 'vertical' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                      color: '#FFF',
                      border: 'none',
                      borderRadius: 14,
                      padding: '16px',
                      fontSize: 15,
                      fontWeight: 700,
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 10,
                      boxShadow: '0 6px 20px rgba(16,185,129,0.25)',
                      transition: 'all 0.2s'
                    }}
                  >
                    {isSubmitting ? 'Sending...' : (
                      <>
                        <Send size={18} />
                        Submit Support Ticket
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* FAQ Accordion Section */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(59,130,246,0.1)', color: '#3B82F6', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <HelpCircle size={20} />
                  </div>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>Frequently Asked Questions</h2>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Quick answers to common questions.</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {faqs.map((faq, idx) => (
                    <div
                      key={idx}
                      style={{
                        background: 'var(--card-bg)',
                        border: '1px solid var(--card-border)',
                        borderRadius: 16,
                        padding: 18,
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{faq.q}</span>
                        <ChevronDown size={18} style={{ color: 'var(--text-muted)', transform: openFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
                      </div>
                      {openFaq === idx && (
                        <p style={{ marginTop: 12, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {faq.a}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                {/* Emergency Box */}
                <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 20, padding: 24, display: 'flex', alignItems: 'flex-start', gap: 16, marginTop: 8 }}>
                  <ShieldAlert size={24} color="#EF4444" style={{ flexShrink: 0, marginTop: 2 }} />
                  <div>
                    <h4 style={{ fontSize: 15, fontWeight: 700, color: '#EF4444', marginBottom: 4 }}>Need Urgent Legal Protection?</h4>
                    <p style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: 12 }}>
                      If you are currently facing active harassment or rights violations, file an immediate complaint report.
                    </p>
                    <Link
                      to="/complaint"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: '#EF4444', textDecoration: 'none' }}
                    >
                      File an Urgent Report &rarr;
                    </Link>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </main>

      {/* ─── MOBILE BOTTOM NAV ─── */}
      <MobileBottomNav />
    </div>
  );
}
