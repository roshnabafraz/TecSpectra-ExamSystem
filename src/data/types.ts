export interface Question {
  id: number;
  text: string;
  options: [string, string, string, string];
  correctAnswer: number; // 0-3 index
  explanation: string;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  description: string;
}

export const subjects: Subject[] = [
  { id: "web-development", name: "Web Development", icon: "🌐", description: "HTML, CSS, JS, React & Modern Web Tech" },
  { id: "social-media-marketing", name: "Social Media Marketing", icon: "📱", description: "SEO, Analytics, Content Strategy & Growth" },
  { id: "networking", name: "Networking", icon: "🔗", description: "TCP/IP, OSI Model, DNS, Routing & Switching" },
  { id: "cybersecurity", name: "Cybersecurity", icon: "🔒", description: "Encryption, Network Security, Ethical Hacking" },
  { id: "data-science", name: "Data Science", icon: "📊", description: "Python, ML, Statistics, Big Data & Analytics" },
];
