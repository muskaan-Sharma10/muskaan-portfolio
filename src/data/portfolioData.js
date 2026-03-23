// ============================================================
// PORTFOLIO DATA — Edit this file to update all your content
// ============================================================
import oneIndia from "../assets/images/oneIndia.jpg";
import oneWorld from "../assets/images/oneWorld.jpg";
import spectra from "../assets/images/spectra.jpg";

export const personalInfo = {
  name: "Muskaan Sharma",
  title: "Full Stack Developer",
  subtitle: "B.Tech CSE · 3rd Year · LPU",
  email: "muskaan104sharma@gmail.com",
  phone: "+91-8264123407",
  location: "Jalandhar, Punjab, India",
  github: "https://github.com/muskaan-Sharma10",
  linkedin: "https://www.linkedin.com/in/muskaan-sharma104/",
  profileImage: require('../assets/images/profile.jpg'),
  bio: "I'm a passionate Full Stack Developer in my 3rd year of B.Tech CSE at Lovely Professional University, specializing in Full Stack Web Development. I build real-time, scalable web applications using the MERN stack, with a knack for clean architecture and performance-driven code. From virtual classrooms with WebRTC to AI chatbots — I craft digital experiences that matter.",
};

export const typingStrings = [
  "Full Stack Developer",
  "MERN Stack Engineer",
  "React · Node.js · MongoDB",
  "Problem Solver & Builder",
  "Open to Opportunities",
];

