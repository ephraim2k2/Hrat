import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Keyboard, Mic } from 'lucide-react';
import ComplaintWizardForm from '../forms/ComplaintWizardForm';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { useTranslation } from '../../context/I18nContext';
import '../../styles/modals.css';
import '../../styles/makeComplaintModal.css';

export default function MakeComplaintModal({ open, onClose, prefillPhone, onStartVoice }) {
  const { t } = useTranslation();
  const [flowMode, setFlowMode] = useState('choice'); // 'choice' | 'form'

  // Reset to choice view whenever modal opens
  useEffect(() => {
    if (open) {
      setFlowMode('choice');
    }
  }, [open]);

  if (!open) return null;

  const handleSelectSpeak = () => {
    onClose();
    if (onStartVoice) {
      onStartVoice();
    }
  };

  return createPortal(
    <div className="modal-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`wizard-modal-container ${flowMode === 'choice' ? 'choice-modal-container' : ''}`}>
        
        {/* Step 0: Choice Modal View (Image 1) */}
        {flowMode === 'choice' ? (
          <div className="make-complaint-choice-wrapper">
            <div className="wizard-modal-header choice-header">
              <div className="wizard-modal-header-text">
                <h3 className="choice-modal-title">Make a Complaint</h3>
              </div>
              <button type="button" className="wizard-modal-close" onClick={() => onClose()} aria-label="Close">
                <X size={20} />
              </button>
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
                  onClick={handleSelectSpeak}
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
          /* Steps 1-5 Form Modal View (Images 2-5) */
          <>
            <div className="wizard-modal-header">
              <div className="wizard-modal-header-text">
                <h3>File a New Complaint</h3>
                <p>Complete every step to submit a complaint on behalf of a victim.</p>
              </div>
              <div className="modal-header-actions">
                <LanguageSwitcher />
                <button type="button" className="wizard-modal-close" onClick={() => onClose()} aria-label="Close">
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="wizard-modal-body">
              <ComplaintWizardForm onComplete={onClose} initialVictimPhone={prefillPhone} skipPhoneGate />
            </div>
          </>
        )}

      </div>
    </div>,
    document.body
  );
}
