import Image from 'next/image';
import Timeline from '@/components/Timeline';

export default function About() {
  const skills = [
    {
      category: 'Frontend',
      items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Kafka', 'Python', 'Postgres', 'RESTful APIs', 'GraphQL']
    },
    {
      category: 'Database',
      items: ['PostgreSQL', 'MongoDB', 'Snowflake', 'Aurora Postgres']
    },
    {
      category: 'DevOps & Tools',
      items: ['Docker', 'AWS', 'Git', 'GitHub Actions', 'Terraform']
    }
  ];

  const achievements = [
    {
      number: '30+',
      label: 'Projects Completed',
      description: 'Successfully delivered diverse projects for clients'
    },
    {
      number: '10+',
      label: 'Years Experience',
      description: 'Professional experience in data engineering and architecture'
    },
    {
      number: '100%',
      label: 'Client Satisfaction',
      description: 'Consistently delivering high-quality solutions'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-6xl font-bold text-white">
                About Me
              </h1>
              <p className="text-xl text-primary-100 leading-relaxed">
                I'm a passionate Data Architect and Engineer dedicated to creating 
                exceptional digital experiences that combine beautiful design 
                with robust functionality and useable data from end to end.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                  Problem Solver
                </span>
                <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                  Tech Enthusiast
                </span>
                <span className="px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium">
                  Continuous Learner
                </span>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/about-image.jpg"
                  alt="About me"
                  width={500}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-white/20 rounded-2xl blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-2xl p-8 group-hover:scale-105 transition-transform duration-300">
                  <div className="text-4xl font-bold mb-2">{achievement.number}</div>
                  <div className="text-lg font-semibold mb-4">{achievement.label}</div>
                  <div className="text-primary-100 text-sm">{achievement.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Technical Skills
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              Continuously expanding my skill set to stay current with industry trends
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  {skillGroup.category}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div key={skillIndex} className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                      <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Timeline Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Career Journey
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300">
              A timeline of my professional growth and experiences
            </p>
          </div>
          <Timeline />
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">
            My Development Philosophy
          </h2>
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            <p>
              I believe that great software is written, designed, and architected. It should be thought about by turning the rock over and over
              and then and only then are you ready to get started. This does not mean turn the rock slowly, fail fast, move faster, and take
              advantage of certain features when and where appropriate.

            </p>
            <p>
              Every project I undertake is approached with meticulous attention to detail, 
              ensuring that the final product not only meets but exceeds expectations.
            </p>
            <p>
              I'm committed to writing maintainable, scalable code that stands the test of time 
              while embracing the latest technologies and best practices.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}