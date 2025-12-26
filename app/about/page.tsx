import React from 'react';
import Link from 'next/link';
import { Mail, Linkedin, Github, Twitter, Award, Users, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Users, value: '10,000+', label: 'Students Taught' },
    { icon: GraduationCap, value: '15+', label: 'Courses Created' },
    { icon: Award, value: '50+', label: 'Projects Completed' },
    { icon: Briefcase, value: '8+', label: 'Years Experience' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About Me
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-6">
                I'm Sixtus Agbakwuru, a Solutions Architect, Tech Educator, and passionate advocate for democratizing technology education across Africa.
              </p>
              <p className="text-lg text-slate-300 leading-relaxed mb-6">
                With over 8 years of experience spanning software engineering, data science, cybersecurity, and emerging technologies, I've dedicated my career to not just building innovative solutions, but empowering others to do the same.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-all duration-300 hover:scale-110">
                  <Mail size={24} />
                </a>
                <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
                  <Github size={24} />
                </a>
                <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
                  <Twitter size={24} />
                </a>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl">
                <div className="aspect-video relative">
                  <video
                    className="w-full h-full object-cover"
                    poster="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=450&fit=crop"
                    controls
                  >
                    <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
                <div className="p-6 bg-gradient-to-br from-slate-900/90 to-purple-900/30">
                  <h3 className="text-xl font-bold text-white mb-2">My Journey in Tech Education</h3>
                  <p className="text-slate-300">Watch my story and vision for transforming tech education in Africa.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center"
              >
                <stat.icon className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            My Story
          </h2>
          <div className="space-y-6 text-lg text-slate-300 leading-relaxed">
            <p>
              My journey into technology began with a simple curiosity about how things work. From dismantling old computers to building my first website, I was fascinated by the power of technology to solve real-world problems.
            </p>
            <p>
              As I progressed in my career, working across multiple domains from software engineering to emerging technologies like blockchain and IoT, I realized that the greatest impact I could make wasn't just in the code I wrote, but in the people I could empower with knowledge.
            </p>
            <p>
              This realization led to the founding of <span className="text-purple-400 font-semibold">spraditech.ng</span>, a comprehensive tech education platform, and <span className="text-purple-400 font-semibold">SpradApp</span>, an educational hub connecting students across Nigerian campuses.
            </p>
            <p>
              Today, I'm privileged to mentor thousands of students, helping them navigate the complex world of technology and build careers that not only provide financial freedom but also contribute to solving Africa's most pressing challenges.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30">
              <h3 className="text-3xl font-bold mb-4 text-purple-300">Mission</h3>
              <p className="text-slate-300 leading-relaxed">
                To democratize access to quality tech education across Africa, empowering the next generation of innovators and problem-solvers with the skills, knowledge, and confidence to build solutions that matter.
              </p>
            </div>
            <div className="bg-gradient-to-br from-pink-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/30">
              <h3 className="text-3xl font-bold mb-4 text-pink-300">Vision</h3>
              <p className="text-slate-300 leading-relaxed">
                A future where every African youth has the opportunity to learn, build, and innovate with technology, contributing to a globally competitive tech ecosystem that addresses local and international challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'Excellence',
                description: 'Committed to delivering world-class education and maintaining the highest standards in everything we do.'
              },
              {
                title: 'Accessibility',
                description: 'Making quality tech education available and affordable to learners regardless of their background.'
              },
              {
                title: 'Innovation',
                description: 'Constantly evolving our teaching methods and curriculum to stay ahead of industry trends.'
              },
              {
                title: 'Community',
                description: 'Building strong networks of learners, mentors, and industry professionals supporting each other.'
              },
              {
                title: 'Impact',
                description: 'Measuring success not just in knowledge transferred, but in lives transformed and problems solved.'
              },
              {
                title: 'Integrity',
                description: 'Operating with transparency, honesty, and ethical practices in all our interactions and teachings.'
              }
            ].map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
              >
                <h3 className="text-xl font-bold mb-3 text-purple-300">{value.title}</h3>
                <p className="text-slate-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>
          <p className="text-xl text-slate-300 mb-8">
            Interested in collaboration, speaking engagements, or mentorship opportunities? I'd love to hear from you.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}