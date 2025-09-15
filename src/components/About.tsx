import React from 'react';
import './About.css';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-title">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            About Me
          </motion.h2>
        </div>

        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="about-img">
            <motion.div 
              className="img-border"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Using require for the image */}
              <img 
                src={require('../assets/Profile.PNG')} 
                alt="Shreyas Srinivas Rao" 
              />
            </motion.div>
          </div>

          <div className="about-text">
            <motion.h3 variants={itemVariants}>Auditor & Business Intelligence Specialist</motion.h3>
            
            <motion.p variants={itemVariants}>
            I’m auditor, business analyst, and part “data translator.” I’ve spent the last few years making sure numbers behave, whether that’s through SOX audits, risk assessments, or predictive modeling. At Red Hat and Wipfli, I turned compliance checklists into meaningful insights, and at Quanted Technologies, I built risk frameworks that helped management sleep a little easier.
            </motion.p>
            
            <motion.p variants={itemVariants}>
            Armed with Python, SQL, and a love for spotting control gaps before they cause trouble, I enjoy transforming raw data into decisions that actually move the business forward. Think of me as the person who can both dig into the details of a control test and explain it without putting you to sleep (most of the time).
            </motion.p>
            
            <motion.p variants={itemVariants}>
            When I’m not working on controls or models, I’m usually looking for ways to improve.
            </motion.p>

            <motion.div variants={itemVariants} className="btn-container">
              <motion.a 
                href="/portfolio/Shreyas Srinivas Rao.pdf" 
                className="btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                download
              >
                Download Resume
              </motion.a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;