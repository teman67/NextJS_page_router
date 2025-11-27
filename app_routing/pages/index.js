function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center px-4">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">Welcome to the Home Page</h1>
        <p className="text-xl text-gray-600 mb-8">Discover the latest news and updates</p>
        <a href="/news" className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
          View News
        </a>
      </div>
    </div>
  );
}

export default HomePage;
