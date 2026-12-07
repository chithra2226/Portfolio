import { isConfiguredUrl, portfolioData } from '../data/portfolioData';

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeExperienceItem {
  role: string;
  companyLine: string;
  durationLine: string;
  bullets: string[];
}

export interface ResumeProjectItem {
  name: string;
  status: string;
  technologies: string[];
  description: string;
  bullets: string[];
  liveDemoUrl?: string;
  githubUrl?: string;
}

export interface ResumeEducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface ResumeCertificationItem {
  title: string;
  issuer: string;
  details: string;
  topics: string[];
  verificationUrl?: string;
}

export interface ResumeAchievementItem {
  title: string;
  subtitle: string;
  description: string;
}

export interface ResumeDocumentData {
  filename: string;
  fullName: string;
  title: string;
  location: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  linkedinUrl: string;
  linkedinDisplay: string;
  githubUrl: string;
  githubDisplay: string;
  summaryText: string;
  skillGroups: ResumeSkillGroup[];
  experience: ResumeExperienceItem[];
  projects: ResumeProjectItem[];
  education: ResumeEducationItem[];
  certifications: ResumeCertificationItem[];
  trainingExposure: string[];
  achievements: ResumeAchievementItem[];
}

const stripProtocol = (url: string): string =>
  url.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/$/, '');

/**
 * Builds the canonical ATS-friendly resume model directly from portfolioData.ts.
 * Any update in portfolioData.ts automatically updates both Resume Preview and PDF output.
 */
export function buildResumeData(): ResumeDocumentData {
  const safeName = portfolioData.personal.name.trim().replace(/\s+/g, '_');
  const hasLinkedIn = isConfiguredUrl(portfolioData.linkedin);
  const hasGitHub = isConfiguredUrl(portfolioData.github);

  const summaryText = [
    ...portfolioData.about.paragraphs,
    `Career Goal: ${portfolioData.about.careerGoal}`,
  ]
    .map((p) => p.trim())
    .filter(Boolean)
    .join(' ');

  return {
    filename: `${safeName}_Resume.pdf`,
    fullName: portfolioData.personal.name,
    title: portfolioData.personal.headline,
    location: portfolioData.personal.location,
    phoneDisplay: portfolioData.phoneDisplay,
    phoneHref: `tel:${portfolioData.phone}`,
    email: portfolioData.email,
    emailHref: `mailto:${portfolioData.email}`,
    linkedinUrl: hasLinkedIn ? portfolioData.linkedin : '',
    linkedinDisplay: hasLinkedIn ? stripProtocol(portfolioData.linkedin) : '',
    githubUrl: hasGitHub ? portfolioData.github : '',
    githubDisplay: hasGitHub ? stripProtocol(portfolioData.github) : '',
    summaryText,
    skillGroups: portfolioData.skillCategories.map((cat) => ({
      category: cat.title,
      items: cat.skills.map((s) => s.name),
    })),
    experience: portfolioData.experience.map((exp) => ({
      role: exp.role,
      companyLine: `${exp.company}, ${exp.location}`,
      durationLine: `${exp.duration} (${exp.period})`,
      bullets: exp.highlights,
    })),
    projects: portfolioData.projects.map((proj) => ({
      name: proj.name,
      status: proj.status,
      technologies: proj.technologies,
      description: proj.description,
      bullets: proj.features,
      liveDemoUrl: isConfiguredUrl(proj.liveDemoUrl) ? proj.liveDemoUrl : undefined,
      githubUrl: isConfiguredUrl(proj.githubUrl) ? proj.githubUrl : undefined,
    })),
    education: portfolioData.education.map((edu) => ({
      degree: edu.degree,
      institution: edu.institution,
      period: edu.period,
      score: `${edu.scoreLabel}: ${edu.scoreValue}`,
    })),
    certifications: portfolioData.certifications.map((cert) => ({
      title: cert.title,
      issuer: cert.issuer,
      details: cert.description,
      topics: cert.topics,
      verificationUrl: isConfiguredUrl(cert.verificationUrl)
        ? cert.verificationUrl
        : undefined,
    })),
    trainingExposure: portfolioData.trainingExposure,
    achievements: portfolioData.achievements.map((ach) => ({
      title: ach.title,
      subtitle: ach.subtitle,
      description: ach.description,
    })),
  };
}
