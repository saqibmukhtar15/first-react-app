function Hero() {
  return (
    <section className="bg-gray-100 h-[70vh] flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-5xl font-bold text-blue-600 mb-4">
          Welcome to React
        </h2>

        <p className="text-lg text-gray-700 mb-6">
          This is my first React application using Vite and Tailwind CSS.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Get Started
        </button>
      </div>
    </section>
  );
}

export default Hero;