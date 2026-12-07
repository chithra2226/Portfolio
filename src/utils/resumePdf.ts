import { jsPDF } from 'jspdf';
import { buildResumeData, type ResumeDocumentData } from './resumeData';

const NAVY: [number, number, number] = [15, 41, 66];
const BLACK: [number, number, number] = [0, 0, 0];
const LINK_NAVY: [number, number, number] = [23, 63, 143];
const RULE_GRAY: [number, number, number] = [180, 190, 204];

export interface ResumeLayoutProfile {
  namePt: number;
  titlePt: number;
  contactPt: number;
  headingPt: number;
  bodyPt: number;
  lineSpacing: number;
  marginXMm: number;
  marginYMm: number;
  sectionTopGapPt: number;
  headingBottomGapPt: number;
  itemGapPt: number;
  compactProjectBullets: boolean;
  compactCertLines: boolean;
  compactAchievements: boolean;
}

/**
 * Ordered layout tiers strictly respecting the user's typography & margin bounds:
 * Name 19-21pt | Title 10-11pt | Headings 10-11pt | Body 9-10pt | Contact 8-9pt
 * Margins 12-15mm | Line spacing 1.0-1.1.
 * Spacing and wording conciseness are optimized first before reducing font sizes.
 */
const LAYOUT_TIERS: ResumeLayoutProfile[] = [
  {
    namePt: 20,
    titlePt: 10.5,
    contactPt: 8.8,
    headingPt: 10.5,
    bodyPt: 9.4,
    lineSpacing: 1.08,
    marginXMm: 14,
    marginYMm: 13.5,
    sectionTopGapPt: 7,
    headingBottomGapPt: 9,
    itemGapPt: 3.5,
    compactProjectBullets: false,
    compactCertLines: false,
    compactAchievements: false,
  },
  {
    namePt: 20,
    titlePt: 10.5,
    contactPt: 8.8,
    headingPt: 10.5,
    bodyPt: 9.4,
    lineSpacing: 1.06,
    marginXMm: 13.5,
    marginYMm: 13,
    sectionTopGapPt: 6,
    headingBottomGapPt: 8.5,
    itemGapPt: 2.5,
    compactProjectBullets: true,
    compactCertLines: false,
    compactAchievements: false,
  },
  {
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
  },
  {
    namePt: 19,
    titlePt: 10,
    contactPt: 8.5,
    headingPt: 10,
    bodyPt: 9.0,
    lineSpacing: 1.03,
    marginXMm: 12.5,
    marginYMm: 12,
    sectionTopGapPt: 4.5,
    headingBottomGapPt: 7.5,
    itemGapPt: 1.8,
    compactProjectBullets: true,
    compactCertLines: true,
    compactAchievements: true,
  },
];

const MM_TO_PT = 72 / 25.4;

/**
 * Normalizes punctuation into WinAnsi-safe ASCII characters so PDF text
 * extraction and ATS parsers never encounter garbled glyphs.
 */
