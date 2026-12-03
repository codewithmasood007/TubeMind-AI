import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-gray-100">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          TubeMind AI
        </Link>

        {/* Navigation links */}
        <div className="flex items-center gap-8">
          <a
            href="#how-it-works"
            className="text-gray-600 hover:text-indigo-600"
          >
            How it works
          </a>

          <a
            href="#why-framewise"
            className="text-gray-600 hover:text-indigo-600"
          >
            Why TubeMind AI
          </a>

          <Link
            to="/login"
            className="text-gray-600 hover:text-indigo-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700"
          >
            Sign up
          </Link>
        </div>
      </nav>
      {/* Hero Section */}
<section className="px-8 py-24 text-center bg-gradient-to-b from-indigo-50 to-white">
  <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-indigo-600 bg-indigo-100 rounded-full">
    Your AI-powered YouTube learning assistant
  </span>

  <h1 className="max-w-4xl mx-auto text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
    Less Watching.
    <span className="block text-indigo-600">
      More Understanding.
    </span>
  </h1>

  <p className="max-w-2xl mx-auto mt-6 text-lg text-gray-600 leading-relaxed">
    Turn long YouTube videos into searchable knowledge.
    Ask questions, get instant AI-powered answers, and
    understand what matters without watching everything again.
  </p>

  <div className="flex justify-center gap-4 mt-10">
    <Link
      to="/register"
      className="px-7 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition"
    >
      Get Started
    </Link>

    <a
      href="#how-it-works"
      className="px-7 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
    >
      Learn More
    </a>
  </div>
</section>

{/* Product Preview */}
<section className="px-8 py-20 bg-white">
  <div className="max-w-5xl mx-auto">
    <div className="text-center mb-12">
      <h2 className="text-3xl font-bold text-gray-900">
        Meet your personal video assistant
      </h2>
      <p className="mt-3 text-gray-600">
        Ask anything about a video and get answers in seconds.
      </p>
    </div>

    {/* Preview Window */}
    <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
      {/* Window Header */}
      <div className="flex items-center gap-2 px-5 py-4 bg-gray-50 border-b">
        <span className="w-3 h-3 bg-red-400 rounded-full"></span>
        <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
        <span className="w-3 h-3 bg-green-400 rounded-full"></span>
        <span className="ml-4 text-sm text-gray-500">
          TubeMind AI Assistant
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-6 p-6">
        {/* Video Preview */}
        <div>
          <div className="aspect-video bg-gray-900 rounded-xl flex items-center justify-center">
            <div className="text-center text-white">
              <div className="text-5xl mb-3">▶</div>
              <p className="text-sm text-gray-300">
                Your YouTube Video
              </p>
            </div>
          </div>

          <h3 className="mt-4 font-semibold text-gray-800">
            Understanding the Power of Silence
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            Transcript processed and ready to explore
          </p>
        </div>

        {/* AI Chat Preview */}
        <div className="bg-gray-50 rounded-xl p-5">
          <h3 className="font-semibold text-gray-800 mb-5">
            Ask TubeMind AI
          </h3>

          <div className="bg-indigo-100 text-indigo-900 p-3 rounded-xl rounded-tr-none ml-8 text-sm">
            Why is silence important when pursuing goals?
          </div>

          <div className="bg-white border border-gray-100 p-4 rounded-xl rounded-tl-none mt-5 mr-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-indigo-600">✦</span>
              <span className="text-sm font-semibold text-indigo-600">
                TubeMind AI
              </span>
            </div>

            <p className="text-sm text-gray-700 leading-relaxed">
              Silence helps protect your plans while they are
              developing. Instead of seeking early validation,
              you can focus your energy on taking consistent action.
            </p>

            <div className="mt-4 pt-3 border-t border-gray-100 text-xs text-gray-400">
              Sources: Video transcript
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <div className="flex-1 bg-white border border-gray-200 rounded-lg px-3 py-3 text-xs text-gray-400">
              Ask another question...
            </div>
            <div className="bg-indigo-600 text-white px-4 py-3 rounded-lg">
              ↑
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

