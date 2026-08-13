import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, 
  Check, 
  ChevronLeft, 
  Upload, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  User, 
  ShieldAlert, 
  Eye 
} from 'lucide-react';
import './complaintModal.css';

const CATEGORIES = [
  { id: 'discrimination', label: 'Discrimination & Harassment', desc: 'Unequal treatment based on identity, gender, or background' },
  { id: 'police_brutality', label: 'Law Enforcement Conduct', desc: 'Excessive force, unlawful arrest, extortion or harassment' },
  { id: 'labor_rights', label: 'Labor & Workplace Rights', desc: 'Unlawful termination, wage withholding, or unsafe conditions' },
  { id: 'gender_violence', label: 'Gender-Based Violence', desc: 'Domestic abuse, sexual assault, or stalking' },
  { id: 'property_rights', label: 'Property & Land Rights', desc: 'Illegal eviction, land grabbing, or property damage' },
  { id: 'other', label: 'Other Rights Violations', desc: 'Any other infringement on fundamental human rights' },
];

const STEPS = [
  { num: 1, label: 'Category', icon: ShieldAlert },
  { num: 2, label: 'Incident', icon: FileText },
  { num: 3, label: 'Victim', icon: User },
  { num: 4, label: 'Violator', icon: AlertCircle },
  { num: 5, label: 'Review', icon: Eye },
];

