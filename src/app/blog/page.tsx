import Image from 'next/image';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: 'Building Scalable Data Pipelines with Apache Kafka',
    excerpt: 'Learn how to design and implement robust data pipelines that can handle millions of events per second using Apache Kafka and related technologies.',
    date: 'January 15, 2026',
    category: 'Data Engineering',
    readTime: '8 min read',
    image: '/project1.jpg'
  },
  {
    id: 2,
    title: 'The Future of Real-Time Data Processing',
    excerpt: 'Exploring the latest trends in real-time data processing and how streaming architectures are revolutionizing modern applications.',
    date: 'January 8, 2026',
    category: 'Architecture',
    readTime: '6 min read',
    image: '/project2.jpg'
  },
  {
    id: 3,
    title: 'Optimizing PostgreSQL Performance for High-Traffic Applications',
    excerpt: 'A comprehensive guide to tuning PostgreSQL for optimal performance in production environments with high concurrency.',
    date: 'December 28, 2025',
    category: 'Database',
    readTime: '10 min read',
    image: '/project3.jpg'
  },
  {
    id: 4,
    title: 'Microservices vs Monolith: Making the Right Choice',
    excerpt: 'When should you choose microservices over a monolithic architecture? A practical guide to making this critical decision.',
    date: 'December 15, 2025',
    category: 'Architecture',
    readTime: '7 min read',
    image: '/project4.jpg'
  },
  {
    id: 5,
    title: 'Implementing CI/CD with GitHub Actions and AWS',
    excerpt: 'Step-by-step guide to setting up a robust continuous integration and deployment pipeline for cloud-native applications.',
    date: 'December 1, 2025',
    category: 'DevOps',
    readTime: '9 min read',
    image: '/project5.jpg'
  },
  {
    id: 6,
    title: 'Data Modeling Best Practices for Modern Applications',
    excerpt: 'Learn how to design efficient and scalable data models that support your application requirements and performance needs.',
    date: 'November 20, 2025',
    category: 'Database',
    readTime: '8 min read',
    image: '/project6.jpg'
  }
];

const categories = ['All', 'Data Engineering', 'Architecture', 'Database', 'DevOps'];

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl lg:text-7xl font-bold text-white mb-6">
            Blog
          </h1>
          <p className="text-xl text-primary-100 leading-relaxed max-w-3xl mx-auto">
            Thoughts on data engineering, software architecture, and the latest trends in technology.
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

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <article key={post.id} className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-primary-500 text-white text-sm font-medium rounded-full">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  
                  <a
                    href="#"
                    className="inline-flex items-center text-primary-600 dark:text-primary-400 font-medium hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
                  >
                    Read More
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Subscribe to My Newsletter
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
            Get the latest insights on data engineering, software architecture, and technology trends delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}