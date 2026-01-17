import { useState } from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      title: "Suby – Food Delivery Dashboard",
      description: "An end-to-end food delivery platform featuring a robust admin dashboard to manage restaurants, orders, and users efficiently. The system focuses on scalability, security, and performance, leveraging role-based access control and optimized database queries to handle large datasets while significantly improving overall system efficiency.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      image: "/images/suby-preview.png",
      liveLink: "https://suby-cyan.vercel.app",
      highlights: [
        "Built a responsive React frontend with reusable component architecture",
        "Implemented protected routes and role-based admin access using JWT",
        "Designed secure RESTful APIs with optimized MongoDB queries",
        "Improved system efficiency and reduced API response times for large datasets"
      ]
    },
    {
      title: "Prescripto – Healthcare Appointment Platform",
      description: "A full-stack healthcare platform enabling seamless patient registration, appointment scheduling, and secure online payments. The application includes authenticated dashboards for different user roles, real-time notifications, and a modern responsive UI, ensuring a smooth experience for both patients and administrators.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary", "Tailwind CSS"],
      image: "/images/prescripto-preview.png",
      liveLink: "https://prescripto-iota-ebon.vercel.app/",
      highlights: [
        "Implemented JWT-based authentication with role-specific dashboards",
        "Integrated Razorpay for secure online payments",
        "Optimized MongoDB and Express APIs to reduce booking latency",
        "Built a responsive UI with Tailwind CSS and Cloudinary-powered uploads"
      ]
    },
    {
      title: "Lost & Found Application with Real-Time Chat",
      description: "A full-stack Lost & Found platform designed to streamline item recovery through real-time communication and efficient data handling. The application improves user engagement and response times by combining optimized backend services with a WebSocket-based chat system for instant messaging.",
      tech: ["MERN Stack", "Tailwind CSS", "REST APIs", "WebSockets"],
      image: "/images/lost-found-preview.png",
      liveLink: "",
      highlights: [
        "Developed a scalable Node.js backend for high-performance operations",
        "Optimized React components for faster page loads",
        "Integrated WebSocket-based real-time chat for instant communication",
        "Improved response times and overall user engagement"
      ]
    },
    {
      title: "Weather Application with Voice Assistance",
      description: "A responsive, voice-enabled weather application that provides real-time weather updates using external APIs. The application focuses on accessibility and usability by combining a clean UI with voice command support, allowing users to fetch weather information efficiently through both manual and voice interactions.",
      tech: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API", "Web Speech API"],
      image: "/images/weather-app-preview.png",
      liveLink: "https://weather-application-kappa-puce.vercel.app/",
      highlights: [
        "Built a fully responsive UI for accurate real-time weather updates",
        "Integrated OpenWeatherMap API for live weather data fetching",
        "Implemented DOM manipulation and event-driven logic using JavaScript",
        "Added Web Speech API support for voice-based weather queries and improved accessibility"
      ]
    }

  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="projects" className="section-padding bg-primary">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8 md:mb-12"
        >
          <h4 className="font-mono text-sm text-muted mb-2">PORTFOLIO</h4>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-16 h-[2px] bg-light opacity-50"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          {/* Project selector - mobile version */}
          <motion.div
            className="md:hidden w-full mb-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs text-muted">SELECT PROJECT</p>
              <div className="text-xs text-muted">{activeProject + 1}/{projects.length}</div>
            </div>
            <div className="flex overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className={`snap-start flex-shrink-0 w-[75%] mr-3 p-4 cursor-pointer transition-all duration-300 ${activeProject === index
                    ? "bg-secondary bg-opacity-50 border border-light border-opacity-20"
                    : "bg-secondary bg-opacity-10 border border-muted border-opacity-10"
                    }`}
                  onClick={() => setActiveProject(index)}
                  whileTap={{ scale: 0.98 }}
                >
                  <h3 className={`font-medium text-sm mb-1 ${activeProject === index ? "text-light" : "text-muted"
                    }`}>
                    {project.title.split(" - ")[0]}
                  </h3>
                  <p className="text-xs text-muted line-clamp-1">
                    {project.tech.slice(0, 3).join(", ")}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Project selector - desktop version */}
          <motion.div
            className="hidden md:block md:col-span-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {projects.map((project, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`border-l border-muted ${activeProject === index ? "border-opacity-100" : "border-opacity-20"
                  } p-4 cursor-pointer transition-all duration-300 ${activeProject === index ? "bg-secondary bg-opacity-30" : ""
                  }`}
                onClick={() => setActiveProject(index)}
                whileHover={{
                  backgroundColor: "rgba(26, 26, 26, 0.3)",
                  transition: { duration: 0.2 }
                }}
              >
                <h3 className={`font-medium text-sm mb-1 ${activeProject === index ? "text-light" : "text-muted"
                  }`}>
                  {project.title.split(" - ")[0]}
                </h3>
                <p className="text-xs text-muted line-clamp-1">
                  {project.tech.slice(0, 3).join(", ")}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* Project details */}
          <motion.div
            className="col-span-1 md:col-span-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            key={activeProject}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              className="bg-secondary bg-opacity-20 p-4 md:p-6 border border-muted border-opacity-10"
              initial={{ y: 20 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h3 className="text-lg md:text-xl font-semibold mb-3">{projects[activeProject].title}</h3>
              <p className="text-sm md:text-base text-muted mb-4 md:mb-6 leading-relaxed">
                {projects[activeProject].description}
              </p>

              <div className="mb-4 md:mb-6">
                <h4 className="text-xs md:text-sm font-mono text-light mb-2 md:mb-3">KEY HIGHLIGHTS</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {projects[activeProject].highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-light opacity-50 mt-1">→</span>
                      <span className="text-xs md:text-sm">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs md:text-sm font-mono text-light mb-2 md:mb-3">TECHNOLOGIES</h4>
                <div className="flex flex-wrap gap-2">
                  {projects[activeProject].tech.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs py-1 px-2 md:px-3 bg-primary border border-muted border-opacity-20 rounded-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {projects[activeProject].liveLink && (
                <div className="mt-6 md:mt-8 flex justify-center md:justify-end">
                  <a
                    href={projects[activeProject].liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-xs inline-flex items-center px-5 py-2 md:px-6 md:py-2 border border-light hover:bg-light hover:bg-opacity-5 transition-all duration-300 group"
                  >
                    VIEW PROJECT
                    <svg className="ml-2 w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                    </svg>
                  </a>
                </div>
              )}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Projects;