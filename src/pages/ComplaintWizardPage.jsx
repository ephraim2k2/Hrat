import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, X } from 'lucide-react';
import ComplaintWizardForm from '../components/forms/ComplaintWizardForm';
import MobileBottomNav from '../components/MobileBottomNav';
import '../styles/signup.css';

export default function ComplaintWizardPage() {
  const navigate = useNavigate();

  return (
    <div className="su-page-wrapper">
      {/* Slim Brand / Exit Navbar — the step progress lives in ComplaintWizardForm itself */}
      <header className="su-top-navbar">
        <div className="su-navbar-container">
          <Link to="/" className="su-brand-logo">
            <Shield className="su-brand-icon" size={19} />
            <span>NHRC Portal</span>
          </Link>

          <Link to="/" className="su-exit-link" title="Exit Wizard">
            <X size={15} />
            <span>Exit</span>
          </Link>
        </div>
      </header>

      <ComplaintWizardForm onComplete={() => navigate('/')} />
      <MobileBottomNav />
    </div>
  );
}
