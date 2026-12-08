export type ProjectStatus = 'Development' | 'Ongoing' | 'Live';

export interface ProjectItem {
  id: string;
  name: string;
  shortName: string;
  subtitle: string;
  technologies: string[];
  filterTags: string[];
  description: string;
  features: string[];
  liveDemoUrl: string;
  githubUrl: string;
  status: ProjectStatus;
  ctaLabel: 'Live Demo' | 'Project Preview';
  previewTheme: 'flutter' | 'react' | 'ai-maps';
  imageUrl?: string;
}

export interface SkillItem {
  name: string;
  level: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'code' | 'layout' | 'smartphone' | 'sparkles';
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  duration: string;
  period: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  department?: string;
  currentYear?: string;
  institution: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  description: string;
  verificationUrl: string;
  topics: string[];
}

export interface CertificateMetaRow {
  label: string;
  value: string;
}

export interface ShowcaseCertificateItem {
  id: string;
  title: string;
  issuer: string;
  organizationLabel: 'Issuer' | 'Organizer';
  certificateType: string;
  dateLabel?: string;
  dateValue?: string;
  duration?: string;
  certificateIdLabel?: string;
  certificateId?: string;
  metaRows?: CertificateMetaRow[];
  fileUrl: string;
  fileType: 'pdf' | 'image';
  showPreview?: boolean;
  verificationUrl?: string;
  verificationLabel?: string;
  verificationNote?: string;
}

export interface CertificationCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  items: ShowcaseCertificateItem[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: 'award' | 'users' | 'shield';
}

export const isConfiguredUrl = (url?: string | null): boolean => {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#' || trimmed.startsWith('REPLACE_WITH')) {
    return false;
  }
  return /^https?:\/\//i.test(trimmed);
};

