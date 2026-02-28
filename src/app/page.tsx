import Image from "next/image";
import DuckGame from "@/components/DuckGame";
import InsuranceContractViz from "@/components/InsuranceContractViz";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 dark:text-white">
                  Hi, I'm{' '}
                  <span className="bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                    Kieran
                  </span>
                </h1>
                <p className="text-2xl lg:text-2xl text-gray-600 dark:text-gray-300 leading-relaxed">
                  <span className="block mt-2">
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">Modeling</span>
                    <span className="mx-2">+</span>
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">Architect</span>
                    <span className="mx-2">+</span>
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">AI</span>
                    <span className="mx-2">+</span>
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">Ops</span>
                    <span className="mx-2">+</span>
                    <span className="text-primary-600 dark:text-primary-400 font-semibold">Data</span>
                  </span>
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  View My Work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-semibold rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300"
                >
                  Get In Touch
                </a>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 bg-primary-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                  <div className="w-10 h-10 bg-primary-600 rounded-full border-2 border-white dark:border-gray-800"></div>
                  <div className="w-10 h-10 bg-primary-400 rounded-full border-2 border-white dark:border-gray-800"></div>
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Worked for 3+ Fortune 500s, Successful Data Product Sold
                </div>
              </div>
            </div>

            {/* Right Content - Hero Image */}
            <div className="relative">
              <div className="relative z-10">
                <Image
                  src="/hero-image.jpg"
                  alt="Developer working"
                  width={600}
                  height={400}
                  className="rounded-2xl shadow-2xl"
                  priority
                />
              </div>
              <div className="absolute -top-4 -right-4 w-full h-full bg-primary-500/20 rounded-2xl blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-full h-full bg-primary-600/20 rounded-2xl blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="py-16 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Technologies I Work With</h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
              Modern tools and frameworks to build exceptional digital experiences
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python', 'AWS', 'Docker', 'Ollama/LLMs', 'Databricks', 'Spark', 'Data Modeling', 'Flink', 'Iceberg', 'PostgreSQL', 'NoSQL'].map((tech) => (
              <div key={tech} className="text-center group">
                <div className="w-16 h-16 mx-auto bg-primary-100 dark:bg-primary-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <div className="w-8 h-8 bg-primary-500 rounded-full"></div>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white">{tech}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Insurance Contract Visualization Section */}
      <section className="py-16 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InsuranceContractViz />
        </div>
      </section>
    </div>
  );
}
