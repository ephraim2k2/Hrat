import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  Upload,
  CheckCircle2,
  ShieldAlert,
  Users,
  User,
  MapPin,
  Calendar,
  Check,
  Heart,
  Gavel,
  Landmark,
  Scale,
  Smile,
  HardHat,
  Leaf,
  MoreHorizontal,
  FileCheck
} from 'lucide-react';
import { useTranslation } from '../../context/I18nContext';
import '../../styles/signup.css';
import '../../styles/makeComplaintModal.css';

export default function ComplaintWizardForm({ onComplete, initialVictimPhone }) {
  const { t } = useTranslation();
  const [currentStep, setCurrentStep] = useState(1); // 1: Category, 2: Incident, 3: Victim, 4: Violator, 5: Review

  // Step 1: Category & Sub-category
  const [category, setCategory] = useState('police_brutality');
  const [subCategory, setSubCategory] = useState('Excessive Use of Force');

  // Step 2: Incident
  const [incident, setIncident] = useState({
    title: '',
    description: '',
    location: '',
    date: '',
    file: null
  });

  // Step 3: Victim
  const [victimType, setVictimType] = useState('myself'); // 'myself' | 'other'
  const [victim, setVictim] = useState({
    firstName: 'Banks',
    lastName: '',
    phone: initialVictimPhone || '+234 803 123 4567',
    gender: 'Female',
    email: 'banks@example.com',
    address: 'Plot 14, Ahmadu Bello Way, Maitama, Abuja',
    populationType: 'general' // 'general' | 'key'
  });

  // Step 4: Violator
  const [violator, setViolator] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    gender: '',
    email: '',
    address: ''
  });

  // Step 5: Confidentiality
  const [confidentialityLevel, setConfidentialityLevel] = useState('standard');
  const [submitting, setSubmitting] = useState(false);

  // Stepper Bar Definition (5 Steps matching images)
  const wizardSteps = [
    { number: 1, label: 'Category' },
    { number: 2, label: 'Incident' },
    { number: 3, label: 'Victim' },
    { number: 4, label: 'Violator' },
    { number: 5, label: 'Review' }
  ];

  // Categories definition matching Image 2
  const categoriesList = [
    { id: 'gender_violence', label: 'Gender-Based Violence', icon: Heart },
    { id: 'police_brutality', label: 'Police Brutality', icon: ShieldAlert },
    { id: 'civil_political', label: 'Civil & Political Rights', icon: Gavel },
    { id: 'economic_rights', label: 'Economic Rights', icon: Landmark },
    { id: 'discrimination', label: 'Discrimination', icon: Scale },
    { id: 'child_rights', label: 'Child Rights', icon: Smile },
    { id: 'labour_abuse', label: 'Labour Abuse', icon: HardHat },
    { id: 'environmental', label: 'Environmental Rights', icon: Leaf },
    { id: 'others', label: 'Others', icon: MoreHorizontal }
  ];

  // Sub-categories mapping
  const subCategoriesMap = {
    police_brutality: [
      'Excessive Use of Force',
      'Unlawful Arrest & Detention',
      'Extortion / Harassment',
      'Physical Assault & Torture',
      'Property Seizure'
    ],
    gender_violence: [
      'Domestic Violence',
      'Sexual Harassment',
      'Workplace Exploitation',
      'Harmful Traditional Practices'
    ],
    civil_political: [
      'Freedom of Expression Violation',
      'Unlawful Demolition / Eviction',
      'Electoral Violence / Suppression',
      'Arbitrary Detention'
    ],
    economic_rights: [
      'Land & Property Rights',
      'Unfair Wages / Wrongful Termination',
      'Access to Housing Rights'
    ],
    discrimination: [
      'Ethnic / Tribal Discrimination',
      'Gender Discrimination',
      'Disability Access Infringement'
    ],
    child_rights: [
      'Child Abuse / Neglect',
      'Child Labour',
      'Denial of Basic Education'
    ],
    labour_abuse: [
      'Hazardous Work Conditions',
      'Unpaid Wages',
      'Workplace Assault'
    ],
    environmental: [
      'Pollution / Toxic Waste Dumping',
      'Resource Displacement'
    ],
    others: [
      'General Human Rights Violation',
      'Other Uncategorized Incident'
    ]
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setIncident(prev => ({ ...prev, file: e.target.files[0] }));
    }
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    setSubmitting(true);

    const selectedCatObj = categoriesList.find(c => c.id === category);
    const categoryLabel = selectedCatObj ? selectedCatObj.label : 'Human Rights Incident';
    const newId = `HR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
    const victimName = `${victim.firstName} ${victim.lastName}`.trim() || 'Banks';
    const violatorName = `${violator.firstName} ${violator.lastName}`.trim() || 'Alleged Respondent';

    const newCase = {
      id: newId,
      title: incident.title || `${categoryLabel} Incident`,
      subject: incident.title || `${categoryLabel} Incident`,
      description: incident.description || `${subCategory} report filed via complaint portal.`,
      category: categoryLabel,
      subCategory: subCategory,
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
        phone: victim.phone,
        email: victim.email,
        address: victim.address
      },
      violator: {
        name: violatorName,
        phone: violator.phone,
        gender: violator.gender,
        email: violator.email,
        address: violator.address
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

  return (
    <div className="complaint-wizard-5step-wrapper">
      {/* 5-Step Stepper Bar Header (Images 2-5) */}
      <div className="stepper-5step-container">
        <div className="stepper-5step-line-bg">
          <div
            className="stepper-5step-line-fill"
            style={{ width: `${((currentStep - 1) / 4) * 100}%` }}
          />
        </div>

        {wizardSteps.map((step) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;
          return (
            <div
              key={step.number}
              className={`stepper-5step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
              onClick={() => {
                if (step.number < currentStep) setCurrentStep(step.number);
              }}
            >
              <div className="stepper-5step-circle">
                {isCompleted ? <Check size={14} /> : <span>{step.number}</span>}
              </div>
              <span className="stepper-5step-label">{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Main Form Content */}
      <div className="wizard-step-body">

        {/* STEP 1: CATEGORY (IMAGE 2) */}
        {currentStep === 1 && (
          <div className="step-container animated-fade">
            <div className="step-tag-green">STEP 1 OF 5</div>
            <h2 className="step-main-title">What happened?</h2>
            <p className="step-main-subtitle">Select the category that best describes what you experienced.</p>

            {/* 9 Categories 3x3 Grid */}
            <div className="category-9grid">
              {categoriesList.map((catItem) => {
                const IconComp = catItem.icon;
                const isSelected = category === catItem.id;
                return (
                  <div
                    key={catItem.id}
                    className={`cat-card-item ${isSelected ? 'selected' : ''}`}
                    onClick={() => {
                      setCategory(catItem.id);
                      const subOpts = subCategoriesMap[catItem.id] || [];
                      if (subOpts.length > 0) setSubCategory(subOpts[0]);
                    }}
                  >
                    {isSelected && (
                      <div className="cat-card-badge">
                        <Check size={11} strokeWidth={3} />
                      </div>
                    )}
                    <div className="cat-card-icon-box">
                      <IconComp size={22} />
                    </div>
                    <span className="cat-card-title">{catItem.label}</span>
                  </div>
                );
              })}
            </div>

            {/* Sub-category selector */}
            <div className="su-field-group" style={{ textAlign: 'left' }}>
              <label className="su-label-dark" style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>
                What best describes it?
              </label>
              <div className="su-select-wrap">
                <select
                  className="su-input-white su-select"
                  value={subCategory}
                  onChange={(e) => setSubCategory(e.target.value)}
                  style={{ borderRadius: 12, padding: '12px 14px' }}
                >
                  {(subCategoriesMap[category] || ['General Incident']).map((subOption, idx) => (
                    <option key={idx} value={subOption}>{subOption}</option>
                  ))}
                </select>
                <ChevronDown className="su-select-chevron" size={16} />
              </div>
            </div>

            <div className="modal-step-footer">
              <button
                type="button"
                className="btn-continue-pill"
                onClick={() => setCurrentStep(2)}
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: INCIDENT (IMAGE 3) */}
        {currentStep === 2 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentStep(3);
            }}
            className="step-container animated-fade"
          >
            <div className="step-tag-green">STEP 2 OF 5</div>
            <h2 className="step-main-title">Tell us more</h2>
            <p className="step-main-subtitle">Share as much detail as you're comfortable with, every detail helps.</p>

            <div className="victim-form-grid" style={{ textAlign: 'left' }}>
              {/* Short Title */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">
                  Give this a short title <span className="su-req-red">*</span>
                </label>
                <input
                  type="text"
                  className="su-input-white"
                  placeholder="Brief title of the incident"
                  value={incident.title}
                  onChange={(e) => setIncident({ ...incident, title: e.target.value })}
                  required
                  style={{ borderRadius: 12, padding: '12px 14px' }}
                />
              </div>

              {/* Description */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">
                  Tell us what happened <span className="su-req-red">*</span>
                </label>
                <textarea
                  className="su-textarea-white"
                  placeholder="Share as much detail as you're comfortable with, every detail helps us understand and respond to your situation."
                  rows={4}
                  value={incident.description}
                  onChange={(e) => setIncident({ ...incident, description: e.target.value })}
                  required
                  style={{ borderRadius: 12, padding: '12px 14px' }}
                ></textarea>
              </div>

              {/* Where did it happen? */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">Where did it happen?</label>
                <div className="input-with-icon-left">
                  <MapPin className="input-left-icon" size={18} />
                  <input
                    type="text"
                    className="su-input-white"
                    placeholder="State, city, or landmark"
                    value={incident.location}
                    onChange={(e) => setIncident({ ...incident, location: e.target.value })}
                    style={{ borderRadius: 12, padding: '12px 14px 12px 40px' }}
                  />
                </div>
              </div>

              {/* When did it happen? */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">When did it happen? (optional)</label>
                <div className="input-with-icon-right">
                  <input
                    type="date"
                    className="su-input-white"
                    value={incident.date}
                    onChange={(e) => setIncident({ ...incident, date: e.target.value })}
                    style={{ borderRadius: 12, padding: '12px 14px' }}
                  />
                </div>
              </div>

              {/* Attach evidence */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">Attach evidence (optional)</label>
                <p style={{ fontSize: 12.5, color: '#667085', marginTop: -4, marginBottom: 8 }}>
                  Photos, videos, or documents that support your complaint.
                </p>
                <label className="su-upload-box" style={{ borderRadius: 12, display: 'inline-flex', padding: '10px 18px', cursor: 'pointer', background: '#FFFFFF', border: '1px solid #EAECF0', width: 'fit-content' }}>
                  <input type="file" onChange={handleFileChange} style={{ display: 'none' }} />
                  <Upload size={16} style={{ marginRight: 8, color: '#475467' }} />
                  <span style={{ fontSize: 13.5, fontWeight: 600, color: '#344054' }}>
                    {incident.file ? incident.file.name : 'Choose File'}
                  </span>
                </label>
              </div>
            </div>

            <div className="modal-step-footer">
              <button
                type="button"
                className="btn-back-pill"
                onClick={() => setCurrentStep(1)}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-continue-pill"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: VICTIM (IMAGE 4) */}
        {currentStep === 3 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentStep(4);
            }}
            className="step-container animated-fade"
          >
            <div className="step-tag-green">STEP 3 OF 5</div>
            <h2 className="step-main-title">Who was affected?</h2>
            <p className="step-main-subtitle">Tell us about the person this happened to.</p>

            <div style={{ textAlign: 'left' }}>
              <label className="su-label-dark" style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 10, display: 'block' }}>
                Who experienced this?
              </label>

              <div className="option-choice-grid">
                <div
                  className={`option-choice-card ${victimType === 'myself' ? 'selected' : ''}`}
                  onClick={() => {
                    setVictimType('myself');
                    setVictim({
                      firstName: 'Banks',
                      lastName: '',
                      phone: initialVictimPhone || '+234 803 123 4567',
                      gender: 'Female',
                      email: 'banks@example.com',
                      address: 'Plot 14, Ahmadu Bello Way, Maitama, Abuja',
                      populationType: 'general'
                    });
                  }}
                >
                  <div className="option-choice-icon-box">
                    <User size={20} />
                  </div>
                  <span className="option-choice-title">Myself (I am the victim)</span>
                  {victimType === 'myself' && (
                    <div className="cat-card-badge">
                      <Check size={11} strokeWidth={3} />
                    </div>
                  )}
                </div>

                <div
                  className={`option-choice-card ${victimType === 'other' ? 'selected' : ''}`}
                  onClick={() => {
                    setVictimType('other');
                    setVictim({
                      firstName: '',
                      lastName: '',
                      phone: '',
                      gender: '',
                      email: '',
                      address: '',
                      populationType: 'general'
                    });
                  }}
                >
                  <div className="option-choice-icon-box">
                    <Users size={20} />
                  </div>
                  <span className="option-choice-title">Someone else (Reporting on behalf)</span>
                  {victimType === 'other' && (
                    <div className="cat-card-badge">
                      <Check size={11} strokeWidth={3} />
                    </div>
                  )}
                </div>
              </div>

              <div className="victim-form-grid">
                {/* First Name & Last Name */}
                <div className="su-field-group col-2">
                  <label className="su-label-dark">
                    First Name <span className="su-req-red">*</span>
                  </label>
                  <input
                    type="text"
                    className="su-input-white"
                    placeholder="First Name"
                    value={victim.firstName}
                    onChange={(e) => setVictim({ ...victim, firstName: e.target.value })}
                    required
                    style={{ borderRadius: 12, padding: '11px 14px' }}
                  />
                </div>

                <div className="su-field-group col-2">
                  <label className="su-label-dark">
                    Last Name <span className="su-req-red">*</span>
                  </label>
                  <input
                    type="text"
                    className="su-input-white"
                    placeholder="Last Name"
                    value={victim.lastName}
                    onChange={(e) => setVictim({ ...victim, lastName: e.target.value })}
                    required
                    style={{ borderRadius: 12, padding: '11px 14px' }}
                  />
                </div>

                {/* Phone Number */}
                <div className="su-field-group full-width">
                  <label className="su-label-dark">
                    Phone Number <span className="su-req-red">*</span>
                  </label>
                  <input
                    type="tel"
                    className="su-input-white"
                    placeholder="Phone Number"
                    value={victim.phone}
                    onChange={(e) => setVictim({ ...victim, phone: e.target.value })}
                    required
                    style={{ borderRadius: 12, padding: '11px 14px' }}
                  />
                </div>

                {/* Gender */}
                <div className="su-field-group full-width">
                  <label className="su-label-dark">
                    Gender <span className="su-req-red">*</span>
                  </label>
                  <div className="gender-pill-group">
                    {['Female', 'Male', "I'd rather not say"].map((gOption) => (
                      <button
                        key={gOption}
                        type="button"
                        className={`gender-pill-btn ${victim.gender === gOption ? 'selected' : ''}`}
                        onClick={() => setVictim({ ...victim, gender: gOption })}
                      >
                        {gOption}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ width: '100%', borderTop: '1px dashed #EAECF0', margin: '10px 0 16px' }} />
                <h4 style={{ fontSize: 15, fontWeight: 700, color: '#101828', marginBottom: 12 }}>A little more about you</h4>

                {/* Email */}
                <div className="su-field-group full-width">
                  <label className="su-label-dark">Email (optional)</label>
                  <input
                    type="email"
                    className="su-input-white"
                    placeholder="Email address"
                    value={victim.email}
                    onChange={(e) => setVictim({ ...victim, email: e.target.value })}
                    style={{ borderRadius: 12, padding: '11px 14px' }}
                  />
                </div>

                {/* Address */}
                <div className="su-field-group full-width">
                  <label className="su-label-dark">Address (optional)</label>
                  <div className="input-with-icon-left">
                    <MapPin className="input-left-icon" size={18} />
                    <input
                      type="text"
                      className="su-input-white"
                      placeholder="Street, city, state"
                      value={victim.address}
                      onChange={(e) => setVictim({ ...victim, address: e.target.value })}
                      style={{ borderRadius: 12, padding: '11px 14px 11px 40px' }}
                    />
                  </div>
                </div>

                {/* Population Type */}
                <div className="su-field-group full-width">
                  <label className="su-label-dark">Do you belong to a general or key population?</label>
                  <div className="option-choice-grid">
                    <div
                      className={`option-choice-card ${victim.populationType === 'general' ? 'selected' : ''}`}
                      onClick={() => setVictim({ ...victim, populationType: 'general' })}
                      style={{ justifyContent: 'center', textAlign: 'center' }}
                    >
                      <span className="option-choice-title">General Population</span>
                      {victim.populationType === 'general' && (
                        <div className="cat-card-badge">
                          <Check size={11} strokeWidth={3} />
                        </div>
                      )}
                    </div>

                    <div
                      className={`option-choice-card ${victim.populationType === 'key' ? 'selected' : ''}`}
                      onClick={() => setVictim({ ...victim, populationType: 'key' })}
                      style={{ justifyContent: 'center', textAlign: 'center' }}
                    >
                      <span className="option-choice-title">Key Population</span>
                      {victim.populationType === 'key' && (
                        <div className="cat-card-badge">
                          <Check size={11} strokeWidth={3} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="modal-step-footer">
              <button
                type="button"
                className="btn-back-pill"
                onClick={() => setCurrentStep(2)}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-continue-pill"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 4: VIOLATOR (IMAGE 5) */}
        {currentStep === 4 && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setCurrentStep(5);
            }}
            className="step-container animated-fade"
          >
            <div className="step-tag-green">STEP 4 OF 5</div>
            <h2 className="step-main-title">Who is responsible?</h2>
            <p className="step-main-subtitle">Provide details of the individual, organization, or officer responsible, if known.</p>

            <p style={{ fontSize: 12.5, color: '#667085', marginTop: -14, marginBottom: 20, textAlign: 'left' }}>
              All fields below are optional except the name, share whatever you know.
            </p>

            <div className="victim-form-grid" style={{ textAlign: 'left' }}>
              {/* First Name & Last Name */}
              <div className="su-field-group col-2">
                <label className="su-label-dark">
                  First Name <span className="su-req-red">*</span>
                </label>
                <input
                  type="text"
                  className="su-input-white"
                  placeholder="First Name"
                  value={violator.firstName}
                  onChange={(e) => setViolator({ ...violator, firstName: e.target.value })}
                  required
                  style={{ borderRadius: 12, padding: '11px 14px' }}
                />
              </div>

              <div className="su-field-group col-2">
                <label className="su-label-dark">
                  Last Name <span className="su-req-red">*</span>
                </label>
                <input
                  type="text"
                  className="su-input-white"
                  placeholder="Last Name"
                  value={violator.lastName}
                  onChange={(e) => setViolator({ ...violator, lastName: e.target.value })}
                  required
                  style={{ borderRadius: 12, padding: '11px 14px' }}
                />
              </div>

              {/* Phone Number & Gender */}
              <div className="su-field-group col-2">
                <label className="su-label-dark">Phone Number (optional)</label>
                <input
                  type="tel"
                  className="su-input-white"
                  placeholder="Phone Number"
                  value={violator.phone}
                  onChange={(e) => setViolator({ ...violator, phone: e.target.value })}
                  style={{ borderRadius: 12, padding: '11px 14px' }}
                />
              </div>

              <div className="su-field-group col-2">
                <label className="su-label-dark">Gender (optional)</label>
                <div className="su-select-wrap">
                  <select
                    className="su-input-white su-select"
                    value={violator.gender}
                    onChange={(e) => setViolator({ ...violator, gender: e.target.value })}
                    style={{ borderRadius: 12, padding: '11px 14px' }}
                  >
                    <option value="">-- Select Gender --</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Organization / Agency">Organization / Agency</option>
                    <option value="Unknown">Unknown</option>
                  </select>
                  <ChevronDown className="su-select-chevron" size={15} />
                </div>
              </div>

              {/* Email */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">Email (optional)</label>
                <input
                  type="email"
                  className="su-input-white"
                  placeholder="Email address"
                  value={violator.email}
                  onChange={(e) => setViolator({ ...violator, email: e.target.value })}
                  style={{ borderRadius: 12, padding: '11px 14px' }}
                />
              </div>

              {/* Address */}
              <div className="su-field-group full-width">
                <label className="su-label-dark">Address (optional)</label>
                <div className="input-with-icon-left">
                  <MapPin className="input-left-icon" size={18} />
                  <input
                    type="text"
                    className="su-input-white"
                    placeholder="Office address, station, or landmark"
                    value={violator.address}
                    onChange={(e) => setViolator({ ...violator, address: e.target.value })}
                    style={{ borderRadius: 12, padding: '11px 14px 11px 40px' }}
                  />
                </div>
              </div>
            </div>

            <div className="modal-step-footer">
              <button
                type="button"
                className="btn-back-pill"
                onClick={() => setCurrentStep(3)}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-continue-pill"
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </form>
        )}

        {/* STEP 5: REVIEW & SUBMIT */}
        {currentStep === 5 && (
          <form onSubmit={handleSubmit} className="step-container animated-fade">
            <div className="step-tag-green">STEP 5 OF 5</div>
            <h2 className="step-main-title">Review your complaint</h2>
            <p className="step-main-subtitle">Please review the details before final submission.</p>

            <div className="su-summary-grid" style={{ textAlign: 'left', marginBottom: 20 }}>
              <div className="su-summary-card">
                <h4>Category</h4>
                <p><strong>{categoriesList.find(c => c.id === category)?.label || 'Police Brutality'}</strong></p>
                <p style={{ fontSize: 13, color: '#667085' }}>{subCategory}</p>
              </div>

              <div className="su-summary-card">
                <h4>Incident</h4>
                <p><strong>{incident.title || 'Untitled Incident'}</strong></p>
                <p style={{ fontSize: 13, color: '#667085' }}>{incident.location || 'Location not specified'}</p>
              </div>

              <div className="su-summary-card">
                <h4>Victim</h4>
                <p><strong>{victim.firstName} {victim.lastName}</strong></p>
                <p style={{ fontSize: 13, color: '#667085' }}>{victim.phone} • {victim.gender}</p>
              </div>

              <div className="su-summary-card">
                <h4>Respondent / Violator</h4>
                <p><strong>{violator.firstName} {violator.lastName}</strong></p>
                <p style={{ fontSize: 13, color: '#667085' }}>{violator.address || 'Address not specified'}</p>
              </div>
            </div>

            {/* Confidentiality Selection */}
            <div className="su-field-group full-width" style={{ textAlign: 'left', marginBottom: 20 }}>
              <label className="su-label-dark" style={{ fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
                Confidentiality & Privacy Level
              </label>
              <div className="gender-pill-group">
                <button
                  type="button"
                  className={`gender-pill-btn ${confidentialityLevel === 'standard' || confidentialityLevel === 'none' ? 'selected' : ''}`}
                  onClick={() => setConfidentialityLevel('standard')}
                >
                  Not Anonymous
                </button>
                <button
                  type="button"
                  className={`gender-pill-btn ${confidentialityLevel === 'anonymous' || confidentialityLevel === 'full' ? 'selected' : ''}`}
                  onClick={() => setConfidentialityLevel('anonymous')}
                >
                  Anonymous
                </button>
              </div>
            </div>

            <div className="modal-step-footer">
              <button
                type="button"
                className="btn-back-pill"
                onClick={() => setCurrentStep(4)}
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-continue-pill"
                disabled={submitting}
              >
                <FileCheck size={16} />
                <span>{submitting ? 'Submitting...' : 'Submit Complaint'}</span>
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
}
