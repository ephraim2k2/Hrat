import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Upload,
  FileText,
  CheckCircle2,
  ShieldAlert,
  Users,
  Info,
  Eye,
  EyeOff,
  User,
  MapPin,
  Check,
  X,
  Plus,
  Shield,
  FileCheck
} from 'lucide-react';
import { useTranslation } from '../../context/I18nContext';
import '../../styles/signup.css';

// The Make a Complaint wizard — shared by the standalone /complaint page
// (ComplaintWizardPage) and MakeComplaintModal. This component owns the step
// content AND its own compact stepper bar (pills + progress line); the host
// only supplies the outer chrome (a page navbar, or the modal header).
//
// `skipPhoneGate` is accepted for forward API compatibility but currently a
// no-op — this build has no phone-verification gate to skip.
export default function ComplaintWizardForm({ onComplete, initialVictimPhone, skipPhoneGate }) {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [scope, setScope] = useState('single');

  // Victim State & Sub-navigation
  const [activeVictimIndex, setActiveVictimIndex] = useState(0);
  const [victimSubStep, setVictimSubStep] = useState('personal'); // 'personal' | 'address'
  const [victims, setVictims] = useState([
    {
      id: 1,
      firstName: '',
      lastName: '',
      email: 'susan@example.com',
      phone: initialVictimPhone || '',
      dob: '',
      gender: 'female',
      street: '',
      city: '',
      lga: '',
      postalCode: '',
      state: '',
      country: 'Nigeria'
    }
  ]);

  // Alleged Violators State & Sub-navigation
  const [activeViolatorIndex, setActiveViolatorIndex] = useState(0);
  const [violatorSubStep, setViolatorSubStep] = useState('personal'); // 'personal' | 'address'
  const [violators, setViolators] = useState([
    {
      id: 1,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      gender: 'female',
      street: '',
      city: '',
      lga: '',
      postalCode: '',
      state: '',
      country: 'Nigeria'
    }
  ]);

  const [category, setCategory] = useState('women_children');
  const [incident, setIncident] = useState({
    subject: '',
    date: '',
    description: '',
    victimAges: '',
    location: '',
    office: '',
    file: null
  });

  const [account, setAccount] = useState({
    firstName: '',
    lastName: '',
    email: 'susan@example.com',
    phone: '',
    gender: 'female',
    password: 'password123',
    confirmPassword: ''
  });

  const [showPassword1, setShowPassword1] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);

  // Confidentiality / Anonymity Preference
  const [confidentialityLevel, setConfidentialityLevel] = useState('none'); // 'none' | 'partial' | 'full'

  // Steps definition for the stepper bar
  const wizardSteps = [
    { number: 1, label: t('wizard.steps.scope'), icon: Shield },
    { number: 2, label: t('wizard.steps.victim'), icon: User },
    { number: 3, label: t('wizard.steps.violator'), icon: Users },
    { number: 4, label: t('wizard.steps.category'), icon: FileText },
    { number: 5, label: t('wizard.steps.incident'), icon: ShieldAlert },
    { number: 6, label: t('wizard.steps.account'), icon: CheckCircle2 }
  ];

  // Victim Handlers
  const addVictim = () => {
    const newId = Date.now();
    const newVictim = {
      id: newId,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      gender: 'female',
      street: '',
      city: '',
      lga: '',
      postalCode: '',
      state: '',
      country: 'Nigeria'
    };
    setVictims(prev => [...prev, newVictim]);
    setActiveVictimIndex(victims.length);
    setVictimSubStep('personal');
  };

  const removeVictim = (id, idx) => {
    if (victims.length > 1) {
      setVictims(prev => prev.filter(v => v.id !== id));
      if (activeVictimIndex >= idx && activeVictimIndex > 0) {
        setActiveVictimIndex(activeVictimIndex - 1);
      }
    }
  };

  const updateVictim = (id, field, value) => {
    setVictims(prev =>
      prev.map(v => (v.id === id ? { ...v, [field]: value } : v))
    );
  };

  // Alleged Violator Handlers
  const addViolator = () => {
    const newId = Date.now();
    const newViolator = {
      id: newId,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      dob: '',
      gender: 'female',
      street: '',
      city: '',
      lga: '',
      postalCode: '',
      state: '',
      country: 'Nigeria'
    };
    setViolators(prev => [...prev, newViolator]);
    setActiveViolatorIndex(violators.length);
    setViolatorSubStep('personal');
  };

  const removeViolator = (id, idx) => {
    if (violators.length > 1) {
      setViolators(prev => prev.filter(v => v.id !== id));
      if (activeViolatorIndex >= idx && activeViolatorIndex > 0) {
        setActiveViolatorIndex(activeViolatorIndex - 1);
      }
    }
  };

  const updateViolator = (id, field, value) => {
    setViolators(prev =>
      prev.map(v => (v.id === id ? { ...v, [field]: value } : v))
    );
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setIncident(prev => ({ ...prev, file: e.target.files[0] }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setIncident(prev => ({ ...prev, file: e.dataTransfer.files[0] }));
    }
  };

  // Helper labels
  const categoryLabels = {
    women_children: t('wizard.category.women'),
    eco_soc: t('wizard.category.ecoSoc'),
    vulnerable: t('wizard.category.vulnerable'),
    civil_political: t('wizard.category.civilPolitical')
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);

    const primaryVictim = victims[0];
    const primaryViolator = violators[0];
    const categoryLabel = categoryLabels[category] || category;
    const newId = `HR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const victimName = `${primaryVictim.firstName} ${primaryVictim.lastName}`.trim();
    const violatorName = `${primaryViolator.firstName} ${primaryViolator.lastName}`.trim();

    const newCase = {
      id: newId,
      title: incident.subject,
      subject: incident.subject,
      description: incident.description,
      category: categoryLabel,
      date: formattedDate,
      dateFiled: formattedDate,
      status: 'Under Investigation',
      agency: violatorName || 'Alleged Respondent',
      currentStageIndex: 0,
      leadOfficer: 'Duty Investigator (Triage Desk)',
      department: `NHRC ${categoryLabel} Directorate`,
      confidentialityRequest: confidentialityLevel,
      victim: {
        name: victimName,
        phone: primaryVictim.phone,
        email: primaryVictim.email,
        address: [primaryVictim.street, primaryVictim.city, primaryVictim.state].filter(Boolean).join(', ')
      },
      violator: {
        name: violatorName,
        office: [primaryViolator.city, primaryViolator.state].filter(Boolean).join(', ')
      },
      timeline: [
        { stageId: 1, title: 'Case Created', date: `${formattedDate} - Logged`, note: 'Complaint registered via portal. Tracking ID generated.', completed: true, current: true },
        { stageId: 2, title: 'Admissibility Check', date: 'Pending', note: 'Legal team reviewing jurisdiction & merit.', completed: false },
        { stageId: 3, title: 'Assigned to dept.', date: 'Pending', note: 'Awaiting department routing.', completed: false },
        { stageId: 4, title: 'Assigned to Supervisor', date: 'Pending', note: 'Awaiting lead supervisor allocation.', completed: false },
        { stageId: 5, title: 'Under Investigation', date: 'Pending', note: 'Awaiting field investigation.', completed: false },
        { stageId: 6, title: 'Executive Secretary', date: 'Pending', note: 'Awaiting report submission.', completed: false },
        { stageId: 7, title: 'Governing Council', date: 'Pending', note: 'Awaiting final determination.', completed: false }
      ]
    };

    try {
      const existingSaved = localStorage.getItem('hrat_user_complaints');
      const parsedExisting = existingSaved ? JSON.parse(existingSaved) : [];
      localStorage.setItem('hrat_user_complaints', JSON.stringify([newCase, ...parsedExisting]));
    } catch (err) {
      console.error('Error saving new complaint:', err);
    }

    setTimeout(() => {
      if (onComplete) onComplete(newCase);
    }, 600);
  };

  const currentVictim = victims[activeVictimIndex] || victims[0];
  const currentViolator = violators[activeViolatorIndex] || violators[0];

  return (
    <>
      {/* Compact Stepper Bar */}
      <div className="wizard-form-stepper-bar">
        <nav className="su-header-stepper">
          {wizardSteps.map(step => {
            const isCompleted = currentStep > step.number;
            const isActive = currentStep === step.number;
            return (
              <button
                key={step.number}
                type="button"
                className={`su-header-step-pill ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                onClick={() => {
                  if (step.number < currentStep) setCurrentStep(step.number);
                }}
                disabled={step.number > currentStep}
                title={`${t('wizard.stepLabel')} ${step.number}: ${step.label}`}
              >
                <div className="su-pill-circle">
                  {isCompleted ? <Check size={11} /> : <span>{step.number}</span>}
                </div>
                <span className="su-pill-label">{step.label}</span>
              </button>
            );
          })}
        </nav>
        <span className="su-step-counter-badge">
          {t('wizard.stepLabel')} {currentStep}/6
        </span>
      </div>
      <div className="wizard-form-progress-track">
        <div
          className="wizard-form-progress-fill"
          style={{ width: `${(currentStep / 6) * 100}%` }}
        />
      </div>

      {/* Main Wizard Area */}
      <main className="su-main">
        <div className={`su-content step-${currentStep}`}>

          {/* STEP 1: COMPLAINT SCOPE */}
          {currentStep === 1 && (
            <div className="su-step active">
              <div className="su-heading">
                <h1>{t('wizard.scope.heading')}</h1>
                <p className="su-subtitle">{t('wizard.scope.subtitle')}</p>
              </div>

              <div className="su-scope-grid">
                <label className={`su-scope-card ${scope === 'single' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="complaintScope"
                    value="single"
                    className="su-radio-input"
                    checked={scope === 'single'}
                    onChange={() => {
                      setScope('single');
                      if (victims.length > 1) setVictims([victims[0]]);
                    }}
                  />
                  <div className="su-scope-icon-wrap">
                    <User size={22} />
                  </div>
                  <div className="su-scope-text">
                    <span className="su-scope-label">{t('wizard.scope.singleLabel')}</span>
                    <span className="su-scope-desc">{t('wizard.scope.singleDesc')}</span>
                  </div>
                  <span className="su-radio-circle"></span>
                </label>

                <label className={`su-scope-card ${scope === 'group' ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="complaintScope"
                    value="group"
                    className="su-radio-input"
                    checked={scope === 'group'}
                    onChange={() => setScope('group')}
                  />
                  <div className="su-scope-icon-wrap">
                    <Users size={22} />
                  </div>
                  <div className="su-scope-text">
                    <span className="su-scope-label">{t('wizard.scope.groupLabel')}</span>
                    <span className="su-scope-desc">{t('wizard.scope.groupDesc')}</span>
                  </div>
                  <span className="su-radio-circle"></span>
                </label>
              </div>

              <div className="su-step-nav single-right">
                <button
                  type="button"
                  className="su-btn-continue"
                  onClick={() => setCurrentStep(2)}
                >
                  {t('wizard.scope.continueBtn')} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: VICTIM'S INFORMATION */}
          {currentStep === 2 && (
            <div className="su-step active">
              <div className="su-heading left-align">
                <h1 className="su-title-dark">{t('wizard.victim.heading')}</h1>
                <p className="su-subtitle">{t('wizard.victim.subtitle')}</p>
              </div>

              {/* Group Victim Tab Strip */}
              {scope === 'group' && (
                <div className="su-tab-strip">
                  {victims.map((v, idx) => (
                    <button
                      key={v.id}
                      type="button"
                      className={`su-tab-item ${activeVictimIndex === idx ? 'active' : ''}`}
                      onClick={() => {
                        setActiveVictimIndex(idx);
                        setVictimSubStep('personal');
                      }}
                    >
                      <User size={13} />
                      <span>{v.firstName ? `${v.firstName} ${v.lastName}` : `${t('wizard.victim.victimFallback')} #${idx + 1}`}</span>
                      {victims.length > 1 && (
                        <span
                          className="su-tab-remove"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeVictim(v.id, idx);
                          }}
                          title={t('wizard.victim.removeVictim')}
                        >
                          <X size={12} />
                        </span>
                      )}
                    </button>
                  ))}
                  <button type="button" className="su-tab-add-btn" onClick={addVictim}>
                    <Plus size={13} /> {t('wizard.victim.addVictim')}
                  </button>
                </div>
              )}

              {/* Sub-step Pill Switcher */}
              <div className="su-substep-pills">
                <button
                  type="button"
                  className={`su-pill-btn ${victimSubStep === 'personal' ? 'active' : ''}`}
                  onClick={() => setVictimSubStep('personal')}
                >
                  <User size={14} />
                  <span>1. {t('wizard.victim.personalTab')}</span>
                </button>
                <button
                  type="button"
                  className={`su-pill-btn ${victimSubStep === 'address' ? 'active' : ''}`}
                  onClick={() => setVictimSubStep('address')}
                >
                  <MapPin size={14} />
                  <span>2. {t('wizard.victim.addressTab')}</span>
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (victimSubStep === 'personal') {
                  setVictimSubStep('address');
                } else {
                  setCurrentStep(3);
                  setViolatorSubStep('personal');
                }
              }}>
                <div className="victim-block">
                  {victimSubStep === 'personal' && (
                    <div className="victim-form-grid animated">
                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.firstName')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Ephraim"
                          value={currentVictim.firstName}
                          onChange={(e) => updateVictim(currentVictim.id, 'firstName', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.lastName')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Ogunlade"
                          value={currentVictim.lastName}
                          onChange={(e) => updateVictim(currentVictim.id, 'lastName', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.gender')} <span className="su-req-red">*</span>
                        </label>
                        <div className="su-select-wrap">
                          <select
                            className="su-input-white su-select"
                            value={currentVictim.gender}
                            onChange={(e) => updateVictim(currentVictim.id, 'gender', e.target.value)}
                            required
                          >
                            <option value="female">{t('wizard.victim.genderFemale')}</option>
                            <option value="male">{t('wizard.victim.genderMale')}</option>
                            <option value="rather_not_say">{t('wizard.victim.genderRatherNotSay')}</option>
                          </select>
                          <ChevronDown className="su-select-chevron" size={15} />
                        </div>
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.dob')}</label>
                        <input
                          type="date"
                          className="su-input-white"
                          value={currentVictim.dob}
                          onChange={(e) => updateVictim(currentVictim.id, 'dob', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.email')}</label>
                        <input
                          type="email"
                          className="su-input-blue"
                          placeholder="damiiz6030@gmail.com"
                          value={currentVictim.email}
                          onChange={(e) => updateVictim(currentVictim.id, 'email', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.phone')}</label>
                        <input
                          type="tel"
                          className="su-input-blue"
                          placeholder="07026450248"
                          value={currentVictim.phone}
                          onChange={(e) => updateVictim(currentVictim.id, 'phone', e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {victimSubStep === 'address' && (
                    <div className="victim-form-grid animated">
                      <div className="su-field-group full-width">
                        <label className="su-label-dark">{t('wizard.victim.street')}</label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="battalion 3 mararaba"
                          value={currentVictim.street}
                          onChange={(e) => updateVictim(currentVictim.id, 'street', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.city')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nasarawa"
                          value={currentVictim.city}
                          onChange={(e) => updateVictim(currentVictim.id, 'city', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">{t('wizard.victim.lga')}</label>
                        <input
                          type="text"
                          className="su-input-white"
                          placeholder="Karu"
                          value={currentVictim.lga}
                          onChange={(e) => updateVictim(currentVictim.id, 'lga', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">{t('wizard.victim.postalCode')}</label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="950001"
                          value={currentVictim.postalCode}
                          onChange={(e) => updateVictim(currentVictim.id, 'postalCode', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.state')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nasarawa State"
                          value={currentVictim.state}
                          onChange={(e) => updateVictim(currentVictim.id, 'state', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.country')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nigeria"
                          value={currentVictim.country}
                          onChange={(e) => updateVictim(currentVictim.id, 'country', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="su-step-nav">
                  {victimSubStep === 'personal' ? (
                    <button
                      type="button"
                      className="su-btn-light-pill"
                      onClick={() => setCurrentStep(1)}
                    >
                      <ArrowLeft size={15} /> {t('wizard.victim.backBtn')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="su-btn-light-pill"
                      onClick={() => setVictimSubStep('personal')}
                    >
                      <ArrowLeft size={15} /> {t('wizard.victim.personalInfoBtn')}
                    </button>
                  )}

                  {victimSubStep === 'personal' ? (
                    <button
                      type="button"
                      className="su-btn-purple-pill"
                      onClick={() => setVictimSubStep('address')}
                    >
                      {t('wizard.victim.addressBtn')} <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button type="submit" className="su-btn-purple-pill">
                      {t('wizard.victim.nextBtn')} <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* STEP 3: ALLEGED VIOLATOR'S INFORMATION */}
          {currentStep === 3 && (
            <div className="su-step active">
              <div className="su-heading left-align">
                <h1 className="su-title-dark">{t('wizard.violator.heading')}</h1>
                <p className="su-subtitle">{t('wizard.violator.subtitle')}</p>
              </div>

              {/* Group Violator Tab Strip */}
              <div className="su-tab-strip">
                {violators.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    className={`su-tab-item ${activeViolatorIndex === idx ? 'active' : ''}`}
                    onClick={() => {
                      setActiveViolatorIndex(idx);
                      setViolatorSubStep('personal');
                    }}
                  >
                    <User size={13} />
                    <span>{v.firstName ? `${v.firstName} ${v.lastName}` : `${t('wizard.violator.violatorFallback')} #${idx + 1}`}</span>
                    {violators.length > 1 && (
                      <span
                        className="su-tab-remove"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeViolator(v.id, idx);
                        }}
                        title={t('wizard.violator.removeViolator')}
                      >
                        <X size={12} />
                      </span>
                    )}
                  </button>
                ))}
                <button type="button" className="su-tab-add-btn" onClick={addViolator}>
                  <Plus size={13} /> {t('wizard.violator.addViolator')}
                </button>
              </div>

              {/* Sub-step Pill Switcher */}
              <div className="su-substep-pills">
                <button
                  type="button"
                  className={`su-pill-btn ${violatorSubStep === 'personal' ? 'active' : ''}`}
                  onClick={() => setViolatorSubStep('personal')}
                >
                  <User size={14} />
                  <span>1. {t('wizard.violator.identityTab')}</span>
                </button>
                <button
                  type="button"
                  className={`su-pill-btn ${violatorSubStep === 'address' ? 'active' : ''}`}
                  onClick={() => setViolatorSubStep('address')}
                >
                  <MapPin size={14} />
                  <span>2. {t('wizard.violator.locationTab')}</span>
                </button>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (violatorSubStep === 'personal') {
                  setViolatorSubStep('address');
                } else {
                  setCurrentStep(4);
                }
              }}>
                <div className="victim-block">
                  {violatorSubStep === 'personal' && (
                    <div className="victim-form-grid animated">
                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.firstName')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Ephraim"
                          value={currentViolator.firstName}
                          onChange={(e) => updateViolator(currentViolator.id, 'firstName', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.lastName')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Ogunlade"
                          value={currentViolator.lastName}
                          onChange={(e) => updateViolator(currentViolator.id, 'lastName', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">
                          {t('wizard.victim.gender')} <span className="su-req-red">*</span>
                        </label>
                        <div className="su-select-wrap">
                          <select
                            className="su-input-white su-select"
                            value={currentViolator.gender}
                            onChange={(e) => updateViolator(currentViolator.id, 'gender', e.target.value)}
                            required
                          >
                            <option value="female">{t('wizard.victim.genderFemale')}</option>
                            <option value="male">{t('wizard.victim.genderMale')}</option>
                            <option value="rather_not_say">{t('wizard.victim.genderRatherNotSay')}</option>
                          </select>
                          <ChevronDown className="su-select-chevron" size={15} />
                        </div>
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.dob')}</label>
                        <input
                          type="date"
                          className="su-input-white"
                          value={currentViolator.dob}
                          onChange={(e) => updateViolator(currentViolator.id, 'dob', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.email')}</label>
                        <input
                          type="email"
                          className="su-input-blue"
                          placeholder="damiiz6030@gmail.com"
                          value={currentViolator.email}
                          onChange={(e) => updateViolator(currentViolator.id, 'email', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group">
                        <label className="su-label-dark">{t('wizard.victim.phone')}</label>
                        <input
                          type="tel"
                          className="su-input-blue"
                          placeholder="07026450248"
                          value={currentViolator.phone}
                          onChange={(e) => updateViolator(currentViolator.id, 'phone', e.target.value)}
                        />
                      </div>
                    </div>
                  )}

                  {violatorSubStep === 'address' && (
                    <div className="victim-form-grid animated">
                      <div className="su-field-group full-width">
                        <label className="su-label-dark">{t('wizard.victim.street')}</label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="battalion 3 mararaba"
                          value={currentViolator.street}
                          onChange={(e) => updateViolator(currentViolator.id, 'street', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.city')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nasarawa"
                          value={currentViolator.city}
                          onChange={(e) => updateViolator(currentViolator.id, 'city', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">{t('wizard.victim.lga')}</label>
                        <input
                          type="text"
                          className="su-input-white"
                          placeholder="Karu"
                          value={currentViolator.lga}
                          onChange={(e) => updateViolator(currentViolator.id, 'lga', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">{t('wizard.victim.postalCode')}</label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="950001"
                          value={currentViolator.postalCode}
                          onChange={(e) => updateViolator(currentViolator.id, 'postalCode', e.target.value)}
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.state')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nasarawa State"
                          value={currentViolator.state}
                          onChange={(e) => updateViolator(currentViolator.id, 'state', e.target.value)}
                          required
                        />
                      </div>

                      <div className="su-field-group col-2">
                        <label className="su-label-dark">
                          {t('wizard.victim.country')} <span className="su-req-red">*</span>
                        </label>
                        <input
                          type="text"
                          className="su-input-blue"
                          placeholder="Nigeria"
                          value={currentViolator.country}
                          onChange={(e) => updateViolator(currentViolator.id, 'country', e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="su-step-nav">
                  {violatorSubStep === 'personal' ? (
                    <button
                      type="button"
                      className="su-btn-light-pill"
                      onClick={() => {
                        setCurrentStep(2);
                        setVictimSubStep('address');
                      }}
                    >
                      <ArrowLeft size={15} /> {t('wizard.violator.backToVictimBtn')}
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="su-btn-light-pill"
                      onClick={() => setViolatorSubStep('personal')}
                    >
                      <ArrowLeft size={15} /> {t('wizard.violator.violatorDetailsBtn')}
                    </button>
                  )}

                  {violatorSubStep === 'personal' ? (
                    <button
                      type="button"
                      className="su-btn-purple-pill"
                      onClick={() => setViolatorSubStep('address')}
                    >
                      {t('wizard.violator.locationBtn')} <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button type="submit" className="su-btn-purple-pill">
                      {t('wizard.violator.nextBtn')} <ArrowRight size={15} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* STEP 4: COMPLAINT CATEGORY */}
          {currentStep === 4 && (
            <div className="su-step active" id="stepCategory">
              <div className="su-heading left-align">
                <h1 className="su-title-dark">{t('wizard.category.heading')}</h1>
                <p className="su-subtitle">{t('wizard.category.subtitle')}</p>
              </div>

              <div className="green-note">
                <div className="su-note-icon">
                  <Info size={18} />
                </div>
                <div className="su-note-content">
                  <h3>{t('wizard.category.noteTitle')}</h3>
                  <p>{t('wizard.category.noteBody')}</p>
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setCurrentStep(5); }}>
                <div className="su-category-list">
                  <label className={`su-category-item ${category === 'women_children' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="complaintCategory"
                      value="women_children"
                      className="su-radio-input"
                      checked={category === 'women_children'}
                      onChange={() => setCategory('women_children')}
                    />
                    <span className="su-radio-circle" style={{ marginTop: '2px' }}></span>
                    <span className="su-channel-badge badge-green">
                      <Users size={16} />
                    </span>
                    <div className="su-category-text">
                      <h3>{t('wizard.category.women')}</h3>
                      <p>{t('wizard.category.womenDesc')}</p>
                    </div>
                  </label>

                  <label className={`su-category-item ${category === 'eco_soc' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="complaintCategory"
                      value="eco_soc"
                      className="su-radio-input"
                      checked={category === 'eco_soc'}
                      onChange={() => setCategory('eco_soc')}
                    />
                    <span className="su-radio-circle" style={{ marginTop: '2px' }}></span>
                    <span className="su-channel-badge badge-pink">
                      <FileText size={16} />
                    </span>
                    <div className="su-category-text">
                      <h3>{t('wizard.category.ecoSoc')}</h3>
                      <p>{t('wizard.category.ecoSocDesc')}</p>
                    </div>
                  </label>

                  <label className={`su-category-item ${category === 'vulnerable' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="complaintCategory"
                      value="vulnerable"
                      className="su-radio-input"
                      checked={category === 'vulnerable'}
                      onChange={() => setCategory('vulnerable')}
                    />
                    <span className="su-radio-circle" style={{ marginTop: '2px' }}></span>
                    <span className="su-channel-badge badge-yellow">
                      <ShieldAlert size={16} />
                    </span>
                    <div className="su-category-text">
                      <h3>{t('wizard.category.vulnerable')}</h3>
                      <p>{t('wizard.category.vulnerableDesc')}</p>
                    </div>
                  </label>

                  <label className={`su-category-item ${category === 'civil_political' ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="complaintCategory"
                      value="civil_political"
                      className="su-radio-input"
                      checked={category === 'civil_political'}
                      onChange={() => setCategory('civil_political')}
                    />
                    <span className="su-radio-circle" style={{ marginTop: '2px' }}></span>
                    <span className="su-channel-badge badge-green">
                      <CheckCircle2 size={16} />
                    </span>
                    <div className="su-category-text">
                      <h3>{t('wizard.category.civilPolitical')}</h3>
                      <p>{t('wizard.category.civilPoliticalDesc')}</p>
                    </div>
                  </label>
                </div>

                <div className="su-step-nav">
                  <button
                    type="button"
                    className="su-btn-light-pill"
                    onClick={() => {
                      setCurrentStep(3);
                      setViolatorSubStep('address');
                    }}
                  >
                    <ArrowLeft size={15} /> {t('common.back')}
                  </button>
                  <button type="submit" className="su-btn-purple-pill">
                    {t('wizard.category.continueBtn')} <ArrowRight size={15} />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 5: INCIDENT DESCRIPTION & EVIDENCE */}
          {currentStep === 5 && (
            <div className="su-step active" id="stepIncident">
              <div className="su-heading left-align">
                <h1 className="su-title-dark">{t('wizard.incident.heading')}</h1>
                <p className="su-subtitle">{t('wizard.incident.subtitle')}</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); setCurrentStep(6); }}>
                <div className="victim-block">
                  <div className="victim-form-grid">
                    <div className="su-field-group full-width">
                      <label className="su-label-dark">
                        {t('wizard.incident.subject')} <span className="su-req-red">*</span>
                      </label>
                      <input
                        type="text"
                        className="su-input-white"
                        placeholder="Brief summary title of the incident"
                        value={incident.subject}
                        onChange={(e) => setIncident(prev => ({ ...prev, subject: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="su-field-group col-2">
                      <label className="su-label-dark">{t('wizard.incident.date')}</label>
                      <input
                        type="date"
                        className="su-input-white"
                        value={incident.date}
                        onChange={(e) => setIncident(prev => ({ ...prev, date: e.target.value }))}
                      />
                    </div>

                    <div className="su-field-group col-2">
                      <label className="su-label-dark">{t('wizard.incident.victimAges')}</label>
                      <input
                        type="text"
                        className="su-input-white"
                        placeholder="e.g. 24, 30"
                        value={incident.victimAges}
                        onChange={(e) => setIncident(prev => ({ ...prev, victimAges: e.target.value }))}
                      />
                    </div>

                    <div className="su-field-group col-2">
                      <label className="su-label-dark">{t('wizard.incident.location')}</label>
                      <input
                        type="text"
                        className="su-input-white"
                        placeholder="State / L.G.A"
                        value={incident.location}
                        onChange={(e) => setIncident(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>

                    <div className="su-field-group col-2">
                      <label className="su-label-dark">{t('wizard.incident.office')}</label>
                      <div className="su-select-wrap">
                        <select
                          className="su-input-white su-select"
                          value={incident.office}
                          onChange={(e) => setIncident(prev => ({ ...prev, office: e.target.value }))}
                        >
                          <option value="">{t('wizard.incident.officePlaceholder')}</option>
                          <option value="abuja">Headquarters - Abuja</option>
                          <option value="lagos">Lagos State Office</option>
                          <option value="kano">Kano State Office</option>
                          <option value="enugu">Enugu State Office</option>
                          <option value="rivers">Rivers State Office</option>
                        </select>
                        <ChevronDown className="su-select-chevron" size={15} />
                      </div>
                    </div>

                    <div className="su-field-group full-width">
                      <label className="su-label-dark">
                        {t('wizard.incident.description')} <span className="su-req-red">*</span>
                      </label>
                      <textarea
                        className="su-textarea-white"
                        rows="3"
                        placeholder="Explain the sequence of events clearly..."
                        value={incident.description}
                        onChange={(e) => setIncident(prev => ({ ...prev, description: e.target.value }))}
                        required
                      ></textarea>
                    </div>

                    <div className="su-field-group full-width">
                      <label className="su-label-dark">{t('wizard.incident.evidence')}</label>
                      <div
                        className={`su-dropzone ${isDragOver ? 'dragover' : ''} ${incident.file ? 'has-file' : ''}`}
                        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
                        onDragLeave={() => setIsDragOver(false)}
                        onDrop={handleDrop}
                      >
                        <input
                          type="file"
                          id="file-upload-input"
                          className="su-file-input"
                          onChange={handleFileChange}
                        />
                        {incident.file ? (
                          <div className="su-file-preview">
                            <FileCheck className="su-file-icon success" size={22} />
                            <div className="su-file-details">
                              <span className="su-file-title">{incident.file.name}</span>
                              <span className="su-file-size">{(incident.file.size / 1024).toFixed(1)} KB</span>
                            </div>
                            <button
                              type="button"
                              className="su-remove-file-btn"
                              onClick={() => setIncident(prev => ({ ...prev, file: null }))}
                            >
                              <X size={15} />
                            </button>
                          </div>
                        ) : (
                          <label htmlFor="file-upload-input" className="su-dropzone-inner">
                            <Upload className="su-upload-icon" size={20} />
                            <div className="su-dropzone-text">
                              <span className="su-dropzone-title">{t('wizard.incident.dropzoneTitle')}</span>
                              <span className="su-dropzone-sub">{t('wizard.incident.dropzoneSub')}</span>
                            </div>
                          </label>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── CONFIDENTIALITY & ANONYMITY REQUEST ── */}
                <div className="su-confidentiality-section">
                  <div className="su-confidentiality-header">
                    <EyeOff size={17} className="su-conf-header-icon" />
                    <div>
                      <h4 className="su-conf-title">{t('wizard.incident.confidentialityTitle')}</h4>
                      <p className="su-conf-subtitle">{t('wizard.incident.confidentialitySubtitle')}</p>
                    </div>
                  </div>

                  <div className="su-conf-options-grid">
                    {/* Option 1: No Confidentiality */}
                    <label className={`su-conf-card ${confidentialityLevel === 'none' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="confidentialityLevel"
                        value="none"
                        className="su-radio-input"
                        checked={confidentialityLevel === 'none'}
                        onChange={() => setConfidentialityLevel('none')}
                      />
                      <div className="su-conf-card-icon standard">
                        <Eye size={18} />
                      </div>
                      <div className="su-conf-card-text">
                        <span className="su-conf-card-title">{t('wizard.incident.confNone')}</span>
                        <span className="su-conf-card-desc">{t('wizard.incident.confNoneDesc')}</span>
                      </div>
                      <span className="su-radio-circle"></span>
                    </label>

                    {/* Option 2: Partial Confidentiality */}
                    <label className={`su-conf-card ${confidentialityLevel === 'partial' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="confidentialityLevel"
                        value="partial"
                        className="su-radio-input"
                        checked={confidentialityLevel === 'partial'}
                        onChange={() => setConfidentialityLevel('partial')}
                      />
                      <div className="su-conf-card-icon partial">
                        <Shield size={18} />
                      </div>
                      <div className="su-conf-card-text">
                        <span className="su-conf-card-title">{t('wizard.incident.confPartial')}</span>
                        <span className="su-conf-card-desc">{t('wizard.incident.confPartialDesc')}</span>
                      </div>
                      <span className="su-radio-circle"></span>
                    </label>

                    {/* Option 3: Full Anonymity */}
                    <label className={`su-conf-card ${confidentialityLevel === 'full' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="confidentialityLevel"
                        value="full"
                        className="su-radio-input"
                        checked={confidentialityLevel === 'full'}
                        onChange={() => setConfidentialityLevel('full')}
                      />
                      <div className="su-conf-card-icon full">
                        <EyeOff size={18} />
                      </div>
                      <div className="su-conf-card-text">
                        <span className="su-conf-card-title">{t('wizard.incident.confFull')}</span>
                        <span className="su-conf-card-desc">{t('wizard.incident.confFullDesc')}</span>
                      </div>
                      <span className="su-radio-circle"></span>
                    </label>
                  </div>

                  {confidentialityLevel !== 'none' && (
                    <div className="su-conf-notice-banner">
                      <Info size={14} />
                      {confidentialityLevel === 'partial'
                        ? t('wizard.incident.confPartialNotice')
                        : t('wizard.incident.confFullNotice')}
                    </div>
                  )}
                </div>

                <div className="su-step-nav">
                  <button
                    type="button"
                    className="su-btn-light-pill"
                    onClick={() => setCurrentStep(4)}
                  >
                    <ArrowLeft size={15} /> {t('common.back')}
                  </button>
                  <button type="submit" className="su-btn-purple-pill">
                    {t('wizard.incident.continueBtn')} <ArrowRight size={15} />
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 6: ACCOUNT & SUBMISSION */}
          {currentStep === 6 && (
            <div className="su-step active">
              <div className="su-heading left-align">
                <h1 className="su-title-dark">{t('wizard.account.heading')}</h1>
                <p className="su-subtitle">{t('wizard.account.subtitle')}</p>
              </div>

              {/* Submission Summary Card */}
              <div className="su-summary-card">
                <h3 className="su-summary-title">{t('wizard.account.summaryTitle')}</h3>
                <div className="su-summary-grid">
                  <div className="su-summary-item">
                    <span className="su-summary-label">{t('wizard.account.scopeLabel')}</span>
                    <span className="su-summary-val capitalize">{scope} Complaint</span>
                  </div>
                  <div className="su-summary-item">
                    <span className="su-summary-label">{t('wizard.account.categoryLabel')}</span>
                    <span className="su-summary-val">{categoryLabels[category] || category}</span>
                  </div>
                  <div className="su-summary-item">
                    <span className="su-summary-label">{t('wizard.account.victimsLabel')}</span>
                    <span className="su-summary-val">{victims.length} Person(s)</span>
                  </div>
                  <div className="su-summary-item">
                    <span className="su-summary-label">{t('wizard.account.violatorsLabel')}</span>
                    <span className="su-summary-val">{violators.length} Person(s)/Org</span>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="victim-block">
                  <div className="victim-block-header">
                    <span className="victim-block-title">{t('wizard.account.credentialsTitle')}</span>
                  </div>

                  <div className="victim-form-grid">
                    <div className="su-field-group">
                      <label className="su-label-dark">
                        {t('wizard.account.firstName')} <span className="su-req-red">*</span>
                      </label>
                      <input
                        type="text"
                        className="su-input-white"
                        value={account.firstName}
                        onChange={(e) => setAccount(prev => ({ ...prev, firstName: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="su-field-group">
                      <label className="su-label-dark">
                        {t('wizard.account.lastName')} <span className="su-req-red">*</span>
                      </label>
                      <input
                        type="text"
                        className="su-input-white"
                        value={account.lastName}
                        onChange={(e) => setAccount(prev => ({ ...prev, lastName: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="su-field-group">
                      <label className="su-label-dark">
                        {t('wizard.account.email')} <span className="su-req-red">*</span>
                      </label>
                      <input
                        type="email"
                        className="su-input-blue"
                        value={account.email}
                        onChange={(e) => setAccount(prev => ({ ...prev, email: e.target.value }))}
                        required
                      />
                    </div>

                    <div className="su-field-group">
                      <label className="su-label-dark">{t('wizard.account.phone')}</label>
                      <input
                        type="tel"
                        className="su-input-white"
                        value={account.phone}
                        onChange={(e) => setAccount(prev => ({ ...prev, phone: e.target.value }))}
                      />
                    </div>

                    <div className="su-field-group full-width">
                      <label className="su-label-dark">{t('wizard.account.password')} <span className="su-req-red">*</span></label>
                      <div className="password-wrapper">
                        <input
                          type={showPassword1 ? 'text' : 'password'}
                          className="su-input-blue"
                          value={account.password}
                          onChange={(e) => setAccount(prev => ({ ...prev, password: e.target.value }))}
                          required
                        />
                        <button
                          type="button"
                          className="password-toggle"
                          onClick={() => setShowPassword1(!showPassword1)}
                        >
                          {showPassword1 ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="su-step-nav">
                  <button
                    type="button"
                    className="su-btn-light-pill"
                    onClick={() => setCurrentStep(5)}
                  >
                    <ArrowLeft size={15} /> {t('common.back')}
                  </button>
                  <button
                    type="submit"
                    className="su-btn-green-submit"
                    disabled={submitting}
                  >
                    {submitting ? t('wizard.account.submittingBtn') : t('wizard.account.submitBtn')}
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