export default function ComplaintModal({ open, onClose, onSubmitComplaint }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    category: '',
    subject: '',
    incidentDate: '',
    location: '',
    description: '',
    evidenceFiles: [],
    // Victim Details
    victimName: '',
    victimPhone: '',
    victimEmail: '',
    victimGender: 'female',
    victimAddress: '',
    // Violator Details
    violatorName: '',
    violatorPhone: '',
    violatorOrganization: '',
    violatorAddress: '',
  });

  const [errors, setErrors] = useState({});

  if (!open) return null;

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: null }));
    }
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    setFormData((prev) => ({
      ...prev,
      evidenceFiles: [...prev.evidenceFiles, ...files.map((f) => f.name)],
    }));
  };

  const removeFile = (idx) => {
    setFormData((prev) => ({
      ...prev,
      evidenceFiles: prev.evidenceFiles.filter((_, i) => i !== idx),
    }));
  };

  // Step Validation
  const validateStep = () => {
    const newErrors = {};
    if (currentStep === 1 && !formData.category) {
      newErrors.category = 'Please select a complaint category';
    }
    if (currentStep === 2) {
      if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
      if (!formData.location.trim()) newErrors.location = 'Location is required';
      if (!formData.description.trim()) newErrors.description = 'Please describe what happened';
    }
    if (currentStep === 3) {
      if (!formData.victimName.trim()) newErrors.victimName = 'Victim name is required';
      if (!formData.victimPhone.trim()) newErrors.victimPhone = 'Phone number is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep((prev) => Math.min(prev + 1, 5));
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateStep()) return;

    setSubmitting(true);
    setTimeout(() => {
      if (onSubmitComplaint) {
        onSubmitComplaint(formData);
      }
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setCurrentStep(1);
    onClose();
  };

  return createPortal(
    <div className="cm-overlay" onMouseDown={(e) => e.target === e.currentTarget && handleResetAndClose()}>
      <div className="cm-container" role="dialog" aria-modal="true">
        
        {/* Header */}
        <div className="cm-header">
          <div>
            <h3 className="cm-title">Make a Complaint</h3>
            <p className="cm-subtitle">Step {currentStep} of 5 — {STEPS[currentStep - 1]?.label}</p>
          </div>
          <button type="button" className="cm-close-btn" onClick={handleResetAndClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {/* Stepper Bar */}
        {!submitted && (
          <div className="cm-stepper">
            {STEPS.map((step, idx) => {
              const isCompleted = step.num < currentStep;
              const isCurrent = step.num === currentStep;
              return (
                <React.Fragment key={step.num}>
                  {idx > 0 && <div className={`cm-stepper-line ${step.num <= currentStep ? 'active' : ''}`} />}
                  <button
                    type="button"
                    className={`cm-step-node ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`}
                    onClick={() => isCompleted && setCurrentStep(step.num)}
                    disabled={!isCompleted}
                  >
                    <span className="cm-step-circle">
                      {isCompleted ? <Check size={14} /> : step.num}
                    </span>
                    <span className="cm-step-label">{step.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* Modal Body */}
        <div className="cm-body">
          {submitted ? (
            <div className="cm-success-view">
              <div className="cm-success-icon">
                <CheckCircle2 size={48} />
              </div>
              <h3>Complaint Submitted Successfully</h3>
              <p>Your complaint has been safely recorded. Reference ID: <strong>CMP-{Math.floor(100000 + Math.random() * 900000)}</strong></p>
              <button type="button" className="cm-btn cm-btn-primary" onClick={handleResetAndClose}>
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              
              {/* STEP 1: CATEGORY */}
              {currentStep === 1 && (
                <div className="cm-step-pane">
                  <h4 className="cm-pane-title">What type of violation occurred?</h4>
                  <p className="cm-pane-desc">Select the category that best describes your situation.</p>
                  
                  {errors.category && <div className="cm-error-banner">{errors.category}</div>}

                  <div className="cm-category-grid">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        className={`cm-category-card ${formData.category === cat.id ? 'selected' : ''}`}
                        onClick={() => handleChange('category', cat.id)}
                      >
                        <span className="cm-category-card-title">{cat.label}</span>
                        <span className="cm-category-card-desc">{cat.desc}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 2: INCIDENT DETAILS */}
              {currentStep === 2 && (
                <div className="cm-step-pane">
                  <h4 className="cm-pane-title">Tell us what happened</h4>
                  <p className="cm-pane-desc">Provide specifics about the incident and location.</p>

                  <div className="cm-form-group">
                    <label className="cm-label">Complaint Subject / Title <span className="req">*</span></label>
                    <input
                      type="text"
                      className={`cm-input ${errors.subject ? 'error' : ''}`}
                      placeholder="Brief summary (e.g. Unlawful detention at checkpoint)"
                      value={formData.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    />
                    {errors.subject && <span className="cm-field-err">{errors.subject}</span>}
                  </div>

                  <div className="cm-row-2">
                    <div className="cm-form-group">
                      <label className="cm-label">Date of Incident</label>
                      <input
                        type="date"
                        className="cm-input"
                        value={formData.incidentDate}
                        onChange={(e) => handleChange('incidentDate', e.target.value)}
                      />
                    </div>
                    <div className="cm-form-group">
                      <label className="cm-label">Location / State <span className="req">*</span></label>
                      <input
                        type="text"
                        className={`cm-input ${errors.location ? 'error' : ''}`}
                        placeholder="City, State or landmark"
                        value={formData.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                      />
                      {errors.location && <span className="cm-field-err">{errors.location}</span>}
                    </div>
                  </div>

                  <div className="cm-form-group">
                    <label className="cm-label">Detailed Description <span className="req">*</span></label>
                    <textarea
                      rows={4}
                      className={`cm-textarea ${errors.description ? 'error' : ''}`}
                      placeholder="Explain the events in chronological order..."
                      value={formData.description}
                      onChange={(e) => handleChange('description', e.target.value)}
                    />
                    {errors.description && <span className="cm-field-err">{errors.description}</span>}
                  </div>

                  <div className="cm-form-group">
                    <label className="cm-label">Supporting Evidence / Documents (Optional)</label>
                    <label className="cm-upload-box">
                      <Upload size={18} />
                      <span>Attach photos, audio, or PDFs</span>
                      <input type="file" multiple onChange={handleFileUpload} style={{ display: 'none' }} />
                    </label>
                    {formData.evidenceFiles.length > 0 && (
                      <div className="cm-file-chips">
                        {formData.evidenceFiles.map((file, idx) => (
                          <div key={idx} className="cm-file-chip">
                            <span>{file}</span>
                            <button type="button" onClick={() => removeFile(idx)}><X size={12} /></button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 3: VICTIM DETAILS */}
              {currentStep === 3 && (
                <div className="cm-step-pane">
                  <h4 className="cm-pane-title">Who was affected?</h4>
                  <p className="cm-pane-desc">Enter the primary victim's contact information.</p>

                  <div className="cm-form-group">
                    <label className="cm-label">Full Name <span className="req">*</span></label>
                    <input
                      type="text"
                      className={`cm-input ${errors.victimName ? 'error' : ''}`}
                      placeholder="Full legal name"
                      value={formData.victimName}
                      onChange={(e) => handleChange('victimName', e.target.value)}
                    />
                    {errors.victimName && <span className="cm-field-err">{errors.victimName}</span>}
                  </div>

                  <div className="cm-row-2">
                    <div className="cm-form-group">
                      <label className="cm-label">Phone Number <span className="req">*</span></label>
                      <input
                        type="tel"
                        className={`cm-input ${errors.victimPhone ? 'error' : ''}`}
                        placeholder="+234..."
                        value={formData.victimPhone}
                        onChange={(e) => handleChange('victimPhone', e.target.value)}
                      />
                      {errors.victimPhone && <span className="cm-field-err">{errors.victimPhone}</span>}
                    </div>
                    <div className="cm-form-group">
                      <label className="cm-label">Email Address</label>
                      <input
                        type="email"
                        className="cm-input"
                        placeholder="user@example.com"
                        value={formData.victimEmail}
                        onChange={(e) => handleChange('victimEmail', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="cm-row-2">
                    <div className="cm-form-group">
                      <label className="cm-label">Gender</label>
                      <select
                        className="cm-select"
                        value={formData.victimGender}
                        onChange={(e) => handleChange('victimGender', e.target.value)}
                      >
                        <option value="female">Female</option>
                        <option value="male">Male</option>
                        <option value="other">Other / Prefer not to say</option>
                      </select>
                    </div>
                    <div className="cm-form-group">
                      <label className="cm-label">Residential Address</label>
                      <input
                        type="text"
                        className="cm-input"
                        placeholder="Street address or city"
                        value={formData.victimAddress}
                        onChange={(e) => handleChange('victimAddress', e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: VIOLATOR DETAILS */}
              {currentStep === 4 && (
                <div className="cm-step-pane">
                  <h4 className="cm-pane-title">Who is responsible? (Alleged Violator)</h4>
                  <p className="cm-pane-desc">Provide any details known about the person or entity responsible.</p>

                  <div className="cm-form-group">
                    <label className="cm-label">Name of Individual / Officer / Entity</label>
                    <input
                      type="text"
                      className="cm-input"
                      placeholder="Officer badge/name or company name"
                      value={formData.violatorName}
                      onChange={(e) => handleChange('violatorName', e.target.value)}
                    />
                  </div>

                  <div className="cm-row-2">
                    <div className="cm-form-group">
                      <label className="cm-label">Agency / Organization</label>
                      <input
                        type="text"
                        className="cm-input"
                        placeholder="e.g. Police Division, Landlord, Employer"
                        value={formData.violatorOrganization}
                        onChange={(e) => handleChange('violatorOrganization', e.target.value)}
                      />
                    </div>
                    <div className="cm-form-group">
                      <label className="cm-label">Contact / Phone (If known)</label>
                      <input
                        type="text"
                        className="cm-input"
                        placeholder="Phone or contact number"
                        value={formData.violatorPhone}
                        onChange={(e) => handleChange('violatorPhone', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="cm-form-group">
                    <label className="cm-label">Address or Department Location</label>
                    <input
                      type="text"
                      className="cm-input"
                      placeholder="Station address or office location"
                      value={formData.violatorAddress}
                      onChange={(e) => handleChange('violatorAddress', e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* STEP 5: REVIEW & SUBMIT */}
              {currentStep === 5 && (
                <div className="cm-step-pane">
                  <h4 className="cm-pane-title">Review your complaint</h4>
                  <p className="cm-pane-desc">Verify your information before final submission.</p>

                  <div className="cm-review-box">
                    <div className="cm-review-item">
                      <span className="cm-review-key">Category</span>
                      <span className="cm-review-val">{CATEGORIES.find((c) => c.id === formData.category)?.label || 'Not selected'}</span>
                    </div>
                    <div className="cm-review-item">
                      <span className="cm-review-key">Subject</span>
                      <span className="cm-review-val">{formData.subject}</span>
                    </div>
                    <div className="cm-review-item">
                      <span className="cm-review-key">Location</span>
                      <span className="cm-review-val">{formData.location}</span>
                    </div>
                    <div className="cm-review-item">
                      <span className="cm-review-key">Victim</span>
                      <span className="cm-review-val">{formData.victimName} ({formData.victimPhone})</span>
                    </div>
                    {formData.violatorName && (
                      <div className="cm-review-item">
                        <span className="cm-review-key">Alleged Violator</span>
                        <span className="cm-review-val">{formData.violatorName} {formData.violatorOrganization ? `(${formData.violatorOrganization})` : ''}</span>
                      </div>
                    )}
                    <div className="cm-review-item full">
                      <span className="cm-review-key">Description</span>
                      <p className="cm-review-val desc">{formData.description}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="cm-footer-actions">
                {currentStep > 1 && (
                  <button type="button" className="cm-btn cm-btn-secondary" onClick={handleBack}>
                    <ChevronLeft size={16} /> Back
                  </button>
                )}

                <div style={{ marginLeft: 'auto' }}>
                  {currentStep < 5 ? (
                    <button type="button" className="cm-btn cm-btn-primary" onClick={handleNext}>
                      Continue
                    </button>
                  ) : (
                    <button type="submit" className="cm-btn cm-btn-submit" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Complaint'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
