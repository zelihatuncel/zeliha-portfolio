import { translate } from './lang'
export const email = 'tuncelzeliha235@gmail.com'
export const github = 'https://github.com/zelihatuncel'
export const cv = './Zeliha_Tuncel_CV.pdf'
export const portrait = './portrait.png'

export const projects = translate([
  { image: 'aura', title: 'Aura Parfüm', year: '2026', field: 'Full-stack e-commerce',
    summary: 'Product filtering, shopping cart and a relational database for users, products and orders.',
    cover: './covers/aura.jpg', stack: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MS SQL Server'] },
  { image: 'ibb', title: 'IBB Wi-Fi Location Analysis', year: '2026', field: 'Data analysis',
    summary: 'Imported open data into SQL Server and analysed Wi-Fi locations with SQL queries.',
    cover: './covers/ibb.jpg', stack: ['SQL', 'SSMS'] },
  { image: 'vlan', title: 'Network Isolation', year: '2026', field: 'Networking',
    summary: 'Separated departments with VLANs and connected them using Router-on-a-Stick.',
    cover: './covers/network.jpg', stack: ['Cisco Packet Tracer', 'VLAN'] },
  { image: 'bash', title: 'System Report Automation', year: '2026', field: 'Linux scripting',
    summary: 'Bash scripts that collect hardware logs into a report and encrypt it with AES256.',
    cover: './covers/report.jpg', stack: ['Linux', 'Bash'] },
])

export const experience = [
  ['Workshop Volunteer', 'T3 Foundation · Deneyap Technology Workshops', 'Oct 2026 – Present',
    'Supporting the training of young technology students as a mentor and helping organise the workshops.'],
  ['IT and Technical Service Intern', 'Gaziosmanpaşa Municipality', 'Aug 2025 · 1 month',
    'Troubleshooting computer hardware and basic maintenance of network devices. Helped keep systems running by answering support requests from end users.'],
  ['Online Courses', 'Coursera', '2026',
    'Specialization and course certificates in web development and programming.',
    [
      ['Full-Stack Web Development · University of London', './certs/fullstack.png'],
      ['Programming for Everybody (Python) · University of Michigan', './certs/python.png'],
    ]],
]

export const background = translate({
  Skills: [
    ['Web', 'HTML, CSS, JavaScript, Node.js'],
    ['Data', 'MS SQL Server, SQL'],
    ['Network and systems', 'VLAN, Cisco Packet Tracer, Linux, Bash'],
    ['Programming', 'C, Python'],
  ],
  Education: [['Associate Degree · June 2026', 'İstinye University · Computer Technology and Programming']],
  Experience: [
    ['IT and Technical Service Intern', 'Gaziosmanpaşa Municipality · Aug 2025 · 1 month'],
    ['What I did', 'Hardware troubleshooting, network device maintenance and user support.'],
  ],
  Certificates: [
    ['Coursera', 'Full-Stack Web Development (London) · Python (Michigan)', [
      ['Full-Stack certificate', './certs/fullstack.png'],
      ['Python certificate', './certs/python.png'],
    ]],
    ['Udemy', 'IT Specialist · Linux A-Z · SQL Database'],
    ['BTK Akademi', 'C Programming Language'],
    ['Techcareer.net', 'Web Programming (HTML, CSS, JS)'],
    ['Koç University · Coursera', 'Effective Speaking'],
  ],
  Volunteering: [
    ['T3 Foundation · Oct 2026 – Present', 'Deneyap Technology Workshops'],
    ['Workshop Volunteer', 'Mentoring young technology students and helping organise the workshops.'],
  ],
})