export const portfolioData = {
  personal: {
    logoText: 'SC.',
    name: 'Singammal Chandrasekar',
    greeting: "Hello, I'm",
    headline: 'Aspiring Software Developer | Java | React | Flutter',
    tagline:
      'Building practical digital solutions through clean code, creative thinking, and continuous learning.',
    location: 'Kovilpatti, Tamil Nadu, India',
    cgpa: '8.89/10',
    degreeSummary: 'B.E. Computer Science & Engineering (3rd Year)',
    college: 'Unnamalai Institute of Technology, Kovilpatti',
  },

  // Direct Website & App Link Integration
  github: 'https://github.com/chithra2226',
  linkedin: 'https://www.linkedin.com/in/singammal-chandrasekar-29327737a/',
  email: 'chithra.26112006@gmail.com',
  phone: '+919384404176',
  phoneDisplay: '+91 93844 04176',
  resume: '/resume.pdf',

  navLinks: [
    { id: 'home', path: '/', label: 'Home' },
    { id: 'about', path: '/about', label: 'About' },
    { id: 'skills', path: '/skills', label: 'Skills' },
    { id: 'projects', path: '/projects', label: 'Projects' },
    { id: 'experience', path: '/experience', label: 'Experience' },
    { id: 'education', path: '/education', label: 'Education' },
    { id: 'certifications', path: '/certifications', label: 'Certifications' },
    { id: 'resume', path: '/resume', label: 'Resume' },
    { id: 'contact', path: '/contact', label: 'Contact' },
  ],

  about: {
    paragraphs: [
      'I am a third-year B.E. Computer Science and Engineering student at Unnamalai Institute of Technology, Kovilpatti. I am passionate about software development, web technologies, mobile application development, and emerging technologies.',
      'I have practical experience in React development and Flutter application development. I enjoy developing real-world applications, exploring new technologies, and continuously improving my programming skills.',
    ],
    careerGoal:
      'To become a skilled Software Developer and contribute to scalable, impactful software solutions.',
    highlights: [
      { label: 'Academic CGPA', value: '8.89 / 10' },
      { label: 'Primary Stack', value: 'Java · React · Flutter' },
      { label: 'Internship', value: 'Signpro Technologies' },
      { label: 'Graduation', value: 'Expected 2028' },
    ],
  },

  skillCategories: [
    {
      id: 'languages',
      title: 'Programming Languages',
      subtitle: 'Core logic, OOP, and problem solving',
      iconName: 'code',
      skills: [
        { name: 'Java', level: 'Certified · Core Focus' },
        { name: 'Python', level: 'Training & Scripting' },
      ],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Responsive interfaces and component architecture',
      iconName: 'layout',
      skills: [
        { name: 'HTML5', level: 'Project Ready' },
        { name: 'CSS3', level: 'Project Ready' },
        { name: 'JavaScript', level: 'Applied in Projects' },
        { name: 'React.js', level: 'Internship & Projects' },
      ],
    },
    {
      id: 'mobile',
      title: 'Mobile Development',
      subtitle: 'Cross-platform mobile UI and state workflows',
      iconName: 'smartphone',
      skills: [
        { name: 'Flutter', level: 'Project Experience' },
        { name: 'Dart', level: 'Project Experience' },
      ],
    },
    {
      id: 'interests',
      title: 'Areas of Interest',
      subtitle: 'Emerging domains and continuous learning',
      iconName: 'sparkles',
      skills: [
        { name: 'Artificial Intelligence', level: 'Ongoing Project & Workshops' },
        { name: 'Full-Stack Web Development', level: 'Active Focus' },
        { name: 'Data Analytics', level: 'Workshop Exposure' },
        { name: 'Internet of Things', level: 'Workshop Exposure' },
      ],
    },
  ] as SkillCategory[],

  experience: [
    {
      id: 'signpro-intern',
      role: 'React Development Intern',
      company: 'Signpro Technologies',
      location: 'Kovilpatti',
      duration: '15 Days',
      period: 'Semester Holidays',
      summary:
        'Completed an intensive React development internship during semester holidays, focusing on modern component-driven frontend engineering.',
      highlights: [
        'Completed intensive React development internship during semester holidays.',
        'Developed responsive UI components.',
        'Learned component architecture and lifecycle concepts.',
        'Practiced state handling and frontend development.',
      ],
      technologies: ['React.js', 'JavaScript', 'Responsive UI', 'State Handling'],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'garage-billing-app',
      name: 'Flutter Garage Billing Application',
      shortName: 'Garage Billing App',
      subtitle: 'Garage Management / Billing Application',
      technologies: ['Flutter', 'Dart'],
      filterTags: ['Flutter', 'Mobile'],
      description:
        'Developed a cross-platform mobile and web billing application to streamline garage service invoicing, customer records, and itemized repair tracking.',
      features: [
        'Customer information management.',
        'Garage service billing.',
        'Itemized billing calculations.',
        'Service tracking.',
        'Invoice management.',
      ],
      liveDemoUrl: 'https://rapid-lake-0708.chithra20061126.workers.dev/',
      githubUrl: 'https://github.com/chithra2226/garage_billing',
      status: 'Live',
      ctaLabel: 'Live Demo',
      previewTheme: 'flutter',
    },
    {
      id: 'reactpro-student-management',
      name: 'ReactPro – Student Management System',
      shortName: 'ReactPro Student Management',
      subtitle: 'Web Application',
      technologies: ['React', 'JavaScript', 'Vite', 'React Router', 'Axios'],
      filterTags: ['React', 'Web'],
      description:
        'Built a responsive Student Management System supporting full Create, Read, Update, and Delete workflows with Context API, React Router, Axios, and JSON Server.',
      features: [
        'Complete student record CRUD operations.',
        'Context API state management.',
        'Client-side routing with React Router.',
        'REST API integration via Axios & JSON Server.',
      ],
      liveDemoUrl: 'https://reactpro-student-management.vercel.app/',
      githubUrl: 'https://github.com/chithra2226/reactpro-student-management',
      status: 'Live',
      ctaLabel: 'Live Demo',
      previewTheme: 'react',
    },
    {
      id: 'citymate-ai',
      name: 'CityMate AI – Local City Navigation Assistant',
      shortName: 'CityMate AI',
      subtitle: 'Intelligent Location Discovery & Map Assistant',
      technologies: ['React', 'TypeScript', 'AI Integration', 'Maps API'],
      filterTags: ['React', 'TypeScript', 'AI & Maps'],
      description:
        'Developing an AI-powered local navigation assistant designed to provide location-based recommendations and intelligent user assistance.',
      features: [
        'Local place discovery.',
        'Location-based recommendations.',
        'AI-powered assistance.',
        'Map-based navigation.',
      ],
      liveDemoUrl: '',
      githubUrl: '',
      status: 'Ongoing',
      ctaLabel: 'Project Preview',
      previewTheme: 'ai-maps',
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'be-cse',
      degree: 'B.E. Computer Science and Engineering',
      department: 'Computer Science and Engineering (CSE)',
      currentYear: 'Third Year (3rd Year)',
      institution: 'Unnamalai Institute of Technology, Kovilpatti',
      period: '2025–2028 | Expected Graduation: 2028',
      scoreLabel: 'Current CGPA',
      scoreValue: '8.89 / 10',
      details:
        'Pursuing core computer science foundations, software engineering, web technologies, and mobile app development.',
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Government Girls Higher Secondary School, Kovilpatti',
      period: 'Higher Secondary Education',
      scoreLabel: 'Percentage',
      scoreValue: '529/600 – 88.17%',
      details: 'Demonstrated strong academic consistency and analytical foundations.',
    },
    {
      id: 'sslc',
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Government Girls Higher Secondary School, Kovilpatti',
      period: 'Secondary Education',
      scoreLabel: 'Percentage',
      scoreValue: '437/500 – 87.4%',
      details: 'Built strong discipline and academic excellence early on.',
    },
  ] as EducationItem[],

  certifications: [
    {
      id: 'nptel-java',
      title: 'Programming in Java',
      issuer: 'NPTEL Certification',
      category: 'Certification',
      description:
        'Structured coursework covering object-oriented programming, exception handling, collections, and core Java application principles.',
      verificationUrl: '',
      topics: ['Java', 'OOP', 'Core Programming'],
    },
    {
      id: 'aws-cloud',
      title: 'Cloud Architect Training',
      issuer: 'AWS Academy',
      category: 'Cloud Training',
      description:
        'Foundational cloud architecture concepts, scalable infrastructure patterns, and core cloud services.',
      verificationUrl: '',
      topics: ['Cloud Architecture', 'AWS Fundamentals', 'Scalability'],
    },
    {
      id: 'tech-workshops',
      title: 'Technical Workshops',
      issuer: 'Novitech · Pantech AI · Naukri',
      category: 'Workshops & Training',
      description:
        'Hands-on industry workshops and training exposure across emerging software, data, and hardware ecosystems.',
      verificationUrl: '',
      topics: ['Artificial Intelligence', 'Data Analytics', 'Python', 'IoT', 'Web Development'],
    },
  ] as CertificationItem[],

  trainingExposure: [
    'Artificial Intelligence',
    'Data Analytics',
    'Python',
    'IoT',
    'Web Development',
  ],

  certificationCategories: [
    {
      id: 'professional-certifications',
      title: 'Professional Certifications',
      subtitle: 'Proctored academic & cloud architecture credentials',
      items: [
        {
          id: 'nptel-java-elite',
          title: 'Programming in Java',
          issuer: 'NPTEL – IIT Kharagpur',
          organizationLabel: 'Issuer',
          certificateType: 'Elite',
          dateLabel: 'Duration',
          dateValue: 'July–October 2026',
          duration: '12 weeks · 4 Recommended Credits',
          certificateIdLabel: 'Roll Number',
          certificateId: 'NPTEL26CS153S1258600241',
          metaRows: [
            { label: 'Consolidated Score', value: '90%' },
            { label: 'Online Assignments', value: '25/25' },
            { label: 'Proctored Exam', value: '64.5/75' },
            { label: 'Course Duration', value: '12 weeks (4 Credits)' },
          ],
          fileUrl: '/certificates/nptel-java.pdf',
          fileType: 'pdf',
          verificationNote:
            'Official verification available via the QR code on the NPTEL certificate PDF (Roll No: NPTEL26CS153S1258600241).',
        },
        {
          id: 'aws-cloud-architecting',
          title: 'AWS Academy Graduate – AWS Academy Cloud Architecting',
          issuer: 'AWS Academy',
          organizationLabel: 'Issuer',
          certificateType: 'Certificate of Completion',
          dateLabel: 'Issue Date',
          dateValue: '08 February 2025',
          duration: '60 hours',
          metaRows: [
            { label: 'Course Hours', value: '60 hours' },
            { label: 'Issued On', value: '08 February 2025' },
          ],
          fileUrl: '/certificates/aws-cloud-architecting.pdf',
          fileType: 'pdf',
          verificationUrl: 'https://www.credly.com/go/4kXatSru',
          verificationLabel: 'Verify on Credly',
        },
      ],
    },
    {
      id: 'technical-courses',
      title: 'Technical Courses',
      subtitle: 'Structured skill-building coursework',
      items: [
        {
          id: 'great-learning-python',
          title: 'Python Fundamentals for Beginners',
          issuer: 'Great Learning',
          organizationLabel: 'Issuer',
          certificateType: 'Certificate of Completion',
          dateLabel: 'Completion Date',
          dateValue: '28 August 2025',
          metaRows: [{ label: 'Completed On', value: '28 August 2025' }],
          fileUrl: '/certificates/python-fundamentals-great-learning.pdf',
          fileType: 'pdf',
          verificationUrl: 'https://www.mygreatlearning.com/certificate/OLBSXNLN',
          verificationLabel: 'Verify Certificate',
        },
      ],
    },
    {
      id: 'workshops-masterclasses',
      title: 'Workshops & Masterclasses',
      subtitle: 'Intensive domain masterclasses and practical sessions',
      items: [
        {
          id: 'pantech-ai-masterclass',
          title: '30 Days Masterclass in Artificial Intelligence (Tamil)',
          issuer: 'Pantech.ai & Warriors Way',
          organizationLabel: 'Organizer',
          certificateType: 'Certificate of Participation',
          dateLabel: 'Issue Date',
          dateValue: '14 October 2025',
          metaRows: [{ label: 'Issued On', value: '14 October 2025' }],
          fileUrl: '/certificates/ai-masterclass-2025.pdf',
          fileType: 'pdf',
          showPreview: true,
        },
      ],
    },
    {
      id: 'student-development-programs',
      title: 'Student Development Programs',
      subtitle: 'Hands-on student development training programs',
      items: [
        {
          id: 'reccsar-hands-on-python',
          title: 'Hands-on Python: Learn by Doing',
          issuer: 'Reccsar Pvt. Ltd.',
          organizationLabel: 'Organizer',
          certificateType: 'Certificate of Participation',
          dateLabel: 'Duration',
          dateValue: '01 September 2025 – 06 September 2025',
          certificateIdLabel: 'Certificate ID',
          certificateId: 'REC-20250001447',
          metaRows: [
            { label: 'Program', value: 'Online Student Development Program (SDP)' },
            { label: 'Duration', value: '01 Sep 2025 – 06 Sep 2025' },
          ],
          fileUrl: '/certificates/hands-on-python-reccsar.pdf',
          fileType: 'pdf',
        },
      ],
    },
  ] as CertificationCategoryGroup[],

  achievements: [
    {
      id: 'topper',
      title: 'School Class Topper',
      subtitle: 'Academic Excellence',
      description:
        'Recognized for top academic performance and consistent dedication to studies.',
      iconName: 'award',
    },
    {
      id: 'leader',
      title: 'Class Leader',
      subtitle: 'Student Coordination & Communication',
      description:
        'Facilitated clear communication between faculty and peers while organizing student activities.',
      iconName: 'users',
    },
    {
      id: 'ncc',
      title: 'NCC Cadet',
      subtitle: 'Discipline, Teamwork & Leadership',
      description:
        'Developed resilience, team spirit, time discipline, and leadership under structured training.',
      iconName: 'shield',
    },
  ] as AchievementItem[],
};
