import type { PortfolioConfig } from '@/src/types/portfolio';

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Edit this single file to update your personal details, links, projects,
 * experience, and education.
 *
 * Guidelines:
 * - Leave optional URLs (githubUrl, liveDemoUrl, linkedinUrl)
 *   as empty strings ('') until you have real, verified links.
 * - Optional environment variables (in .env or Vercel):
 *   - VITE_GITHUB_USERNAME
 *   - VITE_EMAILJS_SERVICE_ID
 *   - VITE_EMAILJS_TEMPLATE_ID
 *   - VITE_EMAILJS_PUBLIC_KEY
 */

const envGithubUsername =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_GITHUB_USERNAME
    ? String(import.meta.env.VITE_GITHUB_USERNAME).trim()
    : '';

const configuredGithubUsername = envGithubUsername || 'shivadesiddhesh2122-sudo';

export const portfolioConfig: PortfolioConfig = {
  brandLogo: 'SIDDHESH.',
  fullName: 'Siddhesh Sunil Shivade',
  shortName: 'Siddhesh Shivade',
  headline: "Hi, I'm Siddhesh Shivade.",
  subheading: 'Computer Engineer | Data Analyst | Software Developer',
  availabilityLabel: 'Open to Internship & Entry-Level Opportunities',
  heroIntro:
    'I transform data into meaningful insights and build technology-driven solutions through programming, analytics, and software development.',
  rotatingRoles: [
    'Data Analytics',
    'Python Development',
    'Software Engineering',
    'Business Intelligence',
    'Full Stack Development',
  ],
  location: 'Maharashtra, India',

  contact: {
    email: 'shivade.siddhesh2122@gmail.com',
  },

  social: {
    // Replace '' with your actual GitHub username, e.g. 'siddhesh-shivade'
    githubUsername: configuredGithubUsername,
    // Replace '' with your full GitHub URL if different from https://github.com/<username>
    githubUrl: configuredGithubUsername
      ? `https://github.com/${configuredGithubUsername}`
      : '',
    manualRepositories: [
      {
        name: 'Airline-Data-Analysis',
        description:
          'Exploratory Data Analysis (EDA) using Python, Pandas, NumPy, Matplotlib, and Seaborn across 300,153 airline flight records.',
        language: 'Python',
        url: 'https://github.com/shivadesiddhesh2122-sudo/Airline-Data-Analysis',
      },
    ],
    // Replace '' with your real LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/siddhesh-shivade'
    linkedinUrl: 'https://www.linkedin.com/in/siddhesh-sunil-shivade-276b731b9/',
  },

  about: {
    paragraphs: [
      'My name is Siddhesh Sunil Shivade. I am a Computer Engineering graduate with a strong interest in Data Analytics, Business Intelligence, and Software Development.',
      'I have hands-on experience working with Python, SQL, Power BI, Microsoft Excel, and data analysis libraries. I enjoy transforming raw datasets into meaningful insights and building practical technology solutions.',
      'My technical interests include data analysis, application development, database management, automation, and modern software technologies.',
      'I am continuously improving my technical knowledge through practical projects and hands-on learning.',
    ],
    highlights: [
      {
        title: 'Computer Engineering Background',
        description:
          'Grounded in computer science fundamentals, algorithms, database systems, and software engineering principles.',
      },
      {
        title: 'Data Analysis & EDA',
        description:
          'Hands-on project experience in end-to-end data cleaning, preprocessing, exploratory analysis, and reporting.',
      },
      {
        title: 'Python & SQL',
        description:
          'Writing clean Python scripts for analysis and structured SQL queries using joins, subqueries, and CTEs.',
      },
      {
        title: 'Data Visualization',
        description:
          'Building readable charts and KPI-focused dashboards using Power BI, Tableau, Matplotlib, Seaborn, and Excel.',
      },
      {
        title: 'Software Development',
        description:
          'Designing relational schemas, application workflows, and maintainable codebases with Git version control.',
      },
      {
        title: 'Analytical Problem Solving',
        description:
          'Approaching messy datasets and engineering challenges methodically to validate data and uncover trends.',
      },
    ],
  },

  skillGroups: [
    {
      id: 'analytics-bi',
      label: 'Data Analytics & Business Intelligence',
      summary:
        'Tools and analytical methodologies used to clean, validate, explore, and visualize structured datasets.',
    },
    {
      id: 'programming-dev',
      label: 'Programming & Software Development',
      summary:
        'Core programming languages, relational database systems, IDEs, and collaborative version control workflows.',
    },
  ],

  skillCategories: [
    {
      id: 'data-science-libraries',
      name: 'Data Science Libraries',
      group: 'analytics-bi',
      description: 'Array computation, dataframe manipulation, and statistical plotting in Python.',
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
    },
    {
      id: 'data-visualization',
      name: 'Data Visualization',
      group: 'analytics-bi',
      description: 'Interactive BI dashboards, spreadsheets, and executive KPI reporting.',
      skills: [
        'Power BI',
        'Tableau',
        'Microsoft Excel',
        'Dashboard Development',
        'KPI Reporting',
      ],
    },
    {
      id: 'data-handling',
      name: 'Data Handling',
      group: 'analytics-bi',
      description: 'End-to-end dataset preparation, quality validation, and exploratory investigation.',
      skills: [
        'Data Cleaning',
        'Data Preprocessing',
        'Data Transformation',
        'Handling Missing Values',
        'Exploratory Data Analysis (EDA)',
        'Data Validation',
      ],
    },
    {
      id: 'programming',
      name: 'Programming',
      group: 'programming-dev',
      description: 'Core languages for scripting, data pipelines, and relational querying.',
      skills: ['Python', 'SQL'],
    },
    {
      id: 'databases',
      name: 'Databases',
      group: 'programming-dev',
      description: 'Relational schema architecture, normalization, and query optimization.',
      skills: ['MySQL', 'SQL'],
    },
    {
      id: 'development-tools',
      name: 'Development Tools',
      group: 'programming-dev',
      description: 'Daily environments for notebooks, spreadsheets, code editing, and DB design.',
      skills: [
        'Jupyter Notebook',
        'Google Sheets',
        'Visual Studio Code',
        'MySQL Workbench',
      ],
    },
    {
      id: 'version-control',
      name: 'Version Control',
      group: 'programming-dev',
      description: 'Branching, tracking changes, and collaborative code management.',
      skills: ['Git', 'GitHub'],
    },
  ],

  projects: [
    {
      id: 'airline-data-analysis',
      title: 'Airline Data Analysis',
      category: 'Data Analytics / Python',
      filterKey: 'analytics',
      technologies: [
        'Python',
        'Pandas',
        'NumPy',
        'Matplotlib',
        'Seaborn',
        'Jupyter Notebook',
      ],
      description:
        'An Exploratory Data Analysis (EDA) project using Python to analyze airline ticket pricing, booking patterns, route popularity, airline performance, flight duration, and travel trends across 300,153 flight records.',
      contributions: [
        'Analyzed 300,153 airline flight records.',
        'Compared Economy and Business class ticket prices.',
        'Analyzed airline-wise average ticket prices.',
        'Studied booking windows and ticket pricing patterns.',
        'Identified the busiest flight routes.',
        'Analyzed ticket prices based on the number of stops.',
        'Explored departure and arrival time patterns.',
        'Created data visualizations using Matplotlib and Seaborn.',
      ],
      visualType: 'airline-analytics',
      githubUrl: 'https://github.com/shivadesiddhesh2122-sudo/Airline-Data-Analysis',
      liveDemoUrl: '',
    },
    {
      id: 'airline-reservation-system',
      title: 'Airline Reservation System',
      category: 'Database & Software Development',
      filterKey: 'database',
      technologies: ['SQL', 'MySQL'],
      description:
        'Designed and developed a relational database system to manage airline operations, passenger records, bookings, payments, and seat allocation.',
      contributions: [
        'Designed a relational database.',
        'Implemented SQL JOINs.',
        'Used GROUP BY and HAVING.',
        'Implemented Subqueries and CTEs.',
        'Applied database normalization.',
        'Designed database relationships.',
        'Generated booking, occupancy, and revenue reports.',
      ],
      visualType: 'airline-database',
      // Add your real GitHub repository URL here when ready:
      githubUrl: '',
      // Add your live demo URL here if hosted:
      liveDemoUrl: '',
    },
  ],

  experience: [],

  education: [
    {
      id: 'be-computer-engineering',
      degree: 'Bachelor of Engineering (B.E.) in Computer Engineering',
      institution: 'Late G. N. Sapkal College of Engineering, Nashik',
      duration: '2021 – 2026',
      level: 'Undergraduate Degree',
    },
    {
      id: 'diploma-computer-engineering',
      degree: 'Diploma in Computer Engineering',
      institution: 'Sanjivani K.B.P. Polytechnic',
      duration: '2017 – 2021',
      level: 'Engineering Diploma',
    },
  ],
};
