import React from 'react';
import './Projects.css';
import { motion } from 'framer-motion';
import { Code, Hotel, TrendingUp } from 'lucide-react';

const Projects: React.FC = () => {
  const projects = [
    {
      id: 1,
      title: "Bank Loan Default Prediction- Python, Data Mining",
      description: "Conducted large-scale financial data analysis on 100,000 borrower records using RStudio to evaluate loan default risks. By developing and testing predictive models with Random Forest and XGBoost, I was able to compare performance and optimize model selection. This approach achieved 96% prediction accuracy, enabling reliable identification of potential loan defaulters and strengthening credit risk assessment for decision-making",
      icon: <Code size={40} />,
      technologies: ["Python", "Jupyter Notebook", "R"],
    },
    {
      id: 2,
      title: "Online restaurant Database System",
      description: "Designed and implemented a comprehensive entity-relationship diagram (ERD) for an online restaurant review platform, optimizing data flow to enhance user interactions, resulting in a 40% reduction in loading time and a 25% increase in user engagement and satisfaction.",
      icon: <Hotel size={40} />,
      technologies: ["MySQL", "ERD", "Data Modeling"]
    },
    {
      id: 3,
      title: "Impact of Social Media on Investment Decisions",
      description: "Studied how social media influence affects stock and crypto investment behaviors among young adults. Applied correlation and regression analysis to quantify the effect of online communities on investment frequency and portfolio choices.",
      icon: <TrendingUp size={40} />,
      technologies: ["R", "Regression Analysis", "ANOVA"]
    }
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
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
    <section id="projects" className="projects">
      <div className="container">
        <div className="title-container">
          <motion.h2
            className="main-title"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            My Projects
          </motion.h2>
          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Tech-Driven Practical Projects
          </motion.p>
        </div>

        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map(project => (
            <motion.div 
              className={`project-card ${project.id === 3 ? "center-project" : ""}`} 
              key={project.id}
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.2 }
              }}
            >
              <div className="project-header">
                <div className="project-icon">
                  {project.icon}
                </div>
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <div className="project-tech">
                {project.technologies.map((tech, index) => (
                  <span key={index}>{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;