export function sanitizePdfText(text: string): string {
  return text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/\u2022/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

export function formatProjectFeatureLine(features: string[]): string {
  const cleaned = features
    .map((f) => f.trim().replace(/\.$/, ''))
    .filter(Boolean);
  return `Key Features: ${cleaned.join(', ')}.`;
}

function renderResumeWithProfile(
  data: ResumeDocumentData,
  profile: ResumeLayoutProfile,
  dryRun: boolean
): { doc: jsPDF; finalY: number; maxY: number } {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4', // 210mm x 297mm (595.28pt x 841.89pt)
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = profile.marginXMm * MM_TO_PT;
  const marginY = profile.marginYMm * MM_TO_PT;
  const contentWidth = pageWidth - marginX * 2;
  const maxY = pageHeight - marginY;
  const lineH = profile.bodyPt * profile.lineSpacing;

  let y = marginY;

  if (!dryRun) {
    // Explicit solid white page background
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');

    doc.setProperties({
      title: `${data.fullName} - ATS Resume`,
      subject: data.title,
      author: data.fullName,
      keywords: 'Software Developer, Java, React, Flutter, ATS Resume',
      creator: 'Portfolio Dynamic ATS Resume Generator',
    });
  }

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    style: 'normal' | 'bold' | 'italic',
    size: number,
    color: [number, number, number]
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    if (!dryRun) {
      doc.setTextColor(...color);
      doc.text(text, x, yPos);
    }
  };

  const drawSectionHeading = (title: string) => {
    y += profile.sectionTopGapPt;
    const clean = sanitizePdfText(title.toUpperCase());
    drawText(clean, marginX, y, 'bold', profile.headingPt, NAVY);
    y += 3;
    if (!dryRun) {
      doc.setDrawColor(...NAVY);
      doc.setLineWidth(0.85);
      doc.line(marginX, y, pageWidth - marginX, y);
    }
    y += profile.headingBottomGapPt;
  };

  const drawWrappedText = (
    text: string,
    style: 'normal' | 'bold' | 'italic' = 'normal',
    size = profile.bodyPt,
    color: [number, number, number] = BLACK,
    indent = 0
  ) => {
    doc.setFont('helvetica', style);
    doc.setFontSize(size);
    const lines: string[] = doc.splitTextToSize(
      sanitizePdfText(text),
      contentWidth - indent
    );
    const step = size * profile.lineSpacing;
    for (const line of lines) {
      if (!dryRun) {
        doc.setTextColor(...color);
        doc.text(line, marginX + indent, y);
      }
      y += step;
    }
  };

  const drawBullet = (text: string, indent = 8) => {
    const textIndent = indent + 8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(profile.bodyPt);
    const lines: string[] = doc.splitTextToSize(
      sanitizePdfText(text),
      contentWidth - textIndent
    );
    lines.forEach((line, idx) => {
      if (!dryRun) {
        doc.setTextColor(...BLACK);
        if (idx === 0) {
          doc.text('-', marginX + indent, y);
        }
        doc.text(line, marginX + textIndent, y);
      }
      y += lineH;
    });
  };

  const drawInlineBoldThenNormal = (boldPrefix: string, restText: string) => {
    const cleanPrefix = sanitizePdfText(boldPrefix);
    const cleanRest = sanitizePdfText(restText);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(profile.bodyPt);
    const prefixW = doc.getTextWidth(cleanPrefix);

    doc.setFont('helvetica', 'normal');
    const combinedLines: string[] = doc.splitTextToSize(
      `${cleanPrefix}${cleanRest}`,
      contentWidth
    );

    if (combinedLines.length === 1) {
      drawText(cleanPrefix, marginX, y, 'bold', profile.bodyPt, BLACK);
      drawText(cleanRest, marginX + prefixW, y, 'normal', profile.bodyPt, BLACK);
      y += lineH;
      return;
    }

    drawText(cleanPrefix, marginX, y, 'bold', profile.bodyPt, BLACK);
    y += lineH;
    drawWrappedText(cleanRest, 'normal', profile.bodyPt, BLACK, 10);
  };

  // 1. HEADER (Name 19-21pt, Title 10-11pt, Contact 8-9pt)
  drawText(
    sanitizePdfText(data.fullName.toUpperCase()),
    marginX,
    y + profile.namePt * 0.45,
    'bold',
    profile.namePt,
    NAVY
  );
  y += profile.namePt * 0.45 + profile.titlePt * 1.15;

  drawText(
    sanitizePdfText(data.title),
    marginX,
    y,
    'bold',
    profile.titlePt,
    BLACK
  );
  y += profile.contactPt * 1.35;

  // Contact Line 1: Phone | Email | Location
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(profile.contactPt);
  let cursorX = marginX;

  const appendContactPlain = (txt: string) => {
    const clean = sanitizePdfText(txt);
    if (!dryRun) {
      doc.setTextColor(...BLACK);
      doc.text(clean, cursorX, y);
    }
    cursorX += doc.getTextWidth(clean);
  };

  const appendContactLink = (label: string, url: string) => {
    const clean = sanitizePdfText(label);
    const w = doc.getTextWidth(clean);
    if (cursorX + w > pageWidth - marginX) {
      y += profile.contactPt * 1.25;
      cursorX = marginX;
    }
    if (!dryRun) {
      doc.setTextColor(...LINK_NAVY);
      doc.textWithLink(clean, cursorX, y, { url });
    }
    cursorX += w;
  };

  appendContactLink(data.phoneDisplay, data.phoneHref);
  appendContactPlain('  |  ');
  appendContactLink(data.email, data.emailHref);
  appendContactPlain(`  |  ${data.location}`);
  y += profile.contactPt * 1.3;

  // Contact Line 2: LinkedIn | GitHub
  cursorX = marginX;
  if (data.linkedinUrl) {
    appendContactLink(`LinkedIn: ${data.linkedinDisplay}`, data.linkedinUrl);
    if (data.githubUrl) {
      appendContactPlain('  |  ');
    }
  }
  if (data.githubUrl) {
    appendContactLink(`GitHub: ${data.githubDisplay}`, data.githubUrl);
  }
  y += 6;

  if (!dryRun) {
    doc.setDrawColor(...RULE_GRAY);
    doc.setLineWidth(0.6);
    doc.line(marginX, y, pageWidth - marginX, y);
  }
  y += 3;

  // 2. PROFESSIONAL SUMMARY
  drawSectionHeading('Professional Summary');
  drawWrappedText(data.summaryText, 'normal', profile.bodyPt, BLACK);

  // 3. TECHNICAL SKILLS
  drawSectionHeading('Technical Skills');
  for (const group of data.skillGroups) {
    drawInlineBoldThenNormal(`${group.category}: `, group.items.join(', '));
  }

  // 4. INTERNSHIP EXPERIENCE
  drawSectionHeading('Internship Experience');
  for (const exp of data.experience) {
    drawWrappedText(
      `${exp.role} | ${exp.companyLine} | ${exp.durationLine}`,
      'bold',
      profile.bodyPt,
      NAVY
    );
    for (const bullet of exp.bullets) {
      drawBullet(bullet);
    }
    y += profile.itemGapPt;
  }

  // 5. PROJECTS
  drawSectionHeading('Projects');
  for (const proj of data.projects) {
    drawWrappedText(
      `${proj.name} (${proj.status}) | Tech: ${proj.technologies.join(', ')}`,
      'bold',
      profile.bodyPt,
      NAVY
    );
    drawWrappedText(proj.description, 'normal', profile.bodyPt, BLACK, 8);

    if (profile.compactProjectBullets) {
      drawBullet(formatProjectFeatureLine(proj.bullets));
    } else {
      for (const feat of proj.bullets) {
        drawBullet(feat);
      }
    }

    if (proj.liveDemoUrl || proj.githubUrl) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(profile.contactPt);
      let linkX = marginX + 16;
      if (proj.liveDemoUrl) {
        const lbl = 'Live Demo';
        if (!dryRun) {
          doc.setTextColor(...LINK_NAVY);
          doc.textWithLink(lbl, linkX, y, { url: proj.liveDemoUrl });
        }
        linkX += doc.getTextWidth(lbl) + 12;
      }
      if (proj.githubUrl) {
        const lbl = 'GitHub Repository';
        if (!dryRun) {
          doc.setTextColor(...LINK_NAVY);
          doc.textWithLink(lbl, linkX, y, { url: proj.githubUrl });
        }
      }
      y += profile.contactPt * 1.2;
    }

    y += profile.itemGapPt;
  }

  // 6. EDUCATION
  drawSectionHeading('Education');
  for (const edu of data.education) {
    drawWrappedText(
      `${edu.degree} | ${edu.score}`,
      'bold',
      profile.bodyPt,
      NAVY
    );
    drawWrappedText(
      `${edu.institution} | ${edu.period}`,
      'normal',
      profile.bodyPt,
      BLACK,
      8
    );
    y += profile.itemGapPt * 0.6;
  }

  // 7. CERTIFICATIONS & TRAINING
  drawSectionHeading('Certifications & Training');
  for (const cert of data.certifications) {
    if (profile.compactCertLines) {
      drawBullet(`${cert.title} - ${cert.issuer} (${cert.topics.join(', ')})`);
    } else {
      drawInlineBoldThenNormal(`${cert.title} - ${cert.issuer}: `, cert.details);
    }
    if (cert.verificationUrl) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(profile.contactPt);
      if (!dryRun) {
        doc.setTextColor(...LINK_NAVY);
        doc.textWithLink('Verify Certificate', marginX + 16, y, {
          url: cert.verificationUrl,
        });
      }
      y += profile.contactPt * 1.15;
    }
  }
  if (data.trainingExposure.length > 0) {
    drawInlineBoldThenNormal(
      'Training Exposure: ',
      data.trainingExposure.join(', ')
    );
  }

  // 8. ACHIEVEMENTS & LEADERSHIP
  drawSectionHeading('Achievements & Leadership');
  for (const ach of data.achievements) {
    if (profile.compactAchievements) {
      drawBullet(`${ach.title} - ${ach.subtitle}`);
    } else {
      drawBullet(`${ach.title} (${ach.subtitle}): ${ach.description}`);
    }
  }

  return { doc, finalY: y, maxY };
}

/**
 * Selects the optimal layout profile whose measured height fits strictly
 * within a single A4 portrait page (without shrinking below readable ATS minimums).
 */
export function selectSinglePageLayout(
  data: ResumeDocumentData = buildResumeData()
): ResumeLayoutProfile {
  for (const profile of LAYOUT_TIERS) {
    const { finalY, maxY } = renderResumeWithProfile(data, profile, true);
    if (finalY <= maxY) {
      return profile;
    }
  }
  return LAYOUT_TIERS[LAYOUT_TIERS.length - 1];
}

export function createResumePdf(
  data: ResumeDocumentData = buildResumeData()
): { doc: jsPDF; profile: ResumeLayoutProfile; finalY: number; maxY: number } {
  const profile = selectSinglePageLayout(data);
  const rendered = renderResumeWithProfile(data, profile, false);
  return { ...rendered, profile };
}

export function generateAndDownloadResumePdf(): string {
  const data = buildResumeData();
  const { doc } = createResumePdf(data);
  doc.save(data.filename);
  return data.filename;
}
