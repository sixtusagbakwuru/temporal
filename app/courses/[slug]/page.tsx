import React from 'react';
import Link from 'next/link';
import { type Metadata } from 'next';
import { ArrowLeft, BookOpen, Star, Users, Clock, CheckCircle, TrendingUp } from 'lucide-react';
import { courses } from '@/lib/data';


interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}


export default async function CourseDetail({ params }: PageProps) {
  // Resolve the params promise
  const resolvedParams = await params;
  const course = courses.find(p => p.slug === resolvedParams.slug);
  
  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
          <Link href="/courses" className="text-purple-400 hover:text-purple-300">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  // Create structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": course.title,
    "description": course.fullDescription,
    //"image": post.image,
   // "datePublished": post.date,
    //"dateModified": post.date, // Use same as published if no modification date
    "author": {
      "@type": "Person",
      "name": "Sixtus Agbakwuru",
      //"description": post.authorBio,
      //"image": post.authorAvatar
    },
    "publisher": {
      "@type": "Organization",
      "name": "Spraditech Digital Solutions",
      "url": "https://www.sixtusagbakwuru.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.sixtusagbakwuru.com/logo.png" // Add your actual logo URL
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.sixtusagbakwuru.com/courses/${course.slug}`
    },
    //"articleSection": course.category,
    "articleBody": course.fullDescription.replace(/<[^>]*>/g, ''), // Strip HTML tags
    "wordCount": course.fullDescription.split(/\s+/).length,
    //"keywords": post.tags.join(', '),
    "inLanguage": "en-US"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      {/* Back Button */}
      <div className="max-w-6xl mx-auto px-4 pt-8">
        <Link 
          href="/courses"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Courses
        </Link>
      </div>

      {/* Course Header */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <BookOpen className="w-12 h-12 text-pink-400" />
                <div className="flex items-center bg-pink-900/40 px-3 py-2 rounded-full border border-pink-500/30">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-2" />
                  <span className="text-lg text-white font-semibold">{course.rating} Rating</span>
                </div>
              </div>
              
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {course.title}
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                {course.fullDescription}
              </p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <Users className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Students</p>
                  <p className="text-lg font-bold">{course.students}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <Clock className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Duration</p>
                  <p className="text-lg font-bold">{course.duration}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <TrendingUp className="w-6 h-6 text-pink-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Level</p>
                  <p className="text-lg font-bold text-sm">{course.level}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4 text-center">
                  <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Rating</p>
                  <p className="text-lg font-bold">{course.rating}/5.0</p>
                </div>
              </div>
            </div>
            
            {/* Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/30 sticky top-24">
                <div className="text-center mb-6">
                  <p className="text-slate-400 mb-2">Course Fee</p>
                  <p className="text-4xl font-bold text-white">{course.price}</p>
                </div>
                <button className="w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold mb-4">
                  Enroll Now
                </button>
                <Link 
                  href="/contact"
                  className="block w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-center font-semibold"
                >
                  Contact for More Info
                </Link>
                
                <div className="mt-6 pt-6 border-t border-pink-500/20">
                  <h4 className="font-semibold mb-3 text-white">This course includes:</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Lifetime access to course materials
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Live weekly mentorship sessions
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Real-world projects & assignments
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Certificate of completion
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Job placement assistance
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Course Curriculum
          </h2>
          <div className="space-y-4">
            {course.curriculum.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 flex items-start"
              >
                <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-purple-400 font-bold">{index + 1}</span>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prerequisites & Learning Outcomes */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
              <h3 className="text-2xl font-bold mb-6 text-purple-300">Prerequisites</h3>
              <p className="text-slate-300 text-lg">{course.prerequisites}</p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/20">
              <h3 className="text-2xl font-bold mb-6 text-pink-300">Learning Outcomes</h3>
              <ul className="space-y-3">
                {course.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start text-slate-300">
                    <CheckCircle className="w-5 h-5 text-pink-400 mr-3 flex-shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* More Courses */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Other Courses You Might Like
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {courses
              .filter(c => c.slug !== course.slug)
              .slice(0, 3)
              .map((c, index) => (
                <Link
                  key={index}
                  href={`/courses/${c.slug}`}
                  className="group bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-xl p-6 border border-pink-500/20 hover:border-pink-400/50 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <BookOpen className="w-8 h-8 text-pink-400" />
                    <div className="flex items-center">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-sm font-semibold">{c.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-pink-300 transition-colors mb-2">
                    {c.title}
                  </h3>
                  <p className="text-slate-400 text-sm mb-3">{c.students} • {c.duration}</p>
                  <p className="text-xl font-bold text-white">{c.price}</p>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

// Add Metadata type to function
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // Resolve the params promise
  const resolvedParams = await params;
  const course = courses.find(p => p.slug === resolvedParams.slug);
  
  if (!course) {
    return {
      title: 'Blog Post Not Found - Spraditech Digital Solutions',
    };
  }

  return {
    title: `${course.title} - Spraditech Digital Solutions Blog`,
    description: course.fullDescription,
   // keywords: post.tags.join(', '),
    authors: [{ name: "Sixtus Agbakwuru" }],
    openGraph: {
      title: course.title,
      description: course.fullDescription,
     // images: [course.image],
      type: 'article',
      //publishedTime: post.date,
      authors: ["Sixtus Agbakwuru"],
    },
  };
}