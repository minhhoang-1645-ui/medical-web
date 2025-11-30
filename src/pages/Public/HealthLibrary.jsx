import React from "react";

const HealthLibrary = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-200 to-white-100 py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
          Health Library
        </h1>
        <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          Access comprehensive health resources and educational materials for students, parents, and healthcare professionals.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Nutrition Guidelines</h3>
            <p className="text-gray-600 mb-4">Essential nutrition information for growing students and healthy eating habits.</p>
            <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition">
              Learn More
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Physical Activity</h3>
            <p className="text-gray-600 mb-4">Exercise recommendations and physical education resources for all age groups.</p>
            <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition">
              Learn More
            </button>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Mental Health</h3>
            <p className="text-gray-600 mb-4">Resources for emotional well-being and mental health support for students.</p>
            <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthLibrary; 