/**
 * ============================================================================
 * ANSH TAYADE - PROJECTS CATALOG DATA SOURCE
 * ============================================================================
 * Contains Ansh's Business Analysis & Data Analytics case studies and
 * Python/AI engineering projects.
 * ============================================================================
 */

const projectsData = [
  {
    id: "food-delivery-cancellation-ba",
    title: "Food Delivery Cancellation BA Case Study",
    category: "ba",
    badge: "Business Analysis & BRD",
    description: "End-to-end business case for QuickBite targeting a reduction in post-payment order cancellations from 11% to 7.5% in six months (INR 26.75M annual benefit, ~5-month payback). Includes BRD, user stories with Given/When/Then criteria, RACI, AS-IS/TO-BE swimlane flows, and KPI roadmap.",
    technologies: [
      { name: "BRD & User Stories", url: "projects/food-delivery-cancellation/docs/01_Business_Requirements_Document.pdf" },
      { name: "AS-IS / TO-BE Flows", url: "projects/food-delivery-cancellation/" },
      { name: "Cost-Benefit Analysis", url: "projects/food-delivery-cancellation/" },
      { name: "RACI & KPIs", url: "projects/food-delivery-cancellation/docs/02_User_Stories_and_Acceptance_Criteria.pdf" }
    ],
    github: "https://github.com/anshtayade132-commits/food-delivery-cancellation-ba-case-study",
    liveUrl: "projects/food-delivery-cancellation/",
    liveLabel: "View Case Study",
    image: "assets/images/ba-food-delivery.svg?v=2.4",
    hasDemo: false,
    featured: true,
    highlights: [
      "Full Business Requirements Document (BRD) & stakeholder power/interest grid",
      "User stories with Given/When/Then acceptance criteria and MoSCoW priority",
      "AS-IS and TO-BE swimlane process models and 6-month KPI glide path"
    ]
  },
  {
    id: "sql-case-study-ecommerce-analytics",
    title: "E-Commerce SQL Case Study (ShopKart)",
    category: "ba",
    badge: "SQL Analytics & Unit Economics",
    description: "18 progressive business questions answered in SQL on a reproducible 6-table e-commerce SQLite database (6,000 customers, 7,749 orders, INR 15.5M revenue). Covers cohort retention, RFM segmentation, Pareto deciles, CAC/ROAS unit economics, and market basket lift.",
    technologies: [
      { name: "SQLite / SQL", url: "https://www.sqlite.org/" },
      { name: "CTEs & Window Functions", url: "projects/sql-case-study-ecommerce-analytics/" },
      { name: "RFM & Cohort Analysis", url: "projects/sql-case-study-ecommerce-analytics/" },
      { name: "Python", url: "https://www.python.org/" }
    ],
    github: "https://github.com/anshtayade132-commits/sql-case-study-ecommerce-analytics",
    liveUrl: "projects/sql-case-study-ecommerce-analytics/",
    liveLabel: "Open SQL Report",
    image: "assets/images/ba-sql-ecommerce.svg?v=2.4",
    hasDemo: false,
    featured: true,
    highlights: [
      "18 documented SQL queries from revenue trends to market basket lift (20.7x)",
      "Identified 57% COD cancellation driver and 1,041 inactive repeat customers",
      "Reproducible Python data pipeline and CSV/SQLite exports"
    ]
  },
  {
    id: "sales-performance-dashboard",
    title: "ShopKart Sales Performance Dashboard",
    category: "ba",
    badge: "Interactive BI Dashboard",
    description: "Interactive sales and profitability dashboard analysing INR 15.5M in revenue (+74% YoY in 2025), category margin erosion from Fashion returns (17%), regional mix, and Q4 seasonality. Built with Chart.js, SQLite exports, and Tableau/Power BI guides.",
    technologies: [
      { name: "Chart.js", url: "https://www.chartjs.org/" },
      { name: "SQLite", url: "https://www.sqlite.org/" },
      { name: "Power BI / Tableau Guide", url: "https://github.com/anshtayade132-commits/sales-performance-dashboard/blob/main/docs/tableau_powerbi_guide.md" },
      { name: "Python", url: "https://www.python.org/" }
    ],
    github: "https://github.com/anshtayade132-commits/sales-performance-dashboard",
    liveUrl: "projects/sales-performance-dashboard/",
    liveLabel: "Open Live Dashboard",
    image: "assets/images/ba-sales-dashboard.svg?v=2.4",
    hasDemo: false,
    featured: true,
    highlights: [
      "Interactive year, category, and city filters across revenue and gross profit",
      "Uncovered Electronics (5.6% margin) vs Fashion (40.6% margin before returns)",
      "Includes 12,630-row sales_fact.csv and step-by-step Power BI / Tableau guide"
    ]
  },
  {
    id: "customer-churn-analysis",
    title: "Telecom Customer Churn Analysis",
    category: "ba",
    badge: "Predictive Analytics & Retention ROI",
    description: "End-to-end telecom churn analysis quantifying ₹1.75M annual revenue at risk across 7,043 customers. Combines segment heatmaps, logistic regression (0.876 ROC-AUC), risk-tier scoring, and conservative financial ROI modelling for retention campaigns.",
    technologies: [
      { name: "Python", url: "https://www.python.org/" },
      { name: "pandas", url: "https://pandas.pydata.org/" },
      { name: "scikit-learn", url: "https://scikit-learn.org/" },
      { name: "Jupyter & Excel", url: "https://jupyter.org/" }
    ],
    github: "https://github.com/anshtayade132-commits/customer-churn-analysis",
    liveUrl: "projects/customer-churn-analysis/",
    liveLabel: "Open Analysis Report",
    image: "assets/images/ba-customer-churn.svg?v=2.5",
    hasDemo: false,
    featured: true,
    highlights: [
      "Top 20% scored customers capture 54.5% of churners (72% High-tier churn)",
      "Autopay migration scenario delivers 7.4x conservative ROI",
      "Includes Jupyter notebook, scored customer list, and Excel summary workbook"
    ]
  },
  {
    id: "face-recognition-system",
    title: "Face Recognition System",
    category: "ai",
    badge: "Computer Vision & MySQL AI",
    description: "A real-time biometric face recognition system powered by Python, OpenCV, face_recognition, and MySQL. Features live webcam stream analysis, 128-d deep facial embeddings, Euclidean distance matching, and automated identity retrieval from a relational MySQL database.",
    technologies: [
      { name: "Python", url: "https://www.python.org/" },
      { name: "OpenCV", url: "https://opencv.org/" },
      { name: "face_recognition", url: "https://github.com/ageitgey/face_recognition" },
      { name: "MySQL", url: "https://www.mysql.com/" },
      { name: "python-dotenv", url: "https://pypi.org/project/python-dotenv/" }
    ],
    github: "https://github.com/anshtayade132-commits/Face-Recognition-System",
    image: "assets/images/face-recognition.svg?v=2.3",
    hasDemo: false,
    featured: true,
    highlights: [
      "Real-time webcam biometric detection & Haar cascade face registration",
      "128-dimensional deep facial vector encodings with < 0.6 distance threshold matching",
      "Relational MySQL integration retrieving person contact, age, gender, and residency data",
      "Secure database credential architecture using python-dotenv and .env"
    ]
  },
  {
    id: "carax-voice-assistant",
    title: "Carax Voice Assistant",
    category: "ai",
    badge: "AI Voice Assistant",
    description: "An intelligent voice assistant built with Python that accepts spoken natural language commands, automates desktop tasks, conducts real-time web queries, and delivers synthesized voice feedback.",
    technologies: [
      { name: "Python", url: "https://www.python.org/" },
      { name: "Speech Recognition", url: "https://pypi.org/project/SpeechRecognition/" },
      { name: "pyttsx3", url: "https://pyttsx3.readthedocs.io/" },
      { name: "Web APIs", url: "https://developer.mozilla.org/en-US/docs/Web/API" }
    ],
    github: "https://github.com/anshtayade132-commits",
    image: "assets/images/carax-assistant.svg",
    hasDemo: false,
    featured: true,
    highlights: [
      "Voice recognition with ambient noise calibration",
      "Offline pyttsx3 speech synthesis engine",
      "Automated desktop actions and browser queries",
      "Clean modular command dispatch architecture"
    ]
  },
  {
    id: "weather-app",
    title: "Weather App",
    category: "python",
    badge: "Python Desktop App",
    description: "A clean desktop application built with Python, Tkinter, and OpenWeatherMap API that fetches live temperature readings, atmospheric condition descriptions, weather icons, and an active digital clock.",
    technologies: [
      { name: "Python", url: "https://www.python.org/" },
      { name: "Tkinter", url: "https://docs.python.org/3/library/tkinter.html" },
      { name: "OpenWeather API", url: "https://openweathermap.org/api" },
      { name: "Pillow", url: "https://python-pillow.org/" }
    ],
    github: "https://github.com/anshtayade132-commits/weather-app",
    image: "assets/images/weather-app.svg",
    hasDemo: false,
    featured: true,
    highlights: [
      "Live OpenWeatherMap REST API telemetry queries",
      "Dynamic weather condition icon rendering via PIL",
      "Integrated real-time clock ticker",
      "Lightweight responsive Tkinter GUI"
    ]
  }
];

// Export for module or global window access
if (typeof module !== 'undefined' && module.exports) {
  module.exports = projectsData;
} else {
  window.projectsData = projectsData;
}
