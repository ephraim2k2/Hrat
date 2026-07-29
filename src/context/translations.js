// Translation dictionary for the Make a Complaint wizard (modal + standalone page)
// and its surrounding chrome. Scoped to the strings a complainant actually reads while
// filing — sample placeholder values (e.g. "Ephraim", "07026450248") are illustrative,
// not translated content, so they're left as-is in the component.
//
// Only English (en) and Nigerian Pidgin (pcm) are covered. Hausa, Yoruba, and Igbo were
// left out deliberately: this is legal/rights-process copy, and machine-drafted translations
// for those without native-speaker review risk being wrong in a way that matters here more
// than most UI text. Add them the same way once reviewed translations are available.

export const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'pcm', label: 'Pidgin' }
];

export const translations = {
  en: {
    common: {
      back: 'Back',
      continue: 'Continue',
      cancel: 'Cancel',
      close: 'Close'
    },
    makeComplaintModal: {
      title: 'Make a Complaint',
      subtitle: 'File a new human rights complaint with the NHRC.'
    },
    wizard: {
      exit: 'Exit',
      stepLabel: 'Step',
      steps: {
        scope: 'Scope',
        victim: 'Victim',
        violator: 'Violator',
        category: 'Category',
        incident: 'Incident',
        account: 'Account'
      },
      scope: {
        heading: 'Specify Complaint Scope',
        subtitle: 'Choose whether this complaint is for an individual or a group of victims.',
        singleLabel: 'Single Complaint',
        singleDesc: 'Filing for 1 individual victim',
        groupLabel: 'Group Complaint',
        groupDesc: 'Filing for multiple victims',
        continueBtn: 'Continue'
      },
      victim: {
        heading: "Victim's Information",
        subtitle: 'Provide details of the person or persons who suffered the violation.',
        personalTab: 'Personal Identity',
        addressTab: 'Contact & Address',
        addVictim: 'Add Victim',
        removeVictim: 'Remove Victim',
        victimFallback: 'Victim',
        firstName: 'First Name',
        lastName: 'Last Name',
        gender: 'Gender',
        genderFemale: 'Female',
        genderMale: 'Male',
        genderRatherNotSay: "I'd rather not say",
        dob: 'Date of Birth',
        email: 'Email',
        phone: 'Phone Number',
        street: 'Street Information',
        city: 'Locality / City',
        lga: 'LGA',
        postalCode: 'Postal Code',
        state: 'State',
        country: 'Country',
        backBtn: 'Back',
        personalInfoBtn: 'Personal Info',
        addressBtn: 'Address Details',
        nextBtn: 'Next Step: Violator Info'
      },
      violator: {
        heading: "Alleged Violator's Information",
        subtitle: 'Provide details of the individual, organization, or officer responsible.',
        identityTab: 'Identity / Details',
        locationTab: 'Location & Contact',
        addViolator: 'Add Violator',
        removeViolator: 'Remove Violator',
        violatorFallback: 'Violator',
        backToVictimBtn: 'Back to Victim',
        violatorDetailsBtn: 'Violator Details',
        locationBtn: 'Address & Location',
        nextBtn: 'Next Step: Category'
      },
      category: {
        heading: 'Complaint Category',
        subtitle: 'Select the main classification that best fits your human rights concern.',
        noteTitle: 'Not sure which category?',
        noteBody: 'Pick the closest option. NHRC legal officers review every submission and will reclassify if needed.',
        women: 'Women & Children Rights',
        womenDesc: 'Domestic violence, child labor, custody disputes, gender discrimination.',
        ecoSoc: 'Economic, Social & Cultural Rights',
        ecoSocDesc: 'Unlawful dismissal, denial of education, healthcare access, housing eviction.',
        vulnerable: 'Vulnerable Groups',
        vulnerableDesc: 'PWD rights, elderly abuse, minority rights, internally displaced persons.',
        civilPolitical: 'Civil & Political Rights',
        civilPoliticalDesc: 'Extrajudicial actions, unlawful detention, police brutality, freedom of speech.',
        continueBtn: 'Continue'
      },
      incident: {
        heading: 'Incident Details & Evidence',
        subtitle: 'Describe what happened, where, and upload supporting evidence.',
        subject: 'Subject / Title',
        date: 'Date of Incident',
        victimAges: 'Victim Age(s)',
        location: 'Location',
        office: 'Preferred Office',
        officePlaceholder: '-- Select Office --',
        description: 'Detailed Description',
        evidence: 'Supporting Evidence / Document',
        dropzoneTitle: 'Click to upload or drag & drop file',
        dropzoneSub: 'PDF, PNG, JPG or DOCX (Max 10MB)',
        confidentialityTitle: 'Confidentiality & Anonymity Request',
        confidentialitySubtitle: 'Select how you would like your identity protected during this complaint process. This preference will be noted in your case file.',
        confNone: 'Standard (No Restriction)',
        confNoneDesc: 'My full identity may be shared with the investigator and relevant departments as needed for case resolution.',
        confPartial: 'Partial Confidentiality',
        confPartialDesc: 'My name will be shared with the assigned officer only. All public records and communications will refer to me by a case reference number.',
        confFull: 'Full Anonymity',
        confFullDesc: 'My identity will be kept strictly confidential from all parties including the alleged violator. All proceedings will be handled under a protected reference code.',
        confPartialNotice: 'Partial Confidentiality selected — your name will only be disclosed to the assigned NHRC investigator, not in any public communications or to the respondent.',
        confFullNotice: 'Full Anonymity selected — your identity will be strictly protected throughout all stages of the investigation. You will be identified only by your case reference number.',
        continueBtn: 'Continue to Account'
      },
      account: {
        heading: 'Complainant Account & Review',
        subtitle: 'Review your submission summary and create an account to track updates.',
        summaryTitle: 'Complaint Overview',
        scopeLabel: 'Scope:',
        categoryLabel: 'Category:',
        victimsLabel: 'Victims:',
        violatorsLabel: 'Alleged Violators:',
        credentialsTitle: 'Complainant Credentials',
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email Address',
        phone: 'Phone Number',
        password: 'Password',
        submitBtn: 'Submit Final Complaint',
        submittingBtn: 'Submitting...'
      }
    }
  },
  pcm: {
    common: {
      back: 'Go Back',
      continue: 'Continue',
      cancel: 'Cancel',
      close: 'Close'
    },
    makeComplaintModal: {
      title: 'Make Complaint',
      subtitle: 'Report new human rights matter to NHRC.'
    },
    wizard: {
      exit: 'Comot',
      stepLabel: 'Step',
      steps: {
        scope: 'Scope',
        victim: 'Victim',
        violator: 'Person Wey Do Am',
        category: 'Category',
        incident: 'Wetin Happen',
        account: 'Account'
      },
      scope: {
        heading: 'Tell Us Wetin Dis Complaint Cover',
        subtitle: 'Choose if na one person report or na group of people.',
        singleLabel: 'One Person Complaint',
        singleDesc: 'Na for one victim you dey report',
        groupLabel: 'Group Complaint',
        groupDesc: 'Na for plenty victims you dey report',
        continueBtn: 'Continue'
      },
      victim: {
        heading: "Victim Details",
        subtitle: 'Give details of di person or people wey di violation happen to.',
        personalTab: 'Personal Details',
        addressTab: 'Contact & Address',
        addVictim: 'Add Victim',
        removeVictim: 'Remove Victim',
        victimFallback: 'Victim',
        firstName: 'First Name',
        lastName: 'Last Name',
        gender: 'Gender',
        genderFemale: 'Woman',
        genderMale: 'Man',
        genderRatherNotSay: 'I no wan talk am',
        dob: 'Birthday',
        email: 'Email',
        phone: 'Phone Number',
        street: 'Street Address',
        city: 'Town / City',
        lga: 'LGA',
        postalCode: 'Postal Code',
        state: 'State',
        country: 'Country',
        backBtn: 'Go Back',
        personalInfoBtn: 'Personal Details',
        addressBtn: 'Address Details',
        nextBtn: 'Next: Person Wey Do Am'
      },
      violator: {
        heading: "Details Of Person Wey Do Am",
        subtitle: 'Give details of di person, organization, or officer wey do di offence.',
        identityTab: 'Identity / Details',
        locationTab: 'Location & Contact',
        addViolator: 'Add Another Person',
        removeViolator: 'Remove Person',
        violatorFallback: 'Person',
        backToVictimBtn: 'Go Back To Victim',
        violatorDetailsBtn: 'Person Details',
        locationBtn: 'Address & Location',
        nextBtn: 'Next: Category'
      },
      category: {
        heading: 'Complaint Category',
        subtitle: 'Choose di category wey best fit your human rights matter.',
        noteTitle: 'You no sure which category?',
        noteBody: 'Just pick di one wey close pass. NHRC legal officers go check every complaint and change am if e need am.',
        women: 'Women & Children Rights',
        womenDesc: 'Domestic violence, child labor, custody wahala, gender discrimination.',
        ecoSoc: 'Economic, Social & Cultural Rights',
        ecoSocDesc: 'Sack wey no follow law, dem no gree make you go school, healthcare access, house eviction.',
        vulnerable: 'Vulnerable Groups',
        vulnerableDesc: 'PWD rights, wetin dem dey do old people, minority rights, IDPs.',
        civilPolitical: 'Civil & Political Rights',
        civilPoliticalDesc: 'Illegal actions, dem lock person for cell wrong wrong, police brutality, freedom to talk.',
        continueBtn: 'Continue'
      },
      incident: {
        heading: 'Wetin Happen & Evidence',
        subtitle: 'Explain wetin happen, where e happen, and upload any evidence wey you get.',
        subject: 'Subject / Title',
        date: 'Date E Happen',
        victimAges: 'Victim Age(s)',
        location: 'Location',
        office: 'Office Wey You Want',
        officePlaceholder: '-- Choose Office --',
        description: 'Full Gist',
        evidence: 'Evidence / Document',
        dropzoneTitle: 'Click to upload or drag file come here',
        dropzoneSub: 'PDF, PNG, JPG or DOCX (Max 10MB)',
        confidentialityTitle: 'How You Want Make Dem Hide Your Identity',
        confidentialitySubtitle: 'Choose how you want make dem protect your identity for dis complaint process. Na dis one dem go write for your case file.',
        confNone: 'Standard (No Restriction)',
        confNoneDesc: 'Dem fit share my full identity with di investigator and departments wey need am to resolve di case.',
        confPartial: 'Partial Confidentiality',
        confPartialDesc: 'Na only di officer wey dem assign go know my name. Every public record go just show my case reference number.',
        confFull: 'Full Anonymity',
        confFullDesc: 'Dem no go tell anybody my identity, even di person wey do di offence. Everything go dey handled with protected reference code.',
        confPartialNotice: 'You choose Partial Confidentiality — na only di NHRC investigator wey dem assign go know your name, e no go show for any public communication or to di respondent.',
        confFullNotice: 'You choose Full Anonymity — dem go protect your identity well well throughout di investigation. Na your case reference number dem go use identify you.',
        continueBtn: 'Continue Go Account'
      },
      account: {
        heading: 'Complainant Account & Review',
        subtitle: 'Check your complaint summary and create account so you fit track am.',
        summaryTitle: 'Complaint Summary',
        scopeLabel: 'Scope:',
        categoryLabel: 'Category:',
        victimsLabel: 'Victims:',
        violatorsLabel: 'People Wey Dem Report:',
        credentialsTitle: 'Your Account Details',
        firstName: 'First Name',
        lastName: 'Last Name',
        email: 'Email Address',
        phone: 'Phone Number',
        password: 'Password',
        submitBtn: 'Submit Di Complaint',
        submittingBtn: 'E Dey Submit...'
      }
    }
  }
};
