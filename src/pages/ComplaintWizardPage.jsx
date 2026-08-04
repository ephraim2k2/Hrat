import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Shield, X, Keyboard, Mic } from 'lucide-react';
import ComplaintWizardForm from '../components/forms/ComplaintWizardForm';
import MobileBottomNav from '../components/MobileBottomNav';
import '../styles/signup.css';
import '../styles/modals.css';
import '../styles/makeComplaintModal.css';

export default function ComplaintWizardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isFromLogin = searchParams.get('from') === 'login';

  const [flowMode, setFlowMode] = useState('choice'); // 'choice' | 'form'

  const targetPath = isFromLogin ? '/login' : '/dashboard';

  return (
    <div className="su-page-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: isFromLogin ? '16px 12px 40px' : '16px 12px 80px', background: '#F8FAFC' }}>
      {/* Top Header Navbar */}
      <header className="su-top-navbar" style={{ width: '100%', maxWidth: 700, margin: '0 auto 16px', borderRadius: 16 }}>
        <div className="su-navbar-container">
          <Link to={targetPath} className="su-brand-logo">
            <Shield className="su-brand-icon" size={19} />
            <span>NHRC Portal</span>
          </Link>

          <Link to={targetPath} className="su-exit-link" title="Exit Wizard">
            <X size={15} />
            <span>Exit</span>
          </Link>
        </div>
      </header>

      {/* Main Modal-style Container matching Logged-In MakeComplaintModal */}
      <div className={`wizard-modal-container ${flowMode === 'choice' ? 'choice-modal-container' : ''}`} style={{ width: '100%', maxWidth: 700, margin: '0 auto', boxShadow: 'none' }}>
        {flowMode === 'choice' ? (
          <div className="make-complaint-choice-wrapper">
            <div className="wizard-modal-header choice-header">
              <div className="wizard-modal-header-text">
                <h3 className="choice-modal-title">Make a Complaint</h3>
              </div>
            </div>

            <div className="choice-modal-body">
              <p className="choice-subtitle">Choose how you'd like to file this complaint.</p>

              <div className="choice-cards-grid">
                {/* Option 1: Type it */}
                <div
                  className="choice-card"
                  onClick={() => setFlowMode('form')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="choice-card-icon-box">
                    <Keyboard size={24} />
                  </div>
                  <h4 className="choice-card-title">Type it</h4>
                  <p className="choice-card-desc">Fill out the complaint form step by step.</p>
                </div>

                {/* Option 2: Speak it */}
                <div
                  className="choice-card"
                  onClick={() => setFlowMode('form')}
                  role="button"
                  tabIndex={0}
                >
                  <div className="choice-card-icon-box">
                    <Mic size={24} />
                  </div>
                  <h4 className="choice-card-title">Speak it</h4>
                  <p className="choice-card-desc">Describe what happened out loud, we'll transcribe and autofill the form.</p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="wizard-modal-header">
              <div className="wizard-modal-header-text">
                <h3>File a New Complaint</h3>
                <p>Complete every step to submit a complaint on behalf of a victim.</p>
              </div>
            </div>

            <div className="wizard-modal-body">
              <ComplaintWizardForm onComplete={() => navigate(targetPath)} />
            </div>
          </>
        )}
      </div>

      {/* Render Mobile Bottom Nav ONLY if not opened from the Login Page */}
      {!isFromLogin && <MobileBottomNav />}
    </div>
  );
}