export const skills = [
  {
    category: "Languages",
    color: "#00F5FF",
    icon: "💻",
    items: [
      { name: "JavaScript", level: 80 },
      { name: "C++", level: 80 },
      { name: "Python", level: 50 },
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
    ],
  },
  {
    category: "Frontend",
    color: "#BD00FF",
    icon: "🎨",
    items: [
      { name: "React.js", level: 80},
      { name: "Tailwind CSS", level: 85 },
      { name: "Framer Motion", level: 65 },
    ],
  },
  {
    category: "Backend",
    color: "#FF006E",
    icon: "⚙️",
    items: [
      { name: "Node.js", level: 70 },
      { name: "Express.js", level: 65 },
      { name: "WebRTC", level: 65 },
      { name: "Socket.io", level: 65 },
    ],
  },
  {
    category: "Databases",
    color: "#FFD700",
    icon: "🗄️",
    items: [
      { name: "MongoDB", level: 75 },
      { name: "MySQL", level: 65 },
      { name: "SQLAlchemy", level: 50 },
    ],
  },
  {
    category: "DevOps / Tools",
    color: "#4FC3F7",
    icon: "🛠️",
    items: [
      { name: "Docker", level: 60 },
      { name: "Jenkins", level: 55 },
      { name: "CI/CD", level: 58 },
      { name: "Git / GitHub", level: 85 },
    ],
  },
  {
    category: "Design Tools",
    color: "#FF8C00",
    icon: "🖌️",
    items: [
      { name: "Adobe Photoshop", level: 72 },
      { name: "Canva", level: 88 },
      { name: "Figma", level: 60 },
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Virtual Classroom Platform",
    description: "Real-time collaborative learning platform with live audio/video, assignment management, and role-based dashboards for students and instructors.",
    longDescription: "Engineered a full-stack virtual classroom with WebRTC + Socket.io for 10 concurrent users. Features assignment module managing 30+ submissions and role-based dashboards.",
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js", "WebRTC", "Socket.io", "Tailwind CSS"],
    github: "https://github.com/muskaan-Sharma10/virtual-study-classroom",
    image: require('../assets/images/project1.jpg'),
    color: "#00F5FF",
    highlights: ["10 concurrent users/session", "30+ submission management", "Role-based dashboards"],
    date: "Dec 2025 – Jan 2026",
  },
  {
    id: 2,
    title: "CouponSys",
    description: "Full-stack coupon management system for generating, validating, and tracking promotional codes in real-time with MySQL backend.",
    longDescription: "Reduced invalid redemption attempts by 90% through strong backend validation. Manages 50+ coupon codes with expiry and usage-limit enforcement.",
    techStack: ["HTML5", "CSS3", "JavaScript", "MySQL"],
    github: "https://github.com/muskaan-Sharma10/Coupon-Management-System",
    image: require('../assets/images/project2.jpg'),
    color: "#BD00FF",
    highlights: ["90% reduction in invalid attempts", "50+ coupon codes", "Real-time validation"],
    date: "Apr – May 2025",
  },
  {
    id: 3,
    title: "Home Automation Chatbot",
    description: "AI-powered chatbot interface controlling virtual home appliances through natural language commands with 85% recognition accuracy.",
    longDescription: "Rule-based NLP to interpret natural language for 10 simulated devices. Achieved 85% command recognition accuracy and 40% reduction in false triggers.",
    techStack: ["Python", "JavaScript", "HTML5", "CSS3", "NLP", "SQLAlchemy"],
    github: "https://github.com/muskaan-Sharma10/AI-Smart-Home-Automation",
    image: require('../assets/images/project3.jpg'),
    color: "#FF006E",
    highlights: ["85% command accuracy", "10 smart devices", "40% fewer false triggers"],
    date: "Mar – Apr 2025",
  },
  {
    id: 4,
    title: "Huffman Compression Chatbot",
    description: "C++ chatbot applying Huffman Coding to compress outgoing text messages, achieving 35–60% bandwidth reduction.",
    longDescription: "Built during LPU training. Applied data compression to minimize message size and improve communication efficiency through algorithmic optimization.",
    techStack: ["C++", "HTML5", "CSS3", "Data Structures"],
    github: "https://github.com/muskaan-Sharma10/ChitChat",
    image: require('../assets/images/project4.jpg'),
    color: "#FFD700",
    highlights: ["35–60% bandwidth reduction", "Huffman Encoding", "Algorithmic optimization"],
    date: "Jun – Jul 2025",
  },
];

export const education = [
  {
    id: 1,
    degree: "B.Tech – Computer Science & Engineering",
    minor: "Minor: Full Stack Web Development",
    institution: "Lovely Professional University",
    location: "Phagwara, Punjab",
    period: "Aug 2023 – Present",
    score: "CGPA: 6.97",
    image: require('../assets/images/lpu.jpg'),
    color: "#00F5FF",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Higher Secondary Education (XII)",
    institution: "Montgomery Guru Nanak Public School",
    location: "Jalandhar, Punjab",
    period: "May 2022 – Apr 2023",
    score: "78%",
    image: require('../assets/images/school1.jpg'),
    color: "#BD00FF",
    icon: "🏫",
  },
  {
    id: 3,
    degree: "Secondary Education (X)",
    institution: "St. Joseph's Convent School",
    location: "Jalandhar, Punjab",
    period: "Apr 2020 – Mar 2021",
    score: "92%",
    image: require('../assets/images/school2.jpg'),
    color: "#FF006E",
    icon: "📚",
  },
];

export const experience = [
  {
    title: "C++ Programming Trainee & Algorithm Developer",
    org: "Lovely Professional University",
    period: "Jun – Jul 2025",
    type: "Training",
    color: "#00F5FF",
    points: [
      "Completed intensive 7-week C++ training covering OOP to Dynamic Programming",
      "Built Huffman Coding chatbot achieving 35–60% bandwidth reduction",
      "Strengthened algorithmic thinking through data structures & optimization",
    ],
  },
];

export const participation = [
  {
    name: "One India",
    type: "University Cultural Fest",
    icon: "🇮🇳",
    color: "#FF8C00",
    description: "Celebrated India's cultural unity through performances, exhibitions, and inter-state events at LPU's iconic national fest.",
    image: oneIndia,
  },
  {
    name: "One World",
    type: "International Cultural Event",
    icon: "🌍",
    color: "#00F5FF",
    description: "Participated in LPU's international cultural showcase — representing diversity, global cultures, and creative expression.",
    image: oneWorld ,
  },
  {
    name: "Spectra",
    type: "LPU Annual Grand Fest",
    icon: "✨",
    color: "#BD00FF",
    description: "Engaged in Spectra — LPU's grandest annual celebration bringing together technical, cultural, and creative talent.",
    image: spectra, 
  },
];

export const achievements = [
  {
    rank: "Top 20",
    title: "Zinnovatio 3.0 Hackathon",
    desc: "Cleared 1st & 2nd rounds among 300+ teams and secured Top-20 in the Grand Finale of this Inter-University Hackathon.",
    date: "Oct 2025",
    color: "#FFD700",
    icon: "🏆",
  },
  {
    rank: "2nd Runner-Up",
    title: "Group Discussion Competition",
    desc: "Achieved 2nd runner-up position in the inter-department Group Discussion competition at LPU.",
    date: "Aug 2025",
    color: "#00F5FF",
    icon: "🥉",
  },
  {
    rank: "3rd Prize",
    title: "Idiom Quiz Competition",
    desc: "Won 3rd prize in the Idiom Quiz Competition — demonstrating strong language and critical thinking skills.",
    date: "Aug 2025",
    color: "#BD00FF",
    icon: "🏅",
  },
  {
    rank: "3rd Runner-Up",
    title: "Section of the Year",
    desc: "Competed among 50 teams in coding, quizzes, design and presentations — securing 3rd runner-up position.",
    date: "Aug 2024",
    color: "#FF006E",
    icon: "⭐",
  },
  {
    rank: "150+",
    title: "DSA Problems Solved",
    desc: "Consistently solving Data Structures & Algorithms problems on LeetCode and HackerRank.",
    date: "Ongoing",
    color: "#4FC3F7",
    icon: "💡",
  },
];

export const certifications = [
  { name: "Prompt Engineering", issuer: "Infosys Springboard", date: "May 2025", color: "#00F5FF" ,link: "https://drive.google.com/file/d/1UnFkXVqe-N5TckD9h4W_rrimvZCPqkQF/view?usp=sharing"},
  { name: "SQL to MongoDB's Document Model", issuer: "MongoDB", date: "Apr 2025", color: "#BD00FF" ,link: "https://drive.google.com/file/d/1r7WisIDISUFuk-ibNyNIcScJ7OAJGmc9/view?usp=sharing"},
  { name: "Generative AI Apps with No-Code Tools", issuer: "Udemy", date: "Feb 2024", color: "#FF006E" ,link: "https://www.udemy.com/certificate/UC-fd1ac15e-c060-4fba-8158-cc3b9e2840c4/" },
  { name: "Specialization in Computer Systems", issuer: "Coursera", date: "Feb 2024", color: "#FFD700" ,link: "https://coursera.org/share/839d559f4ac2062274e43d11113687f5" },
];
