import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Calendar, MapPin, Award } from 'lucide-react';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  return (
    <section id="education" className="py-20 bg-muted/30">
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
              Education
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              My academic journey and educational background
            </p>
          </div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex flex-col lg:flex-row lg:items-center gap-6">
              {/* Icon */}
              <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                <GraduationCap className="h-10 w-10 text-primary" />
              </div>

              {/* Education Details */}
              <div className="flex-grow">
                <h3 className="text-2xl font-bold mb-2">
                  Bachelor of Technology (B.Tech)
                </h3>
                <h4 className="text-xl text-primary font-semibold mb-3">
                  Artificial Intelligence & Data Science
                </h4>
                <h5 className="text-lg text-muted-foreground mb-4">
                  Kakinada Institute of Engineering and Technology
                </h5>
                
                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>2022 – 2026</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>Kakinada, India</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4" />
                    <span>GPA: 8.0/10</span>
                  </div>
                </div>

                {/* Key Subjects */}
                <div>
                  <h6 className="font-semibold mb-3">Key Subjects & Areas of Focus:</h6>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Machine Learning",
                      "Data Structures & Algorithms",
                      "Artificial Intelligence",
                      "Database Management",
                      "Web Development",
                      "Python Programming",
                      "Software Engineering",
                      "Data Analytics"
                    ].map((subject) => (
                      <span
                        key={subject}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {subject}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* GPA Badge */}
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-primary rounded-2xl flex flex-col items-center justify-center text-white shadow-glow">
                  <div className="text-2xl font-bold">8.0</div>
                  <div className="text-xs">GPA</div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;