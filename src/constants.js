// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import dockerLogo from './assets/tech_logo/docker.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';
import pytorchLogo from './assets/tech_logo/Pytorch.png';
import tensorflowLogo from './assets/tech_logo/Tensorflow.png';
import githubActionsLogo from './assets/tech_logo/Github-action.png';
import opencvLogo from './assets/tech_logo/OpenCV.png';
import phpLogo from './assets/tech_logo/Php.png';
import nlpLogo from './assets/tech_logo/NLP.png';
import azureLogo from './assets/tech_logo/Azure.png';
import awsLogo from './assets/tech_logo/AWS.png';

import postgresqlLogo from './assets/tech_logo/postgre.png';



// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/canara.png';
import bsaLogo from './assets/education_logo/pu.png';
import vpsLogo from './assets/education_logo/school.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';
import portfolioImg from './assets/tech_logo/portfolio.png';
import diabetesImg from './assets/tech_logo/diabetes.png';
import ticImg from './assets/tech_logo/tic.jpeg';
import chatbotImg from './assets/tech_logo/chatbot.jpeg';
import faceImg from './assets/tech_logo/face.jpeg';
import copraImg from './assets/tech_logo/copra.png';
import tenderImg from './assets/tech_logo/tender.png';
import forecastImg from './assets/tech_logo/forecast.png';
import smartImg from './assets/tech_logo/smart.png';

//certificate logo
import cert1 from './assets/tech_logo/c1.jpeg';
import cert2 from './assets/tech_logo/c2.jpeg';
import cert3 from './assets/tech_logo/c3.jpeg';
import cert4 from './assets/tech_logo/c4.jpeg';
import cert5 from './assets/tech_logo/c5.jpeg';
import cert6 from './assets/tech_logo/c6.jpeg';
import cert7 from './assets/tech_logo/c7.jpeg';
import cert8 from './assets/tech_logo/c8.jpeg';