{/* How It Works */}
<section id="how-it-works" className="px-8 py-24 bg-gray-50">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
        Simple Process
      </span>

      <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
        How TubeMind AI Works
      </h2>

      <p className="mt-4 text-gray-600">
        Three simple steps to turn videos into knowledge.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      {/* Step 1 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div className="w-16 h-16 mx-auto flex items-center justify-center bg-indigo-100 text-indigo-600 text-2xl rounded-2xl">
          ▶
        </div>

        <span className="block mt-6 text-sm font-semibold text-indigo-600">
          STEP 01
        </span>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          Add a YouTube Video
        </h3>

        <p className="mt-3 text-gray-600 leading-relaxed">
          Paste your YouTube video link into TubeMind AI and let
          AI process its transcript.
        </p>
      </div>

      {/* Step 2 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div className="w-16 h-16 mx-auto flex items-center justify-center bg-purple-100 text-purple-600 text-2xl rounded-2xl">
          ✨
        </div>

        <span className="block mt-6 text-sm font-semibold text-purple-600">
          STEP 02
        </span>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          AI Understands the Content
        </h3>

        <p className="mt-3 text-gray-600 leading-relaxed">
          TubeMind AI organizes the transcript and prepares it
          for intelligent question answering.
        </p>
      </div>

      {/* Step 3 */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
        <div className="w-16 h-16 mx-auto flex items-center justify-center bg-green-100 text-green-600 text-2xl rounded-2xl">
          💬
        </div>

        <span className="block mt-6 text-sm font-semibold text-green-600">
          STEP 03
        </span>

        <h3 className="mt-2 text-xl font-bold text-gray-900">
          Ask and Get Answers
        </h3>

        <p className="mt-3 text-gray-600 leading-relaxed">
          Ask questions in natural language and receive
          relevant answers from the video.
        </p>
      </div>
    </div>
  </div>
</section>

{/* Why Framewise */}
<section id="why-framewise" className="px-8 py-24 bg-white">
  <div className="max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
        Why TubeMind AI
      </span>

      <h2 className="mt-3 text-3xl md:text-4xl font-bold text-gray-900">
        Learn Smarter, Not Longer
      </h2>

      <p className="mt-4 text-gray-600">
        Spend less time searching through videos and more time learning.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-8">
      <div className="flex gap-5 p-6 rounded-2xl bg-indigo-50">
        <div className="text-3xl">⚡</div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Instant AI Answers
          </h3>
          <p className="mt-2 text-gray-600">
            Get answers to your questions without manually searching
            through long videos.
          </p>
        </div>
      </div>

      <div className="flex gap-5 p-6 rounded-2xl bg-purple-50">
        <div className="text-3xl">🎯</div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Context-Aware Responses
          </h3>
          <p className="mt-2 text-gray-600">
            Receive answers based on the actual content of your
            selected YouTube video.
          </p>
        </div>
      </div>

      <div className="flex gap-5 p-6 rounded-2xl bg-green-50">
        <div className="text-3xl">📚</div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Organized Learning
          </h3>
          <p className="mt-2 text-gray-600">
            Keep your videos and previous conversations organized
            in one place.
          </p>
        </div>
      </div>

      <div className="flex gap-5 p-6 rounded-2xl bg-orange-50">
        <div className="text-3xl">🔍</div>
        <div>
          <h3 className="text-lg font-bold text-gray-900">
            Relevant Information
          </h3>
          <p className="mt-2 text-gray-600">
            Explore relevant information from video transcripts
            instead of replaying entire videos.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

{/* Final CTA */}
<section className="px-8 py-20 bg-indigo-600 text-center">
  <div className="max-w-3xl mx-auto">
    <h2 className="text-3xl md:text-4xl font-bold text-white">
      Ready to Learn Smarter?
    </h2>

    <p className="mt-5 text-indigo-100 text-lg">
      Turn your favorite YouTube videos into knowledge.
      Start exploring with Framewise today.
    </p>

    <Link
      to="/register"
      className="inline-block mt-8 px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition"
    >
      Get Started for Free
    </Link>
  </div>
</section>

{/* Footer */}
<footer className="px-8 py-8 bg-gray-950 text-gray-400">
  <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
    <div>
      <h3 className="text-xl font-bold text-white">
        TubeMind AI
      </h3>
      <p className="mt-1 text-sm">
        Less Watching. More Understanding.
      </p>
    </div>

    <div className="text-sm text-center">
      © {new Date().getFullYear()} TubeMind AI. All rights reserved.
    </div>

    <div className="flex gap-5 text-sm">
      <Link to="/login" className="hover:text-white">
        Login
      </Link>

      <Link to="/register" className="hover:text-white">
        Sign Up
      </Link>
    </div>
  </div>
</footer>
    </div>
  );
}

export default Home;