import { Button } from '@/components/ui/button';
import { Github, Linkedin, Mail, Phone, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const Hero = () => {
  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/rishithapemmireddy',
      label: 'GitHub'
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/rishitha-pemmireddy-4a167528a/',
      label: 'LinkedIn'
    },
    {
      icon: Mail,
      href: 'mailto:rishithapemmireddy@gmail.com',
      label: 'Email'
    },
    {
      icon: Phone,
      href: 'tel:+919154129145',
      label: 'Phone'
    }
  ];

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      {/* <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-20 w-16 h-16 border border-white rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border border-white rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
      </div> */}

      <div className="container mx-auto px-4 text-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <motion.h1 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.2, duration: 0.8 }}
  className="flex flex-col md:flex-row items-center justify-center gap-6 text-white mb-6"
>
  {/* Avatar first on mobile */}
  <motion.div 
    layoutId="profileAvatar"
    transition={{ duration: 0.7, ease: "easeInOut" }}
    className="w-32 h-32 sm:w-36 sm:h-36 md:w-40 md:h-40"
  >
    <Avatar className="w-full h-full rounded-full border-4 border-white">
      <AvatarImage 
        src="/pics/rishipivc.jpg" 
        className="object-cover"
      />
      <AvatarFallback>RP</AvatarFallback>
    </Avatar>
  </motion.div>

  {/* Name below image on mobile */}
  <span className="text-4xl sm:text-5xl md:text-7xl font-bold text-center">
    Rishitha <br className="block md:hidden" />
    <span className="font-light">Pemmireddy</span>
  </span>
</motion.h1>


          {/* Tagline */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xl md:text-2xl text-white/90 mb-8 font-light"
          >
            AI & Data Science Enthusiast | Full-Stack Developer | Machine Learning Learner
          </motion.p>


          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-6 mb-12 text-white/80"
          >
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>+91 9154129145</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>rishithapemmireddy@gmail.com</span>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="flex justify-center gap-4 mb-12"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                className="w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-white/20 transition-all duration-300 hover:scale-110 hover:shadow-glow"
              >
                <link.icon className="h-5 w-5 text-white" />
              </motion.a>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button 
              size="lg"
              onClick={scrollToAbout}
              className="bg-white text-primary hover:bg-white/90 shadow-glow"
            >
              Learn More About Me
            </Button>
            <Button 
              size="lg"
              onClick={() => {
                const element = document.querySelector('#contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-white text-primary hover:bg-white/90 shadow-glow"
            >
              Get In Touch
            </Button>
          
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <button
            onClick={scrollToAbout}
            className="text-white/70 hover:text-white transition-colors duration-300 animate-bounce"
          >
            <ChevronDown className="h-8 w-8" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;