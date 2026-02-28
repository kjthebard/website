interface TimelineItem {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

const timelineData: TimelineItem[] = [
  {
    title: 'Data Engineering Lead, Source ETL and Analytics',
    company: 'Sondermind',
    period: 'Apr 2025 - Present',
    description: 'Data Janitor, Data Lake Architect, Iceberg Datalake Implementation',
    skills: ['Terraform', 'Kafka', 'Kinesis', 'Python', 's3', 'Glue', 'Spark', 'Fivetran', 'dbt', 's']
  },
  {
    title: 'Data Sherpa',
    company: 'PIMCO',
    period: 'Sept 2024 - Apr 2025',
    description: 'Built scalable web applications from concept to deployment.',
    skills: ['Next.js', 'Python', 'Docker', 'PostgreSQL']
  },
  {
    title: 'Senior Data Engineer',
    company: 'AgentSync',
    period: 'Feb 2023 - Sept 2024',
    description: 'Created responsive and interactive user interfaces.',
    skills: ['React', 'CSS3', 'JavaScript', 'Tailwind CSS']
  },
  {
    title: 'Keet Health',
    company: 'WebSolutions',
    period: 'Nov 2021 - Aug 2022',
    description: 'Started my journey in web development with HTML, CSS, and JavaScript.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'jQuery']
  }
];

export default function Timeline() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary-200 dark:bg-primary-800"></div>
        
        {timelineData.map((item, index) => (
          <div key={index} className="relative mb-12">
            {/* Timeline Dot */}
            <div className="absolute left-6 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-800 z-10"></div>
            
            {/* Content */}
            <div className={`ml-20 p-6 rounded-xl shadow-lg ${
              index % 2 === 0 
                ? 'bg-white dark:bg-gray-800' 
                : 'bg-primary-50 dark:bg-primary-900/30'
            }`}>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">{item.title}</h3>
                  <p className="text-primary-600 dark:text-primary-400 font-semibold">{item.company}</p>
                </div>
                <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 rounded-full text-sm font-medium">
                  {item.period}
                </span>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-4">{item.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill, skillIndex) => (
                  <span key={skillIndex} className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-sm">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}