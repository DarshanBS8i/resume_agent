import { ResumeData } from '../types';

export const RESUME: ResumeData = {
  name: "DARSHAN BS",
  title: "Electronics & Communication Engineering Student",
  summary: "To obtain a responsible career in life where I could optimally utilize my educational qualifications as well as gained professional experience for making a significant contribution to a progressive and dynamic organization.",
  contact: {
    email: "sanjeevdarshan073@gmail.com",
    linkedin: "www.linkedin.com/in/darshan-b-s-410500268",
    github: "N/A",
    location: "Mysuru, Karnataka",
    phone: "+917022376570"
  },
  skills: [
    "Python", "C", "Embedded C", "Matlab", 
    "CAN Protocol", "Automotive Systems",
    "Time management", "Active listening", "Empathy",
    "English", "Kannada", "Hindi"
  ],
  experience: [], // No professional experience listed in source
  education: [
    {
      degree: "B.E. in Electronics And Communication Engineering (6.5 CGPA)",
      school: "P.E.S. COLLEGE OF ENGINEERING, Mandya",
      year: "2025 (Ongoing)"
    },
    {
      degree: "12th (PUC) in PCMB (80%)",
      school: "Marimallappa P U College, Mysuru",
      year: "June 2020 - July 2022"
    },
    {
      degree: "10th (SSLC) (86%)",
      school: "J S S High School, Sutturu",
      year: "June 2019 - 2020"
    }
  ],
  projects: [
    {
      name: "Reverse Guide System for Automobiles using CAN Protocol",
      description: "Research project focusing on automotive safety protocols. Research Published: https://zenodo.org/records/15809013",
      techStack: ["CAN Protocol", "Embedded Systems"],
      link: "https://zenodo.org/records/15809013"
    }
  ]
};