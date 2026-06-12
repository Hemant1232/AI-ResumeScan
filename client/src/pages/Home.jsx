import { Link } from "react-router-dom";

const AnalyzeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    />
  </svg>
);

const CustomizeIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-12 w-12"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.5}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.472-2.472a3.375 3.375 0 00-4.773-4.773L4.5 15.75l9.077-4.436z"
    />
  </svg>
);

const SparkleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.498c.979 0 1.398 1.28.571 1.695l-2.848 1.436a1 1 0 00-.368 1.364l1.725 3.145c.441.802-.472 1.552-1.224 1.015l-2.948-2.11a1 1 0 00-1.162 0l-2.948 2.11c-.752.537-1.665-.213-1.224-1.015l1.725-3.145a1 1 0 00-.368-1.364l-2.848-1.436c-.827-.415-.408-1.695.571-1.695h3.498a1 1 0 00.95-.69l1.07-3.292z" />
  </svg>
);

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-5 w-5 group-hover:translate-x-1 transition-transform"
    viewBox="0 0 20 20"
    fill="currentColor"
  >
    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" />
  </svg>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse delay-500" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header with enhanced typography and badge */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full text-white text-sm font-medium mb-6 shadow-lg shadow-blue-500/30">
            <SparkleIcon />
            <span>Powered by Advanced AI</span>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Elevate Your Resume
            </span>
            <br />
            <span className="text-slate-900">with AI</span>
          </h1>
          
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Get instant, <span className="text-blue-600 font-semibold">data-driven feedback</span> or 
            <span className="text-indigo-600 font-semibold"> tailor your resume</span> to any job 
            description in seconds.
          </p>

          {/* Stats section */}
          <div className="flex items-center justify-center gap-8 mt-10 flex-wrap">
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">100+</div>
              <div className="text-sm text-slate-500">Resumes Analyzed</div>
            </div>
            <div className="w-px h-12 bg-slate-300" />
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">95%</div>
              <div className="text-sm text-slate-500">Success Rate</div>
            </div>
            <div className="w-px h-12 bg-slate-300" />
            <div className="text-center">
              <div className="text-3xl font-bold text-slate-900">10s</div>
              <div className="text-sm text-slate-500">Avg. Time</div>
            </div>
          </div>
        </div>

        {/* Action Cards with enhanced design */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Analyze Resume Card */}
          <Link
            to="/analyze"
            className="group relative bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:shadow-blue-500/20 hover:border-blue-400 transition-all duration-500 ease-out overflow-hidden"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 to-indigo-500/0 group-hover:from-blue-500/5 group-hover:to-indigo-500/5 transition-all duration-500" />
            
            {/* Animated border on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-400/30 transition-all duration-500" />
            
            <div className="relative flex items-start">
              {/* Icon container with enhanced gradient */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="relative bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform duration-500">
                  <div className="text-white">
                    <AnalyzeIcon />
                  </div>
                </div>
              </div>

              <div className="ml-6 flex-1">
                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
                  Analyze Resume
                </h2>
                <p className="text-slate-500 leading-relaxed mb-4">
                  Upload your resume to get an instant <span className="text-blue-600 font-semibold">AI-powered review</span> with detailed scoring and actionable insights.
                </p>
                
                {/* Feature bullets */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    ATS-friendly keyword analysis
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Structure & readability score
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
                    Missing skills identification
                  </div>
                </div>

                {/* Arrow button */}
                <div className="flex items-center gap-2 text-blue-600 font-semibold group-hover:text-blue-700 transition-colors">
                  <span>Start Analysis</span>
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          </Link>

          {/* Customize Resume Card */}
          <Link
            to="/customize"
            className="group relative bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-lg shadow-slate-200/50 hover:shadow-2xl hover:border-indigo-400 hover:shadow-indigo-500/20 transition-all duration-500 ease-out overflow-hidden"
          >
            {/* Gradient overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500" />
            
            {/* Animated border on hover */}
            <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-indigo-400/30 transition-all duration-500" />
            
            <div className="relative flex items-start">
              {/* Icon container with enhanced gradient */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl blur-lg opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 p-4 rounded-xl shadow-lg shadow-indigo-500/30 group-hover:scale-110 transition-transform duration-500">
                  <div className="text-white">
                    <CustomizeIcon />
                  </div>
                </div>
              </div>

              <div className="ml-6 flex-1">
                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors duration-300">
                  Tailor to Job
                </h2>
                <p className="text-slate-500 leading-relaxed mb-4">
                  Paste a job description to <span className="text-indigo-600 font-semibold">automatically customize</span> your resume for the perfect match.
                </p>
                
                {/* Feature bullets */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    Auto-generate role-specific content
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    Highlight relevant experience
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" />
                    Match keywords in seconds
                  </div>
                </div>

                {/* Arrow button */}
                <div className="flex items-center gap-2 text-indigo-600 font-semibold group-hover:text-indigo-700 transition-colors">
                  <span>Tailor Now</span>
                  <ArrowRightIcon />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}