import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Calendar, MapPin, Building } from 'lucide-react';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const experiences = [
    {
      company: "IIIT Hyderabad",
      position: "Winter Intern",
      duration: "Dec 2024 – Jan 2025",
      location: "Hyderabad, India",
      description: [
        "Worked on React-based frontend UI design with focus on user experience",
        "Conducted code reviews and debugging to ensure code quality",
        "Improved application performance through optimization techniques",
        "Collaborated with development team on modern web technologies"
      ],
      type: "Internship"
    },
    {
      company: "K-HUB, RCTS",
      position: "Junior Developer Intern",
      duration: "Aug 2024 – Feb 2025",
      location: "Remote",
      description: [
        "Contributed to frontend and backend development using React & Node.js",
        "Participated in design discussions and architectural decisions",
        "Developed scalable web components for enhanced user experience",
        "Worked under Prof. Ramesh Loganathan with focus on teamwork and collaboration"
      ],
      type: "Internship"
    },
    {
      company: "K-HUB (College Club)",
      position: "Senior Developer",
      duration: "Mar 2025 – Present",
      location: "KIET, India",
      description: [
        "Leading development initiatives and mentoring junior developers",
        "Building innovative college-level projects with real-world applications",
        "Enhancing technical workshops and guiding peers in modern technologies",
        "Collaborating with club members on AI, ML, and full-stack development projects"
      ],
      type: "Leadership Role"
    },
    {
      company: "Parardhi Technologies",
      position: "AI/ML Intern",
      duration: "Sep 2025 – Present",
      location: "Remote",
      description: [
        "Working on Artificial Intelligence and Machine Learning model development",
        "Implementing NLP and Computer Vision solutions for real-world problems",
        "Collaborating with senior developers on production-ready ML pipelines",
        "Contributing to research and deployment of AI-powered applications"
      ],
      type: "Internship"
    }
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Experience
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My professional journey in software development and tech internships
            </p>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.2, duration: 0.8 }}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Company Info */}
                  <div className="lg:w-1/3">
                    <div className="flex items-center gap-2 mb-2">
                      <Building className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-bold">{exp.company}</h3>
                    </div>
                    <h4 className="text-lg font-semibold text-primary mb-3">
                      {exp.position}
                    </h4>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="lg:w-2/3">
                    <ul className="space-y-3">
                      {exp.description.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
