import React from 'react';
import './Education.css';
import { motion } from 'framer-motion';

const Education: React.FC = () => {
  const education = [
    {
      id: 1,
      degree: "Master's in Business Analytics and Information Management",
      institution: "University of Delaware",
      date: "September 2023 - May 2025",
      gpa: "3.8/4.0",
      description: "Focusing on advanced data analytics, machine learning, and business intelligence applications.",
      courses: [
        "Database Systems", 
        "Dashboard Design and Story Telling", 
        "Statistical Programming", 
        "Generative AI", 
        "Business Intelligence"
      ]
    },
    {
      id: 2,
      degree: "Bachelor of Commerce (Honors) in Finance, Accounting and Investment",
      institution: "Bangalore University",
      date: "June 2016 - May 2019",
      gpa: "3.9/4.0",
      description: "Specializing in finance and investment analysis with a focus on quantitative methods.",
      courses: [
        "Investment Analysis and Portfolio Management",
        "Quantitative Techniques for Decision Making",
        "Financial Analytics and Modelling",
        "Pricing Analytics"
      ]
    },
    {
      id: 3,
      degree: "Certified Public Accountant",
      institution: "AICPA",
      date: "2020 - 2022",
      gpa: "",
      description: "A licensed accounting professional recognized for expertise in auditing, taxation, financial reporting, and regulatory compliance.",
      courses: [
        "Part 1: Audit & Attestation",
        "Part 2: Financial, Accounting and Reporting",
        "Part 3: Taxation & Regulation",
        "Part 4: Information Systems & Controls"
      ]
    }
  ];
  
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="education" className="education">
      <div className="container">
        <div className="title-container">
          <motion.h2 
            className="main-title"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            My Education
          </motion.h2>
          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            An Amalgamation of Analytics and Finance
          </motion.p>
        </div>

        {/* Education Cards - Horizontal Layout */}
        <motion.div 
          className="education-cards"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {education.map((edu) => (
            <motion.div 
              className="education-card" 
              key={edu.id}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="date-tab">{edu.date}</div>
              <h3 className="degree-title">{edu.degree}</h3>
              <h4 className="institution">{edu.institution}</h4>
              
              {edu.gpa && (
                <div className="gpa-badge">
                  <span>GPA: </span>
                  <span className="gpa-value">{edu.gpa}</span>
                </div>
              )}
              
              <p className="description">{edu.description}</p>
              
              <div className={`courses-section ${edu.id === 3 ? "cisi-courses" : ""}`}>
                <h5 className="courses-title">Key Courses:</h5>
                <ul className="courses-list">
                  {edu.courses.map((course, index) => (
                    <li key={index} className="course-item">
                      <span className="bullet">•</span> {course}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education Quote */}
        <motion.div 
          className="education-quote"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <blockquote>
            "An investment in knowledge pays the best interest."
            <cite>- Benjamin Franklin</cite>
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
