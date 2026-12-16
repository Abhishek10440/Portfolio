import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const output = resolve('public/Abhishek_Gupta_CV.pdf')

const escapePdf = (value) => value
  .replaceAll('\\', '\\\\')
  .replaceAll('(', '\\(')
  .replaceAll(')', '\\)')

const text = (font, size, x, y, value) =>
  `BT /${font} ${size} Tf ${x} ${y} Td (${escapePdf(value)}) Tj ET`

const lines = [
  text('F2', 24, 54, 780, 'ABHISHEK GUPTA'),
  text('F1', 11, 54, 760, 'Frontend Developer | React Developer'),
  text('F1', 9, 54, 742, 'Mumbai, India | +91 98334 97153 | abhishekshah15137@gmail.com'),
  text('F1', 9, 54, 728, 'github.com/Abhishek10440 | linkedin.com/in/abhishek-gupta-932bb53a1'),

  text('F2', 13, 54, 694, 'PROFESSIONAL SUMMARY'),
  text('F1', 10, 54, 676, 'Frontend developer focused on building responsive, accessible, and performance-driven user interfaces.'),
  text('F1', 10, 54, 662, 'Experienced in React, Vite, REST APIs, UI implementation, and collaborative full-stack delivery.'),

  text('F2', 13, 54, 628, 'TECHNICAL SKILLS'),
  text('F2', 10, 54, 610, 'Frontend:'),
  text('F1', 10, 112, 610, 'HTML, CSS, JavaScript, React.js, Vite, Tailwind CSS, Bootstrap'),
  text('F2', 10, 54, 594, 'Backend:'),
  text('F1', 10, 112, 594, 'Node.js, Express.js'),
  text('F2', 10, 54, 578, 'Database:'),
  text('F1', 10, 112, 578, 'MongoDB, MySQL'),
  text('F2', 10, 54, 562, 'Tools:'),
  text('F1', 10, 112, 562, 'Git, GitHub, VS Code, Postman'),

  text('F2', 13, 54, 528, 'PROJECTS'),
  text('F2', 10, 54, 510, 'AI Chat Bot React'),
  text('F1', 9, 54, 496, 'Conversational chatbot experience built with React and AI-driven interactions.'),
  text('F2', 10, 54, 474, 'E-Commerce UI'),
  text('F1', 9, 54, 460, 'Responsive product browsing and cart experience using a REST API and modern UI patterns.'),
  text('F2', 10, 54, 438, 'GoDDell Store'),
  text('F1', 9, 54, 424, 'Retail storefront demo with filtering, product discovery, and reusable UI components.'),
  text('F2', 10, 54, 402, 'Healthcare AI Demonstrator'),
  text('F1', 9, 54, 388, 'Interactive explainable AI experience for healthcare-themed use cases.'),

  text('F2', 13, 54, 318, 'EDUCATION'),
  text('F2', 10, 54, 300, 'B.Sc. Computer Science | 2023 - 2026'),
  text('F1', 10, 54, 284, 'Focused on web development, software design, and application building.'),

  text('F2', 13, 54, 250, 'ACHIEVEMENTS'),
  text('F1', 10, 54, 232, '- Built and launched several polished frontend projects with practical business use cases.'),
  text('F1', 10, 54, 216, '- Continuously improving skills in React, UI performance, and modern web tooling.'),
]

const stream = `${lines.join('\n')}\n`
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}endstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
]

let pdf = '%PDF-1.4\n'
const offsets = [0]

objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf))
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`
})

const xrefOffset = Buffer.byteLength(pdf)
pdf += `xref\n0 ${objects.length + 1}\n`
pdf += '0000000000 65535 f \n'
offsets.slice(1).forEach((offset) => {
  pdf += `${String(offset).padStart(10, '0')} 00000 n \n`
})
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`

mkdirSync(dirname(output), { recursive: true })
writeFileSync(output, Buffer.from(pdf))
