import React from "react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "The Importance of Regular Health Check-ups for Students",
      excerpt: "Regular health check-ups are crucial for monitoring student development and catching potential health issues early.",
      date: "December 15, 2024",
      author: "Dr. Sarah Johnson",
      category: "Health Education"
    },
    {
      id: 2,
      title: "Building Healthy Eating Habits in Schools",
      excerpt: "How schools can promote better nutrition and create lasting healthy eating habits among students.",
      date: "December 10, 2024",
      author: "Nutrition Team",
      category: "Nutrition"
    },
    {
      id: 3,
      title: "Mental Health Awareness in Educational Settings",
      excerpt: "Strategies for supporting student mental health and creating a supportive school environment.",
      date: "December 5, 2024",
      author: "Dr. Michael Chen",
      category: "Mental Health"
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-200 to-white-100 py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-8 text-center">
          Health Blog
        </h1>
        <p className="text-lg text-gray-600 mb-12 text-center max-w-3xl mx-auto">
          Stay updated with the latest health insights, tips, and educational content for school health management.
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <span className="bg-blue-400 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                  <span className="text-gray-500 text-sm ml-auto">{post.date}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">By {post.author}</span>
                  <button className="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-full transition text-sm">
                    Read More
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog; 