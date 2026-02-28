import Image from 'next/image';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  link: string;
  github?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Keet Health Data Platform',
    description: 'End to End Data Integration for Keet Health.',
    image: '/project1.jpg',
    technologies: ['Python', 'PostgreSQL Aurora', 'AWS Copilot', '', 'Node.js', 'PostgreSQL'],
    category: 'Full-Stack',
    link: '#',
    github: '#'
  },
  {
    id: 2,
    title: 'Hashmap Consulting Projects',
    description: 'Collaborative task management tool with real-time updates and team collaboration features.',
    image: '/project2.jpg',
    technologies: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Socket.io'],
    category: 'Frontend',
    link: '#',
    github: '#'
  },
  {
    id: 3,
    title: 'Website Project (What you are looking at right now)',
    description: 'Interactive dashboard for financial data visualization and analysis.',
    image: '/project3.jpg',
    technologies: ['React', 'D3.js', 'Python', 'Flask', 'PostgreSQL'],
    category: 'Data Visualization',
    link: '#',
    github: '#'
  },
  {
    id: 4,
    title: 'Social Media Analytics',
    description: 'Analytics platform for tracking social media performance and engagement metrics.',
    image: '/project4.jpg',
    technologies: ['Next.js', 'TypeScript', 'AWS', 'Docker', 'Redis'],
    category: 'Backend',
    link: '#',
    github: '#'
  },
  {
    id: 5,
    title: 'Mobile Expense Tracker',
    description: 'Cross-platform mobile app for tracking expenses and managing personal finances.',
    image: '/project5.jpg',
    technologies: ['React Native', 'TypeScript', 'Node.js', 'MongoDB'],
    category: 'Mobile',
    link: '#',
    github: '#'
  },
  {
    id: 6,
    title: 'Real-time Chat Application',
    description: 'Secure messaging platform with end-to-end encryption and file sharing.',
    image: '/project6.jpg',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'JWT'],
    category: 'Real-time',
    link: '#',
    github: '#'
  }
];

const categories = ['All', 'Full-Stack', 'Frontend', 'Backend', 'Mobile', 'Data Visualization', 'Real-time'];

export default function Projects() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            My Projects
          </h1>
          <p className="text-xl text-primary-100 leading-relaxed max-w-3xl mx-auto">
            A showcase of my work spanning various technologies and industries. 
            Each project represents a unique challenge and solution.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <button
                key={index}
                className="px-6 py-3 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white hover:bg-primary-100 dark:hover:bg-primary-900 hover:text-primary-600 dark:hover:text-primary-300 transition-all duration-300 font-medium"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={project.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-500 text-white text-sm font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href={project.link}
                      className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-lg text-center font-medium hover:bg-primary-700 transition-colors"
                    >
                      View Project
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        className="flex-1 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg text-center font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      >
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">50+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">15+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Technologies Mastered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">100%</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Client Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 dark:text-primary-400 mb-2">5+</div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Interested in Working Together?
          </h2>
          <p className="text-xl text-primary-100 mb-8 leading-relaxed">
            I'm always looking for new opportunities to collaborate on exciting projects. 
            Let's discuss how we can bring your ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get In Touch
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white/50 text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300"
            >
              View Resume
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}