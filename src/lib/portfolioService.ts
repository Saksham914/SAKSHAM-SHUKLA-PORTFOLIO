import { supabase } from '@/lib/supabase'

export const defaultProjects = [
  {
    id: 1,
    title: "SetuPay – Offline Payment Relay Simulator",
    description: "Offline-first payment relay simulator in Java and Spring Boot. Payments are hybrid-encrypted, relayed through a simulated mesh network to a bridge node, and settled exactly once when connectivity returns.",
    image_url: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop",
    live_url: "https://setupay-9w4g.onrender.com",
    github_url: "https://github.com/Saksham914/SetuPay-Offline-Payment-Relay",
    technologies: "Java, Spring Boot, AES-256-GCM, RSA-OAEP, H2, REST APIs",
    key_features: "Hybrid Encryption, Dijkstra Mesh Routing, Idempotent Exactly-Once Settlement, 15 Automated Tests",
    created_at: "2026-12-01"
  },
  {
    id: 2,
    title: "Airyap – Stranger Matching App",
    description: "Real-time stranger-matching app where users are matched by shared interests for anonymous text chat, WebRTC voice calls, and group audio rooms.",
    image_url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop",
    live_url: "https://airyap.onrender.com",
    github_url: "https://github.com/Saksham914/Airyap",
    technologies: "JavaScript, Node.js, Express, Socket.IO, WebRTC, Render",
    key_features: "Interest-Based Matching, Anonymous Text Chat, WebRTC Voice Calls, Group Audio Rooms",
    created_at: "2026-12-02"
  },
  {
    id: 3,
    title: "AI Data Analyst Agent",
    description: "Automated daily sales reporting agent built with n8n. JavaScript calculates KPIs from Google Sheets data, Google Gemini explains the verified numbers, and the final report is delivered on Telegram in 8.7 seconds end to end.",
    image_url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
    live_url: "https://github.com/Saksham914/AI-Data-Analyst-Agent",
    github_url: "https://github.com/Saksham914/AI-Data-Analyst-Agent",
    technologies: "n8n, Docker, JavaScript, Google Gemini API, Telegram Bot API, Google Sheets",
    key_features: "Automated KPI Calculation, Same-Weekday Baseline Comparison, AI-Generated Insights, Telegram Report Delivery",
    created_at: "2026-12-03"
  },
  {
    id: 4,
    title: "E-commerce Sales & Customer Insights Dashboard",
    description: "Customer segmentation dashboard using RFM analysis — Recency, Frequency, and Monetary value — to identify Loyal, Potential Loyalist, New, and At Risk customers for targeted retention actions.",
    image_url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
    live_url: "https://e-commerce-sales-customerinsights.streamlit.app/",
    github_url: "https://github.com/Saksham914/E-commerce_Sales_Customer_Insights",
    technologies: "Python, Pandas, Streamlit, Altair, RFM Segmentation",
    key_features: "RFM Customer Segmentation, At Risk Customer Identification, Interactive Dashboard, Retention Insights",
    created_at: "2026-12-04"
  }
]

export const defaultCertificates = [
  {
    id: 1,
    title: "Oracle Certified AI Foundations Associate",
    image_url: "/assets/certificates/oracle.svg",
    credential_url: "https://www.linkedin.com/in/sakshamshukla123/details/certifications/",
    created_at: "2026-01-01"
  },
  {
    id: 2,
    title: "NPTEL – Natural Language Processing",
    image_url: "/assets/certificates/nptel.svg",
    credential_url: "https://www.linkedin.com/in/sakshamshukla123/details/certifications/",
    created_at: "2026-01-02"
  },
  {
    id: 3,
    title: "Tata – GenAI Powered Data Analytics Job Simulation",
    image_url: "/assets/certificates/tata.svg",
    credential_url: "https://www.linkedin.com/in/sakshamshukla123/details/certifications/",
    created_at: "2026-01-03"
  },
  {
    id: 4,
    title: "EY & Microsoft – AI Skills Passport",
    image_url: "/assets/certificates/ey-microsoft.svg",
    credential_url: "https://www.linkedin.com/in/sakshamshukla123/details/certifications/",
    created_at: "2026-01-04"
  },
  {
    id: 5,
    title: "Deloitte Australia – Cyber Job Simulation",
    image_url: "/assets/certificates/deloitte.svg",
    credential_url: "https://www.linkedin.com/in/sakshamshukla123/details/certifications/",
    created_at: "2026-01-05"
  }
]

export const defaultTechStacks = [
  { id: 1, name: "Python", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { id: 2, name: "SQL", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { id: 3, name: "Pandas", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg" },
  { id: 4, name: "NumPy", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg" },
  { id: 5, name: "React.js", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { id: 6, name: "Flask", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg" },
  { id: 7, name: "MySQL", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg" },
  { id: 8, name: "Java", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { id: 9, name: "JavaScript", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { id: 10, name: "Jupyter", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original-wordmark.svg" },
  { id: 11, name: "Git", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { id: 12, name: "VS Code", logo_url: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" }
]

export const fetchProjects = async () => {
  // Projects are managed in code so the portfolio always matches the
  // current resume and GitHub profile, in quality order.
  return defaultProjects
}

export const fetchCertificates = async () => {
  try {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return defaultCertificates
    }
    return data
  } catch {
    return defaultCertificates
  }
}

export const fetchTechStacks = async () => {
  try {
    const { data, error } = await supabase
      .from('tech_stack')
      .select('*')
      .order('created_at', { ascending: true })

    if (error || !data || data.length === 0) {
      return defaultTechStacks
    }
    return data
  } catch {
    return defaultTechStacks
  }
}