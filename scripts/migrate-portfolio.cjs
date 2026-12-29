
const fs = require('fs');
const path = require('path');

const root = process.cwd();
const backupPath = path.join(root, 'portfolio-backup.json');
const imagesDir = path.join(root, 'public', 'images');
const outputPath = path.join(root, 'src', 'data', 'portfolio.ts');

if (!fs.existsSync(backupPath)) {
  throw new Error('portfolio-backup.json not found');
}

const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));

const projects = JSON.parse(backup.AG_portfolio_projects_v1 || '[]');
const certificates = JSON.parse(backup.AG_portfolio_certs_v1 || '[]');
const contact = JSON.parse(backup.AG_portfolio_contact_v1 || '{}');

fs.mkdirSync(imagesDir, { recursive: true });

function extractImage(data, filename) {
  if (!data || !data.startsWith('data:image/')) return data || '';

  const match = data.match(/^data:image\/(png|jpeg|jpg|webp);base64,(.+)$/);

  if (!match) {
    console.warn('Skipped unsupported image:', filename);
    return '';
  }

  const extension = match[1] === 'jpeg' ? 'jpg' : match[1];
  const finalName = `${filename}.${extension}`;

  fs.writeFileSync(
    path.join(imagesDir, finalName),
    Buffer.from(match[2], 'base64')
  );

  return `/images/${finalName}`;
}

function normalizeUrl(value) {
  if (!value) return '';
  const match = value.match(/^\[(https?:\/\/.+?)\]\((https?:\/\/.+?)\)$/);
  return match ? match[2] : value.trim();
}

const cleanProjects = projects.map((project, index) => ({
  ...project,
  id: project.id || `project-${index + 1}`,
  coverImage: extractImage(project.coverImage, `project-${index + 1}`),
  liveUrl: normalizeUrl(project.liveUrl),
  repoUrl: normalizeUrl(project.repoUrl),
}));

const cleanCertificates = certificates.map((certificate, index) => ({
  ...certificate,
  imageData: extractImage(certificate.imageData, `certificate-${index + 1}`),
  verifyUrl: normalizeUrl(certificate.verifyUrl),
}));

const cleanContact = {
  ...contact,
  githubUrl: normalizeUrl(contact.githubUrl),
  linkedinUrl: normalizeUrl(contact.linkedinUrl),
  xUrl: normalizeUrl(contact.xUrl),
  websiteUrl: normalizeUrl(contact.websiteUrl),
};

const output = `import type {
  ProjectItem,
  CertificateItem,
  ContactProfile,
} from '../types/portfolio';

export const PORTFOLIO_PROJECTS: ProjectItem[] = ${JSON.stringify(cleanProjects, null, 2)};

export const PORTFOLIO_CERTIFICATES: CertificateItem[] = ${JSON.stringify(cleanCertificates, null, 2)};

export const PORTFOLIO_CONTACT: ContactProfile = ${JSON.stringify(cleanContact, null, 2)};
`;

fs.writeFileSync(outputPath, output, 'utf8');

console.log('Migration files created successfully.');
console.log('Projects:', cleanProjects.length);
console.log('Certificates:', cleanCertificates.length);
console.log('Images extracted:', fs.readdirSync(imagesDir).length);
console.log('Output:', 'src/data/portfolio.ts');