export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Bootstrap', logo: bootstrapLogo }
    ],
  },

  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'Php', logo: phpLogo }
    ],
  },
  {
    title: 'ML & AI',
    skills: [
      
      { name: 'TensorFlow', logo: tensorflowLogo },
      { name: 'Pytorch', logo: pytorchLogo },
      { name: 'OpenCV', logo:opencvLogo },
      { name: 'NLP', logo: nlpLogo }
    ],
  },
  {
    title: 'Cloud Platform',
    skills: [
      { name: 'Azure', logo: azureLogo },
      { name: 'AWS', logo: awsLogo }
      
    ],
  },
  
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'GitHub Actions', logo: githubActionsLogo },
      { name: 'Docker', logo:dockerLogo },
      { name: 'VS Code', logo: vscodeLogo }
    
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'Mysql', logo: mysqlLogo },
      { name: 'PostgreSQL', logo: postgresqlLogo },
      { name: 'Mongodb', logo: mongodbLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 0,
      img: webverseLogo,
      role: "Artificial Intelligence Intern",
      company: "MyDailyWork (IT Consultancy)",
      date: "27 Jan 2026 -27  Feb 2026",
      desc: [
        "Developed a Tic Tac Toe game implementing game logic and decision-making using Python. ",
        "Built a rule-based chatbot capable of handling predefined user queries using conditional logic and NLP basics.",
        "Designed an Image Caption Generator using deep learning techniques to automatically generate captions for images.",
        "Gained hands-on experience in Python, Machine Learning fundamentals, and basic NLP concepts.",
        "Worked on improving problem-solving skills and algorithmic thinking through practical implementation.",
        "Collaborated on small-scale projects and learned version control and project structuring.",
        "Strengthened understanding of model building, testing, and evaluation during project development."
      ],

      skills: [
        "Python",
        "Machine Learning",
        "Basic NLP",
        "Deep Learning(Basics)",
        "Streamlit",
        "React JS",
        "GitHub"
      ],
    },
    
  ];
  
  export const education = [
    
    {
      id: 1,
      img: bsaLogo,
      school: "Canara Engineering College,Benjanapadavu",
      date: "june 2023 - Present",
      grade: "8.15 SGPA",
      desc: "I am currently pursuing my Bachelor of Engineering (BE) in Artificial Intelligence and Machine Learning from Canara Engineering College, with a strong academic record (SGPA: 8.15). My coursework has provided me with a solid foundation in Python, Data Analysis, and core Machine Learning concepts. I have gained hands-on experience working with libraries like NumPy and Pandas, and I am continuously exploring real-world applications of AI. My academic journey has strengthened my problem-solving skills and deepened my interest in building intelligent and data-driven solutions.",
      degree: "Bachelor of Engineering - BE (Artificial Intelligence and Machine Learning)",
    },
    {
      id: 2,
      img: bsaLogo,
      school: "Parijnan Pre University College, Someshwara",
      date: "June 2021 - March 2023",
      grade: "86%",
      desc: "I completed my class 12 education from Parijnan Pre University College, Someshwara, where I studied Physics, Chemistry, and Mathematics and Computer Science(PCMC).",
      degree: "Pre University Course - PCMC",
    },
    {
      id: 3,
      img: vpsLogo,
      school: "G.H.S.S Bekur School, Kasaragod",
      date: "June 2011 - March 2021",
      grade: "98%",
      desc: "I completed my class 10 education from G.H.S.S Bekur School",
      degree: "General Education"
    }
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Portfolio Website",
      description:
        "Designed and developed a fully responsive and animated portfolio website using React.js and Tailwind CSS, featuring smooth UI interactions, modular components, and a structured layout to effectively showcase projects, skills, and personal achievements.",
      image: portfolioImg,
      tags: ["React JS", "Tailwind CSS", "JavaScript", "HTML", "CSS"],
      
    },
    {
      id: 1,
      title: "Diabetic Prediction using ML",
      description:
        "Developed a web-based diabetes prediction system using a Logistic Regression model, enabling accurate risk assessment based on patient health data. Integrated AI-powered recommendations using Hugging Face API to provide personalized diet, exercise, and lifestyle suggestions through a user-friendly Flask interface.",
      image: diabetesImg,
      tags: ["Python", "Machine Learning", "Logistic Regression", "Flask", "Pandas", "Hugging Face API"]
      
    },
    {
      id: 2,
      title: "Tic Tac Toe AI – Flask Web App",
      description:
        "Developed an interactive Tic Tac Toe web application using Flask where a user plays against an AI powered by the Minimax algorithm. Implemented optimal decision-making logic to create an unbeatable AI, along with a responsive browser-based interface and seamless frontend–backend interaction.",
      image: ticImg,
      tags: ["Python", "Flask", "Artificial Intelligence", "Minimax Algorithm", "JavaScript", "HTML", "CSS"]
      
    },
    {
      id: 3,
      title: "Rule-Based Chatbot",
      description:
        "Developed a rule-based chatbot web application using Flask that generates responses through keyword matching and predefined conversational rules. Implemented basic NLP concepts, case-insensitive input handling, and seamless frontend–backend communication to deliver instant and interactive user responses.",
      image: chatbotImg,
      tags: ["Python", "Flask", "NLP", "Chatbot", "JavaScript"]
      
    },
    {
      id: 4,
      title: "Face Recognition Application using OpenCV",
      description:
        "Developed an AI-based face recognition application using OpenCV, implementing Haar Cascade for face detection and LBPH algorithm for accurate face recognition. Built a user-friendly interface with Streamlit to upload images, identify individuals, and display predictions with confidence scores.",
      image: faceImg,
      tags: ["Python", "OpenCV", "Computer Vision","Haar Cascade", "Streamlit"]
      
    },
    {
      id: 5,
      title: "AI-Powered Copra Quality Inspection System",
      description:
        "Built an AI-powered copra quality inspection system using YOLOv10, ResNet50, and DenseNet121 with ESP32-based moisture sensing and a Streamlit interface for real-time analysis.",
      image: copraImg,
      tags: ["Python", "Deep Learning", "Computer Vision", "YOLOv10", "ResNet50", "DenseNet121", "IoT", "ESP32", "Streamlit"]
      
    },
    {
      id: 6,
      title: "Tender Management System",
      description:
        "Built a web-based Tender Management System using Java, JSP/Servlets, and MySQL to automate tender submission and improve efficiency.",
      image: tenderImg,
      tags: ["Java", "JSP", "MySQL", "Web App", "Bootstrap"],
      
    },
    {
      id: 7,
      title: "AI-Driven Retail Demand Forecasting & Inventory Optimization",
      description:
        "This project focuses on predicting retail demand and optimizing inventory using machine learning techniques. It aims to reduce stockouts and overstock through data analysis and predictive models. The project is currently under development and not yet completed",
      image: forecastImg,
      tags: ["Machine Learning", "Data Analytics", "Demand Forecasting", "Inventory Optimization", "Retail Analytics","Regression", "Classification", "Clustering"],
      status: "under-development"
    },
    {
      id: 8,
      title: "Smart Student Academic Support System using Agentic AI",
      description:
        "This project is focused on developing an AI-driven system to analyze student performance and deliver personalized academic support. It leverages machine learning techniques for predictive analysis and data-driven insights. The project is currently under development.",
      image: smartImg,
      tags: ["React JS", "API", "Image Processing", "HTML", "CSS", "Javascript"],
      status: "under-development"
    },
  ];  
  export const certificates = [
  {
    id: 0,
    title: "Getting Started withArtificial Intelligence ",
    issuer: "IBM",
    date: "Jul 2025",
    image: cert1,
    tags:["AI Basics", "IBM", "Foundations"]
  },
  {
    id: 1,
    title: "Agentic AI:From Learner to Builder-Become an Ai Agent Architect",
    issuer: "IBM",
    date: "Aug 2025",
    image: cert5,
    tags: ["Agentic AI", "AI Agents", "Automation"] 
  },
  {
    id: 2,
    title: "Microsoft Azure Learning",
    issuer: "Microsoft",
    date: "Sept 2025",
    image: cert6 ,
    tags: ["Agentic AI", "AI Agents", "Automation"] 
  },
  {
    id: 3,
    title: "Introduction to Large Language Models",
    issuer: "IBM",
    date: "Feb 2026",
    image: cert7,
    tags: ["LLM", "NLP", "Generative AI"]
  },
  {
    id: 4,
    title: "Artificial Intelligence Internship",
    issuer: "MyDailyWork",
    date: "Feb 2026",
    image: cert8,
    tags:["AI", "ML", "NLP", "Deep Learning"]
  },
  
  {
    id: 5,
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Network Academy",
    date: "Jul 2025",
    image: cert4,
    tags:["Cybersecurity", "Network Security", "Ethical Hacking Basics"]
  },
  {
    id: 6,
    title: "Programming in Java",
    issuer: "NPTEL",
    date: "Jul 2025",
    image: cert3,
    tags:["Java", "OOP", "Programming", "NPTEL"]
  },
  {
    id: 7,
    title: "Using Generative AI Tools to Learn Python",
    issuer: "Infosys Springboard",
    date: "May 2024",
    image: cert2,
    tags:["Python", "Generative AI", "AI Tools"]
  },
];
