import React from 'react';
import { ResumeData } from '../types';
import { 
  Briefcase, 
  GraduationCap, 
  Code, 
  MapPin, 
  Mail, 
  Linkedin, 
  Github, 
  ExternalLink 
} from 'lucide-react';

interface ResumeViewProps {
  data: ResumeData;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ data }) => {
  return (
    <div className="h-full overflow-y-auto custom-scrollbar p-8 bg-slate-900 text-slate-300">
      {/* Header */}
      <header className="border-b border-slate-700 pb-8 mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">{data.name}</h1>
        <h2 className="text-xl text-blue-400 mb-4">{data.title}</h2>
        <div className="flex flex-wrap gap-4 text-sm text-slate-400">
          <div className="flex items-center gap-1">
            <MapPin size={16} />
            <span>{data.contact.location}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 transition-colors">
            <Mail size={16} />
            <a href={`mailto:${data.contact.email}`}>{data.contact.email}</a>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 transition-colors">
            <Linkedin size={16} />
            <a href={`https://${data.contact.linkedin}`} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="flex items-center gap-1 hover:text-blue-400 transition-colors">
            <Github size={16} />
            <a href={`https://${data.contact.github}`} target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </header>

      {/* Summary */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-3 uppercase tracking-wider">Professional Summary</h3>
        <p className="leading-relaxed text-slate-300">{data.summary}</p>
      </section>

      {/* Skills */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-3 uppercase tracking-wider flex items-center gap-2">
          <Code size={20} className="text-blue-400" /> Skills
        </h3>
        <div className="flex flex-wrap gap-2">
          {data.skills.map((skill) => (
            <span key={skill} className="px-3 py-1 bg-slate-800 rounded-full text-sm text-blue-200 border border-slate-700">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
          <Briefcase size={20} className="text-blue-400" /> Experience
        </h3>
        <div className="space-y-6">
          {data.experience.map((exp, index) => (
            <div key={index} className="relative pl-4 border-l-2 border-slate-700 hover:border-blue-500 transition-colors">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                <h4 className="text-lg font-medium text-white">{exp.role}</h4>
                <span className="text-sm text-slate-500 font-mono">{exp.period}</span>
              </div>
              <div className="text-blue-400 mb-2">{exp.company}</div>
              <ul className="list-disc list-inside space-y-1 text-slate-300 text-sm">
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
            <ExternalLink size={20} className="text-blue-400" /> Key Projects
        </h3>
        <div className="grid grid-cols-1 gap-4">
             {data.projects.map((proj, i) => (
                 <div key={i} className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                     <div className="flex justify-between items-start mb-2">
                         <h4 className="text-white font-medium">{proj.name}</h4>
                         {proj.link && <a href={proj.link} target="_blank" rel="noreferrer" className="text-blue-400 hover:text-blue-300"><ExternalLink size={14}/></a>}
                     </div>
                     <p className="text-sm text-slate-400 mb-3">{proj.description}</p>
                     <div className="flex flex-wrap gap-2">
                         {proj.techStack.map(tech => (
                             <span key={tech} className="text-xs text-slate-500 bg-slate-900 px-2 py-0.5 rounded">{tech}</span>
                         ))}
                     </div>
                 </div>
             ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h3 className="text-lg font-semibold text-white mb-4 uppercase tracking-wider flex items-center gap-2">
          <GraduationCap size={20} className="text-blue-400" /> Education
        </h3>
        <div className="space-y-4">
          {data.education.map((edu, index) => (
            <div key={index}>
              <h4 className="text-white font-medium">{edu.school}</h4>
              <div className="flex justify-between text-sm text-slate-400">
                <span>{edu.degree}</span>
                <span>{edu.year}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};