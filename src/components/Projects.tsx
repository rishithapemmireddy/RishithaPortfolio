import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Github, ExternalLink, Calendar, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const projects = [
    {
      title: "Finance Hive",
      description: "A comprehensive financial management system built with MERN stack and PostgreSQL, featuring responsive React UI, seamless API integration, and professional Figma prototyping for enhanced user experience.",
      date: "Aug 2024",
      technologies: ["React.js", "Node.js", "MongoDB", "PostgreSQL", "Express.js", "Figma"],
      features: [
        "Responsive React UI with modern design principles",
        "RESTful API integration for seamless data flow",
        "PostgreSQL database for reliable data management",
        "Professional Figma prototyping and design system"
      ],
      github: "https://github.com/rishithapemmireddy",
      demo: "#",
      type: "Full-Stack Application"
    },
    {
      title: "ImageAuthentify",
      description: "An innovative ML-based image authentication system that detects tampering and AI-generated images using advanced machine learning algorithms. Won 5th Prize at KIET Hackathon for its innovative approach.",
      date: "Jan 2025",
      technologies: ["Python", "Machine Learning", "Computer Vision", "TensorFlow", "OpenCV"],
      features: [
        "Advanced ML algorithms for image tampering detection",
        "AI-generated image identification system",
        "Real-time image processing and analysis",
        "High accuracy detection with detailed reporting"
      ],
      github: "https://github.com/rishithapemmireddy",
      demo: "#",
      type: "Machine Learning Project",
      award: "5th Prize - KIET Hackathon"
    },
    {
      title: "Lets Note",
      description: "A full-stack note-taking web application built using FastAPI and MongoDB Atlas, enabling users to efficiently create, manage, and organize notes through a clean and responsive interface.",
      date: "Jul 2024",
      technologies: ["FastAPI", "MongoDB Atlas", "HTML", "CSS", "JavaScript", "Jinja2"],
      features: [
        "Implemented complete CRUD functionality for note creation, retrieval, updating, and deletion",
        "Server-side rendering using Jinja2 for improved performance and dynamic content handling",
        "Responsive and user-friendly UI designed with HTML, CSS, and JavaScript",
        "Seamless integration of FastAPI backend with MongoDB Atlas for reliable data storage"
      ],
      github: "https://github.com/rishithapemmireddy",
      demo: "#",
      type: "Full-Stack Web Application"
    }

  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-6xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Projects
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing my technical skills through innovative projects and solutions
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.8 }}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                {/* Project Header */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {project.type}
                    </span>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{project.date}</span>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  
                  {project.award && (
                    <div className="flex items-center gap-2 mb-3 text-amber-600">
                      <Award className="h-4 w-4" />
                      <span className="text-sm font-medium">{project.award}</span>
                    </div>
                  )}
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {project.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-muted text-muted-foreground text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Links */}
                {/* <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={() => window.open(project.github, '_blank')}
                  >
                    <Github className="h-4 w-4" />
                    View Code
                  </Button>
                  <Button
                    size="sm"
                    className="flex items-center gap-2"
                    onClick={() => window.open(project.demo, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4" />
                    Live Demo
                  </Button>
                </div> */}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;