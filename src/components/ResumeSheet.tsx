import React from 'react';
import type { ResumeDocumentData } from '../utils/resumeData';
import type { ResumeLayoutProfile } from '../utils/resumePdf';

export const DEFAULT_RESUME_PROFILE: ResumeLayoutProfile = {
  namePt: 19.5,
  titlePt: 10.2,
  contactPt: 8.6,
  headingPt: 10.2,
  bodyPt: 9.2,
  lineSpacing: 1.05,
  marginXMm: 13,
  marginYMm: 12.5,
  sectionTopGapPt: 5.5,
  headingBottomGapPt: 8,
  itemGapPt: 2,
  compactProjectBullets: true,
  compactCertLines: true,
  compactAchievements: false,
};

const formatFeaturesInline = (features: string[]) => {
  const cleaned = features
    .map((f) => f.trim().replace(/\.$/, ''))
    .filter(Boolean);
  return `Key Features: ${cleaned.join(', ')}.`;
};

interface ResumeSheetProps {
  resume: ResumeDocumentData;
  profile: ResumeLayoutProfile;
}

/**
 * Single-column A4 white-paper ATS resume view synchronized with resumePdf.ts.
 */
export const ResumeSheet: React.FC<ResumeSheetProps> = ({ resume, profile }) => {
  return (
    <article
      aria-label="ATS Resume Document Preview"
      style={{
        fontFamily: 'Helvetica, Arial, sans-serif',
        padding: `${profile.marginYMm}mm ${profile.marginXMm}mm`,
        lineHeight: profile.lineSpacing,
      }}
      className="mx-auto w-full max-w-[794px] min-h-[297mm] bg-white text-black shadow-xl rounded-sm"
    >
      {/* 1. Header */}
      <header className="border-b border-[#B4BECC] pb-2">
        <h1
          style={{ fontSize: `${profile.namePt}pt` }}
          className="font-bold tracking-tight text-[#0F2942] uppercase leading-tight"
        >
          {resume.fullName}
        </h1>
        <p
          style={{ fontSize: `${profile.titlePt}pt` }}
          className="mt-0.5 font-bold text-black"
        >
          {resume.title}
        </p>
        <p style={{ fontSize: `${profile.contactPt}pt` }} className="mt-1 text-black">
          <a href={resume.phoneHref} className="text-[#173F8F] hover:underline">
            {resume.phoneDisplay}
          </a>
          <span>{'  |  '}</span>
          <a href={resume.emailHref} className="text-[#173F8F] hover:underline">
            {resume.email}
          </a>
          <span>{`  |  ${resume.location}`}</span>
        </p>
        {(resume.linkedinUrl || resume.githubUrl) && (
          <p style={{ fontSize: `${profile.contactPt}pt` }} className="mt-0.5 text-black">
            {resume.linkedinUrl && (
              <a
                href={resume.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#173F8F] hover:underline"
              >
                LinkedIn: {resume.linkedinDisplay}
              </a>
            )}
            {resume.linkedinUrl && resume.githubUrl && <span>{'  |  '}</span>}
            {resume.githubUrl && (
              <a
                href={resume.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#173F8F] hover:underline"
              >
                GitHub: {resume.githubDisplay}
              </a>
            )}
          </p>
        )}
      </header>

      {/* 2. Professional Summary */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Professional Summary
        </h2>
        <p style={{ fontSize: `${profile.bodyPt}pt` }}>{resume.summaryText}</p>
      </section>

      {/* 3. Technical Skills */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Technical Skills
        </h2>
        <div style={{ fontSize: `${profile.bodyPt}pt` }} className="space-y-0.5">
          {resume.skillGroups.map((group) => (
            <p key={group.category}>
              <span className="font-bold">{group.category}: </span>
              <span>{group.items.join(', ')}</span>
            </p>
          ))}
        </div>
      </section>

      {/* 4. Internship Experience */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Internship Experience
        </h2>
        <div style={{ fontSize: `${profile.bodyPt}pt` }} className="space-y-1">
          {resume.experience.map((exp) => (
            <div key={exp.role}>
              <h3 className="font-bold text-[#0F2942]">
                {exp.role} | {exp.companyLine} | {exp.durationLine}
              </h3>
              <ul className="list-disc pl-4 space-y-0.5">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Projects */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Projects
        </h2>
        <div style={{ fontSize: `${profile.bodyPt}pt` }} className="space-y-1.5">
          {resume.projects.map((proj) => (
            <div key={proj.name}>
              <h3 className="font-bold text-[#0F2942]">
                {proj.name} ({proj.status}) | Tech: {proj.technologies.join(', ')}
              </h3>
              <p className="pl-2">{proj.description}</p>
              {profile.compactProjectBullets ? (
                <ul className="list-disc pl-4">
                  <li>{formatFeaturesInline(proj.bullets)}</li>
                </ul>
              ) : (
                <ul className="list-disc pl-4 space-y-0.5">
                  {proj.bullets.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              )}
              {(proj.liveDemoUrl || proj.githubUrl) && (
                <p style={{ fontSize: `${profile.contactPt}pt` }} className="pl-4">
                  {proj.liveDemoUrl && (
                    <a
                      href={proj.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#173F8F] hover:underline mr-3"
                    >
                      Live Demo
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#173F8F] hover:underline"
                    >
                      GitHub Repository
                    </a>
                  )}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 6. Education */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Education
        </h2>
        <div style={{ fontSize: `${profile.bodyPt}pt` }} className="space-y-1">
          {resume.education.map((edu) => (
            <div key={edu.degree}>
              <h3 className="font-bold text-[#0F2942]">
                {edu.degree} | {edu.score}
              </h3>
              <p className="pl-2">
                {edu.institution} | {edu.period}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Certifications & Training */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Certifications &amp; Training
        </h2>
        <div style={{ fontSize: `${profile.bodyPt}pt` }} className="space-y-0.5">
          {profile.compactCertLines ? (
            <ul className="list-disc pl-4 space-y-0.5">
              {resume.certifications.map((cert) => (
                <li key={cert.title}>
                  {cert.title} - {cert.issuer} ({cert.topics.join(', ')})
                  {cert.verificationUrl && (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-2 text-[#173F8F] hover:underline"
                    >
                      Verify
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            resume.certifications.map((cert) => (
              <p key={cert.title}>
                <span className="font-bold">
                  {cert.title} - {cert.issuer}:{' '}
                </span>
                <span>{cert.details}</span>
                {cert.verificationUrl && (
                  <a
                    href={cert.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 text-[#173F8F] hover:underline"
                  >
                    Verify
                  </a>
                )}
              </p>
            ))
          )}
          {resume.trainingExposure.length > 0 && (
            <p>
              <span className="font-bold">Training Exposure: </span>
              <span>{resume.trainingExposure.join(', ')}</span>
            </p>
          )}
        </div>
      </section>

      {/* 8. Achievements & Leadership */}
      <section style={{ marginTop: `${profile.sectionTopGapPt}pt` }}>
        <h2
          style={{ fontSize: `${profile.headingPt}pt` }}
          className="font-bold uppercase tracking-wide text-[#0F2942] border-b border-[#0F2942] pb-0.5 mb-1.5"
        >
          Achievements &amp; Leadership
        </h2>
        <ul
          style={{ fontSize: `${profile.bodyPt}pt` }}
          className="list-disc pl-4 space-y-0.5"
        >
          {resume.achievements.map((ach) => (
            <li key={ach.title}>
              {profile.compactAchievements
                ? `${ach.title} - ${ach.subtitle}`
                : `${ach.title} (${ach.subtitle}): ${ach.description}`}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
};
