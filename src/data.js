// ✏️ Edit this file to update your portfolio content.

// Theme visitors see first: 'violet' | 'aurora' | 'terminal' | 'cloud' | 'sunset' | 'light'
// (visitors can switch with the 🎨 button; their choice is remembered)
export const defaultTheme = 'violet';

export const profile = {
  name: 'Mohammed Saifuddin',
  firstName: 'Saifuddin',
  roles: [
    'Associate Software Engineer',
    'AWS DevOps Engineer',
    'NetSuite Technical Developer',
    'React Developer',
    'Cloud & Automation Builder',
  ],
  location: 'Hyderabad, Telangana, India',
  email: 'saifuddin280400@gmail.com',
  phone: '+91-9866575786',
  github: 'https://github.com/mohammed-saifuddin',
  linkedin: 'https://www.linkedin.com/in/mohammed-saifuddin-34a4761a7',
  resume: '', // e.g. './Saifuddin_Resume.pdf' (put the file in /public)
  summary:
    'Associate Software Engineer with a strong grip on both development and AWS DevOps. On the development side, I build NetSuite customizations and self-service portals using SuiteScript 2.x, Suitelets and React. On the cloud side, I deploy scalable, secure applications on AWS (EC2, S3, RDS, VPC, IAM) and automate everything around them with Jenkins, GitHub Actions, Docker, Kubernetes, Terraform and Ansible, from CI/CD pipelines to infrastructure as code and monitoring.',
};

export const stats = [
  { value: '5', label: 'Projects: portals & cloud' },
  { value: '11+', label: 'AWS services used' },
  { value: '10+', label: 'DevOps tools' },
  { value: 'M.Tech', label: 'CSE, CBIT' },
];

export const skills = [
  {
    title: 'AWS Cloud',
    icon: '☁️',
    items: ['EC2', 'S3', 'VPC', 'IAM', 'RDS', 'Elastic Beanstalk', 'Lambda', 'CloudWatch', 'SNS', 'ECS', 'CloudFormation', 'Auto Scaling', 'ELB'],
  },
  {
    title: 'DevOps & IaC',
    icon: '🚀',
    items: ['Jenkins', 'GitHub Actions', 'Docker', 'Kubernetes', 'Terraform', 'Ansible', 'Maven', 'SonarQube', 'Prometheus', 'Grafana', 'Git/GitHub', 'Linux'],
  },
  {
    title: 'NetSuite Development',
    icon: '⚙️',
    items: ['Suitelets', 'SuiteScript 2.x', 'User Event', 'Client Scripts', 'Scheduled', 'Map/Reduce', 'RESTlets', 'Advanced PDF', 'SuiteFlow', 'Custom Records'],
  },
  {
    title: 'NetSuite Data & Config',
    icon: '🗄️',
    items: ['Saved Searches', 'SuiteQL', 'Custom Transactions', 'Fields & Forms', 'CSV Import', 'Roles & Permissions'],
  },
  {
    title: 'Integration',
    icon: '🔗',
    items: ['SuiteTalk SOAP/REST', 'RESTlets', 'JSON', 'OAuth', 'AWS Lambda', 'AWS S3'],
  },
  {
    title: 'Dev Tooling',
    icon: '🛠️',
    items: ['SuiteCloud SDF/SDK', 'Git', 'VS Code'],
  },
  {
    title: 'Front End & Languages',
    icon: '💻',
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'SQL', 'Python'],
  },
];

export const experience = [
  {
    role: 'Associate Engineer (NetSuite Technical)',
    company: 'Mindsuite Informatics Private Limited',
    period: 'Oct 2025 – Present',
    points: [
      'Provided NetSuite customization support for a client: built a custom transaction and added a button on Inventory Adjustment that creates a reverse inventory adjustment on click.',
      'Created Stock In and Stock Out transactions and automated them with User Event and Client scripts; automated population of inventory details from line-item quantity.',
      'Worked on Advanced PDF templates and Sales Order / Purchase Order customizations; created reports with filters for business users.',
      'Built CI/CD pipelines with Jenkins, GitHub Actions and Docker to automate build, test and deployment.',
      'Worked hands-on with AWS IaaS, PaaS and SaaS services; managed infrastructure with Terraform and Ansible.',
      'Deployed and scaled containerized apps on Kubernetes, writing Dockerfiles for consistent environments.',
      'Automated monitoring and logging with Amazon CloudWatch.',
    ],
    tags: ['SuiteScript 2.x', 'React', 'AWS', 'Terraform', 'Docker', 'Kubernetes', 'Jenkins', 'GitHub Actions'],
  },
];

