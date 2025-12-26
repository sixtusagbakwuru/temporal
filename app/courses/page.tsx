import React from 'react';
import Link from 'next/link';
import { BookOpen, Star, Users, Clock, TrendingUp } from 'lucide-react';
import { courses } from '@/lib/data';

export default function Courses() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Courses
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            Comprehensive, industry-focused courses designed to transform beginners into professionals. Learn from real-world projects and gain skills that employers value.
          </p>
          
          {/* Course Preview Video */}
          <div className="max-w-3xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-pink-500/30 shadow-2xl">
                <div className="aspect-video relative">
                  <video
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop"
                    controls
                  >
                    <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-6 bg-gradient-to-br from-slate-900/90 to-pink-900/30">
                  <h3 className="text-xl font-bold text-white mb-2">What You'll Learn</h3>
                  <p className="text-slate-300">Get a preview of my teaching style and course structure.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Users, value: '10,000+', label: 'Students Enrolled' },
              { icon: BookOpen, value: '15+', label: 'Courses Available' },
              { icon: Star, value: '4.8', label: 'Average Rating' },
              { icon: TrendingUp, value: '85%', label: 'Job Placement' }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-xl p-6 border border-pink-500/20 text-center"
              >
                <stat.icon className="w-10 h-10 text-pink-400 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-slate-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/20 hover:border-pink-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/20"
              >
                <div className="flex items-start justify-between mb-6">
                  <BookOpen className="w-12 h-12 text-pink-400" />
                  <div className="flex items-center bg-pink-900/40 px-3 py-1 rounded-full border border-pink-500/30">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm text-white font-semibold">{course.rating}</span>
                  </div>
                </div>
                
                <Link href={`/courses/${course.slug}`}>
                  <h3 className="text-2xl font-bold text-pink-300 mb-3 group-hover:text-pink-200 transition-colors">
                    {course.title}
                  </h3>
                </Link>
                
                <p className="text-slate-300 mb-6">{course.description}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6 text-sm">
                  <div>
                    <p className="text-slate-400 mb-1">Students</p>
                    <p className="text-white font-semibold">{course.students}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Duration</p>
                    <p className="text-white font-semibold">{course.duration}</p>
                  </div>
                  <div>
                    <p className="text-slate-400 mb-1">Level</p>
                    <p className="text-white font-semibold text-xs">{course.level}</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {course.topics.map((topic, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-pink-900/40 text-pink-300 rounded-full text-sm border border-pink-500/30"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-pink-500/20">
                  <span className="text-2xl font-bold text-white">{course.price}</span>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="px-6 py-2 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Not Sure Which Course to Choose?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's discuss your goals and find the perfect learning path for you.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-3 bg-white text-purple-900 hover:bg-slate-100 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}