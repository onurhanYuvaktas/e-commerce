import React from "react";
import { AlarmClockIcon, ChartAreaIcon, ChevronRight } from "lucide-react";

const posts = [
  {
    id: 1,
    tag: "New",
    title: "Loudest à la Madison #1 (L'intégral)",
    desc: "We focus on ergonomics and meeting you where you work.",
    date: "22 April 2021",
    comments: 10,
    image: "https://via.placeholder.com/400x260",
  },
  {
    id: 2,
    tag: "New",
    title: "Loudest à la Madison #1 (L'intégral)",
    desc: "We focus on ergonomics and meeting you where you work.",
    date: "22 April 2021",
    comments: 10,
    image: "https://via.placeholder.com/400x260",
  },
  {
    id: 3,
    tag: "New",
    title: "Loudest à la Madison #1 (L'intégral)",
    desc: "We focus on ergonomics and meeting you where you work.",
    date: "22 April 2021",
    comments: 10,
    image: "https://via.placeholder.com/400x260",
  },
];

function BlogSection() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* HEADER */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-[#23A6F0]">
            Practice Advice
          </p>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">
            Featured Posts
          </h2>
        </div>

        {/* POSTS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow-sm overflow-hidden"
            >
              {/* Image */}
              <div className="relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-56 object-cover"
                />
                <span className="absolute top-3 left-3 bg-red-500 text-white text-xs px-3 py-1 rounded">
                  {post.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="font-semibold text-gray-900 leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-gray-600">
                  {post.desc}
                </p>

                {/* Meta */}
                <div className="flex justify-between text-xs text-gray-500 pt-3">
                  <span className="flex items-center gap-1"><AlarmClockIcon size={16} color="#23A6F0"/> {post.date}</span>
                  <span className="flex items-center gap-1"><ChartAreaIcon size={16} color="green"/> {post.comments} comments</span>
                </div>

                <button className="flex items-center pt-3 text-sm font-bold text-[#737373] hover:text-[#23A6F0]">
                  Learn More <ChevronRight size={24} color="#23A6F0"/>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default BlogSection;