export const projects = [
  {
    title: 'Highly Available Website on AWS',
    stack: ['Terraform', 'EC2', 'VPC', 'RDS', 'ASG', 'ELB'],
    accent: '#ff9900',
    emoji: '☁️',
    description:
      'A highly available, auto-scaling web deployment on AWS, fully provisioned as code with Terraform.',
    points: [
      'EC2 instances across multiple Availability Zones inside a custom VPC.',
      'Auto Scaling Groups and an Elastic Load Balancer handle traffic distribution and scale with demand.',
      'Amazon RDS (MySQL/PostgreSQL) configured for high availability.',
    ],
    github: '',
    live: '',
  },
  {
    title: 'CI/CD Pipeline Automation',
    stack: ['Jenkins', 'GitHub Actions', 'Docker', 'Git'],
    accent: '#28c840',
    emoji: '🔁',
    description:
      'An end-to-end CI/CD pipeline that automates the build, test and deploy phases of an application.',
    points: [
      'Jenkins and GitHub Actions workflows triggered by pushes and pull requests.',
      'Application containerized with Docker for consistency across stages.',
    ],
    github: '',
    live: '',
  },
  {
    title: 'Project Management Portal',
    stack: ['NetSuite', 'Suitelet', 'React', 'Saved Searches'],
    accent: '#7c5cff',
    emoji: '📋',
    description:
      'A Jira-style project tracking portal inside NetSuite, with Suitelets for server-side logic and a React front end.',
    points: [
      'Project data stored in custom records; saved searches power the filtered dashboard.',
      'Login and password reset against NetSuite employee records.',
      'Automatic status cascade: leaving "Not Started" moves all related items to "Kickoff".',
      'Auto-refreshing dashboard with auto-populated fields.',
    ],
    github: '',
    live: '',
  },
  {
    title: 'Vendor Portal',
    stack: ['NetSuite', 'Suitelet', 'React', 'OTP Auth'],
    accent: '#00d4ff',
    emoji: '🏭',
    description:
      'A self-service portal giving vendors a live overview of their purchase orders.',
    points: [
      'Purchase order data served through saved searches.',
      'OTP-based login backed by a NetSuite custom record.',
    ],
    github: '',
    live: '',
  },
  {
    title: 'Customer Portal',
    stack: ['NetSuite', 'Suitelet', 'React', 'OTP Auth'],
    accent: '#ff4d9d',
    emoji: '🛒',
    description:
      'A self-service portal giving customers a live overview of their sales orders.',
    points: [
      'Sales order data served through saved searches.',
      'OTP-based login backed by a NetSuite custom record.',
    ],
    github: '',
    live: '',
  },
];

export const courses = [
  {
    title: 'AWS and DevOps',
    provider: 'Full Stack Academy',
    icon: '☁️',
    link: '',
  },
  {
    title: 'Linux',
    provider: 'Certification',
    icon: '🐧',
    link: '',
  },
];

export const education = [
  {
    degree: 'M.Tech, Computer Science & Engineering',
    school: 'Chaitanya Bharathi Institute of Technology',
    period: 'Oct 2023 – Jul 2025',
  },
  {
    degree: 'B.Tech, Information Technology',
    school: 'Lords Institute of Engineering and Technology',
    period: 'Aug 2018 – Aug 2022',
  },
  {
    degree: 'Intermediate',
    school: 'Narayana Junior College',
    period: 'Jun 2016 – Mar 2018',
  },
];
