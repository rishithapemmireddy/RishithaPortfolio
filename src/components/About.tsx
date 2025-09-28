import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Code, Globe, BookOpen } from 'lucide-react';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const highlights = [
    {
      icon: GraduationCap,
      title: "Academic Excellence",
      description: "B.Tech in AI & Data Science with 8.0 GPA"
    },
    {
      icon: Code,
      title: "Technical Skills",
      description: "Full-stack development with modern technologies"
    },
    {
      icon: BookOpen,
      title: "Machine Learning",
      description: "Passionate about AI and data-driven solutions"
    },
    {
      icon: Globe,
      title: "Multilingual",
      description: "Fluent in Hindi, Telugu, and English"
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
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
              About Me
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          </div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="bg-card rounded-2xl p-8 shadow-card mb-12"
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a final-year B.Tech student majoring in AI & Data Science with a GPA of 8.0, 
              skilled in Python, Java, C, HTML, CSS, JavaScript, React.js, Node.js, and Machine Learning. 
              I'm passionate about full-stack development and solving real-world problems with scalable solutions.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My journey in technology is driven by curiosity and the desire to create meaningful 
              applications that make a difference. I believe in continuous learning and staying 
              updated with the latest technological advancements.
            </p>
          </motion.div>

          {/* Highlights */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                className="text-center p-6"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <highlight.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{highlight.title}</h3>
                <p className="text-muted-foreground">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;