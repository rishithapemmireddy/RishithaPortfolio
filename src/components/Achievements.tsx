import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Trophy, Award, Users, Calendar } from 'lucide-react';

const Achievements = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const achievements = [
    {
      icon: Trophy,
      title: "5th Prize - ImageAuthentify",
      event: "KIET Hackathon",
      date: "Sep 2024",
      description: "Won 5th place for developing an innovative ML-based image authentication system that detects tampering and AI-generated images.",
      category: "Hackathon",
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      icon: Award,
      title: "1st Place - TTL Debate",
      event: "KIET College Competition",
      date: "Mar 2024",
      description: "Secured first position in the college-wide TTL Debate competition, demonstrating excellent communication and critical thinking skills.",
      category: "Competition",
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      icon: Users,
      title: "Hackathon Participant",
      event: "KIET Hackathons",
      date: "2023 – 2024",
      description: "Active participant in multiple hackathons, consistently contributing to innovative solutions and collaborative problem-solving.",
      category: "Participation",
      color: "text-green-600",
      bgColor: "bg-green-50"
    }
  ];

  return (
    <section id="achievements" className="py-20">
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
              Achievements
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Recognition and accomplishments that highlight my dedication and skills
            </p>
          </div>

          {/* Achievements List */}
          <div className="space-y-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.8 }}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 group"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Icon */}
                  <div className={`w-16 h-16 ${achievement.bgColor} rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <achievement.icon className={`h-8 w-8 ${achievement.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className={`inline-block px-3 py-1 ${achievement.bgColor} ${achievement.color} text-sm rounded-full font-medium`}>
                        {achievement.category}
                      </span>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{achievement.date}</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {achievement.title}
                    </h3>
                    
                    <h4 className="text-lg font-semibold text-primary mb-3">
                      {achievement.event}
                    </h4>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievement Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="text-center p-6 bg-card rounded-2xl shadow-card">
              <div className="text-3xl font-bold text-primary mb-2">3+</div>
              <div className="text-muted-foreground">Awards Won</div>
            </div>
            <div className="text-center p-6 bg-card rounded-2xl shadow-card">
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <div className="text-muted-foreground">Hackathons Participated</div>
            </div>
            <div className="text-center p-6 bg-card rounded-2xl shadow-card">
              <div className="text-3xl font-bold text-primary mb-2">8.0</div>
              <div className="text-muted-foreground">Academic GPA</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Achievements;