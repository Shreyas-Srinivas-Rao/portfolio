import React from 'react';
import './Experience.css';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="container">
        <div className="title-container">
          <motion.h2
            className="main-title"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Work Experience
          </motion.h2>
          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Analyst Work Spanning Audit and Finance
          </motion.p>
        </div>
        
        <div className="timeline">
          <div className="timeline-line"></div>
          
          {/* Jun 2024–Aug 2024 */}
          <div className="timeline-entry">
            <div className="timeline-item left">
              <div className="timeline-content">
                <div className="timeline-date">Jun 2024–Aug 2024</div>
                <h3 className="timeline-role">Internal & SOX Audit Intern</h3>
                <h4 className="timeline-company">Red Hat, Inc</h4>
                <p className="timeline-description">
                  Strengthened internal controls and compliance by leading SOX audits, performing COSO framework evaluations, and redesigning control protocols. I conducted walkthroughs of business processes and ITGCs, identified control gaps, and provided actionable recommendations to management, ensuring alignment with regulatory and firm standards.
                </p>
              </div>
            </div>
            
            <div className="timeline-dot">
              <div className="timeline-dot-inner"></div>
            </div>
          </div>
          
          {/* Mar 2022–May 2023 */}
          <div className="timeline-entry">
            <div className="timeline-item right">
              <div className="timeline-content">
                <div className="timeline-date">Mar 2022–May 2023</div>
                <h3 className="timeline-role">Audit Analyst</h3>
                <h4 className="timeline-company">Wipfli LLP, Bengaluru</h4>
                <p className="timeline-description">
                  Streamlined financial reporting and accounting operations, conducted audits for government and nonprofit clients, and delivered actionable recommendations to enhance internal controls and ensure GAAP compliance.
                </p>
              </div>
            </div>
            
            <div className="timeline-dot">
              <div className="timeline-dot-inner"></div>
            </div>
          </div>
          
          {/* Mar 2020–Feb 2022 */}
          <div className="timeline-entry">
            <div className="timeline-item left">
              <div className="timeline-content">
                <div className="timeline-date">Mar 2020–Feb 2022</div>
                <h3 className="timeline-role">Business Analyst</h3>
                <h4 className="timeline-company">Quanted Technologies, Bengaluru</h4>
                <p className="timeline-description">
                  Collaborated with Risk, Tech, and Compliance teams to assess and strengthen control frameworks, develop risk metrics, and provide data-driven recommendations to senior management and regulators, improving transparency and mitigating operational risks.
                </p>
              </div>
            </div>
            
            <div className="timeline-dot">
              <div className="timeline-dot-inner"></div>
            </div>
          </div>
        </div>
        
        <div className="resume-download">
          <a href="/portfolio/Purvasha-Vijay-Anand-Resume.pdf" className="btn" download>
            Download Full Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Experience;


