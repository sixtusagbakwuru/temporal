import React from 'react';
import Link from 'next/link';
import { ChevronDown, Code, Database, Shield, Cpu, Globe, Cloud, ArrowRight, BookOpen, Star } from 'lucide-react';
import { expertise, projects, courses, testimonials, blogPosts } from '@/lib/data';

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 pt-16">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            {/* Profile Image */}
            <div className="mb-8 flex justify-center">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                  alt="Sixtus Agbakwuru"
                  className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-purple-500/50 shadow-2xl"
                />
              </div>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Sixtus Agbakwuru
            </h1>
            <p className="text-xl md:text-2xl text-purple-300 mb-2">
              Solutions Architect | Tech Educator | Innovator
            </p>
            <p className="text-lg text-slate-300 mb-8">
              Empowering the next generation of tech leaders across Africa
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link 
                href="/courses"
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
              >
                View Courses
              </Link>
              <Link 
                href="/contact"
                className="px-8 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold border border-purple-500/30"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Expertise Overview */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Areas of Expertise
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertise.slice(0, 6).map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:scale-105"
              >
                <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                  {/* Icon placeholder */}
                  <div className="w-8 h-8 bg-purple-400 rounded"></div>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              href="/expertise"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              View All Expertise <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.slice(0, 4).map((project, index) => (
              <Link
                key={index}
                href={`/projects/${project.slug}`}
                className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-purple-300 group-hover:text-purple-200">{project.title}</h3>
                  <p className="text-slate-300 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-sm border border-purple-500/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              href="/projects"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              View All Projects <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Courses */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Popular Courses
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <Link
                key={index}
                href={`/courses/${course.slug}`}
                className="group bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-xl p-6 border border-pink-500/20 hover:border-pink-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <BookOpen className="w-8 h-8 text-pink-400" />
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                    <span className="text-sm text-white font-semibold">{course.rating}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-pink-300 mb-2 group-hover:text-pink-200">{course.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{course.description}</p>
                <div className="flex justify-between items-center text-xs text-slate-400">
                  <span>{course.students}</span>
                  <span>{course.duration}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              href="/courses"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              View All Courses <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Latest from the Blog
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts.map((post, index) => (
              <Link
                key={index}
                href={`/blog/${post.slug}`}
                className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-xs border border-purple-500/30">
                      {post.category}
                    </span>
                    <span className="text-slate-400 text-xs">{post.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-purple-300 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-slate-300 text-sm mb-3">{post.excerpt}</p>
                  <p className="text-slate-400 text-xs">{post.date}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              href="/blog"
              className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
            >
              Read More Articles <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            What People Say
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-300 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ventures Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            My Ventures
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
              <h3 className="text-2xl font-bold mb-4 text-purple-300">spraditech.ng</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                A comprehensive tech education platform providing cutting-edge courses, mentorship, and resources to aspiring technologists across Nigeria and beyond. Focused on bridging the skills gap in emerging technologies.
              </p>
              <a 
                href="https://spraditech.ng" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
              >
                Visit Website <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
            <div className="bg-gradient-to-br from-pink-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/30 hover:border-pink-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/20">
              <h3 className="text-2xl font-bold mb-4 text-pink-300">SpradApp</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                An innovative educational hub connecting students across Nigerian campuses. SpradApp creates a unified platform for collaboration, resource sharing, and community building, fostering a nationwide network of student innovators.
              </p>
              <a 
                href="#" 
                className="inline-flex items-center text-pink-400 hover:text-pink-300 transition-colors"
              >
                Learn More <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Tech Career?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of students who have already started their journey to becoming world-class technologists.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/courses"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Explore Courses
            </Link>
            <Link 
              href="/contact"
              className="px-8 py-3 bg-white text-purple-900 hover:bg-slate-100 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}


// 'use client'
// import React, { useState, useEffect } from 'react';
// import { Menu, X, Mail, Linkedin, Github, Twitter, ChevronDown, Code, Database, Shield, Cpu, Globe, Cloud, BookOpen, Star, ExternalLink, Calendar, User, Award, Play } from 'lucide-react';

// export default function Home() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [scrolled, setScrolled] = useState(false);

//   useEffect(() => {
//     const handleScroll = () => setScrolled(window.scrollY > 50);
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const expertise = [
//     { icon: Code, title: 'Software Engineering', desc: 'Full-stack development and architecture' },
//     { icon: Database, title: 'Data Science & AI', desc: 'Machine learning and analytics' },
//     { icon: Shield, title: 'Cybersecurity', desc: 'Security architecture and best practices' },
//     { icon: Cpu, title: 'IoT', desc: 'Connected devices and smart systems' },
//     { icon: Globe, title: 'Web3', desc: 'Blockchain and decentralized tech' },
//     { icon: Cloud, title: 'DevOps & Cloud', desc: 'Infrastructure and deployment automation' }
//   ];

//   const projects = [
//     {
//       title: 'SpradApp Platform',
//       desc: 'Educational hub connecting students across Nigerian campuses with real-time collaboration features',
//       tech: ['React', 'Node.js', 'MongoDB', 'WebSocket'],
//       link: '#'
//     },
//     {
//       title: 'AI-Powered Learning Assistant',
//       desc: 'Machine learning model that personalizes educational content based on student performance',
//       tech: ['Python', 'TensorFlow', 'Flask', 'PostgreSQL'],
//       link: '#'
//     },
//     {
//       title: 'IoT Campus Security System',
//       desc: 'Smart security solution for educational institutions using IoT sensors and real-time monitoring',
//       tech: ['Arduino', 'MQTT', 'React', 'AWS IoT'],
//       link: '#'
//     },
//     {
//       title: 'Blockchain Certification Platform',
//       desc: 'Decentralized platform for issuing and verifying educational certificates',
//       tech: ['Solidity', 'Ethereum', 'Web3.js', 'IPFS'],
//       link: '#'
//     }
//   ];

//   const courses = [
//     {
//       title: 'Full-Stack Web Development Masterclass',
//       students: '2,500+',
//       duration: '12 weeks',
//       level: 'Beginner to Advanced',
//       topics: ['React', 'Node.js', 'Database Design', 'Cloud Deployment']
//     },
//     {
//       title: 'Data Science & Machine Learning',
//       students: '1,800+',
//       duration: '10 weeks',
//       level: 'Intermediate',
//       topics: ['Python', 'TensorFlow', 'Data Analysis', 'ML Algorithms']
//     },
//     {
//       title: 'Cybersecurity Fundamentals',
//       students: '1,200+',
//       duration: '8 weeks',
//       level: 'Beginner',
//       topics: ['Network Security', 'Ethical Hacking', 'Threat Analysis', 'Security Tools']
//     },
//     {
//       title: 'Cloud Architecture & DevOps',
//       students: '1,500+',
//       duration: '10 weeks',
//       level: 'Intermediate to Advanced',
//       topics: ['AWS/Azure', 'Docker', 'Kubernetes', 'CI/CD Pipelines']
//     }
//   ];

//   const blogPosts = [
//     {
//       title: 'The Future of Tech Education in Africa',
//       date: 'Dec 15, 2024',
//       category: 'Education',
//       excerpt: 'Exploring how technology is transforming education across African universities and the opportunities ahead...',
//       readTime: '5 min read'
//     },
//     {
//       title: 'Building Scalable Applications with Microservices',
//       date: 'Dec 10, 2024',
//       category: 'Software Architecture',
//       excerpt: 'A deep dive into microservices architecture patterns and best practices for modern applications...',
//       readTime: '8 min read'
//     },
//     {
//       title: 'AI and Machine Learning: Practical Applications',
//       date: 'Dec 5, 2024',
//       category: 'AI/ML',
//       excerpt: 'Real-world use cases of AI and machine learning in solving everyday problems in African contexts...',
//       readTime: '6 min read'
//     }
//   ];

//   const testimonials = [
//     {
//       name: 'Chioma Okonkwo',
//       role: 'Software Engineer at Andela',
//       text: 'Sixtus\'s mentorship and courses transformed my career. His practical approach to teaching complex concepts made all the difference.',
//       avatar: 'CO'
//     },
//     {
//       name: 'Ibrahim Mohammed',
//       role: 'Data Scientist at Kuda Bank',
//       text: 'The Data Science course was exceptional. Sixtus has a unique ability to break down complex algorithms into understandable concepts.',
//       avatar: 'IM'
//     },
//     {
//       name: 'Ngozi Eze',
//       role: 'Cybersecurity Analyst',
//       text: 'SpradApp connected me with opportunities I never knew existed. The platform is a game-changer for Nigerian students.',
//       avatar: 'NE'
//     },
//     {
//       name: 'David Adeleke',
//       role: 'Full-Stack Developer',
//       text: 'Sixtus doesn\'t just teach technology; he inspires innovation. His courses are practical, relevant, and industry-focused.',
//       avatar: 'DA'
//     }
//   ];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white">
//       {/* Navigation */}
//       <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center h-16">
//             <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//               SA
//             </div>
            
//             {/* Desktop Menu */}
//             <div className="hidden md:flex space-x-8">
//               {['About', 'Expertise', 'Projects', 'Courses', 'Blog', 'Testimonials', 'Contact'].map((item) => (
//                 <a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className="hover:text-purple-400 transition-colors duration-300"
//                 >
//                   {item}
//                 </a>
//               ))}
//             </div>

//             {/* Mobile Menu Button */}
//             <button
//               className="md:hidden"
//               onClick={() => setIsMenuOpen(!isMenuOpen)}
//             >
//               {isMenuOpen ? <X /> : <Menu />}
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isMenuOpen && (
//           <div className="md:hidden bg-slate-900/95 backdrop-blur-sm">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {['About', 'Expertise', 'Projects', 'Courses', 'Blog', 'Testimonials', 'Contact'].map((item) => (
//                 <a
//                   key={item}
//                   href={`#${item.toLowerCase()}`}
//                   className="block px-3 py-2 hover:bg-purple-900/30 rounded-md transition-colors"
//                   onClick={() => setIsMenuOpen(false)}
//                 >
//                   {item}
//                 </a>
//               ))}
//             </div>
//           </div>
//         )}
//       </nav>

//       {/* Hero Section */}
//       <section className="min-h-screen flex items-center justify-center px-4 pt-16">
//         <div className="max-w-4xl mx-auto text-center">
//           <div className="mb-8 animate-fade-in">
//             {/* Profile Image */}
//             <div className="mb-8 flex justify-center">
//               <div className="relative group">
//                 <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
//                 <img
//                   src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
//                   alt="Sixtus Agbakwuru"
//                   className="relative w-48 h-48 md:w-56 md:h-56 rounded-full object-cover border-4 border-purple-500/50 shadow-2xl"
//                 />
//               </div>
//             </div>
            
//             <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
//               Sixtus Agbakwuru
//             </h1>
//             <p className="text-xl md:text-2xl text-purple-300 mb-2">
//               Solutions Architect | Tech Educator | Innovator
//             </p>
//             <p className="text-lg text-slate-300">
//               Empowering the next generation of tech leaders across Africa
//             </p>
//           </div>
          
//           <div className="flex justify-center space-x-6 mb-12">
//             <a href="#contact" className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-all duration-300 hover:scale-110">
//               <Mail size={24} />
//             </a>
//             <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
//               <Linkedin size={24} />
//             </a>
//             <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
//               <Github size={24} />
//             </a>
//             <a href="#" className="p-3 bg-slate-800 hover:bg-slate-700 rounded-full transition-all duration-300 hover:scale-110">
//               <Twitter size={24} />
//             </a>
//           </div>

//           <a href="#about" className="inline-block animate-bounce">
//             <ChevronDown size={32} className="text-purple-400" />
//           </a>
//         </div>
//       </section>

//       {/* About Section */}
//       <section id="about" className="py-20 px-4">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             About Me
//           </h2>
          
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center mb-12">
//             <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-2xl border border-purple-500/20">
//               <p className="text-lg text-slate-300 leading-relaxed mb-6">
//                 As a Solutions Architect and Tech Educator, I'm passionate about bridging the gap between cutting-edge technology and practical implementation. My journey in tech spans across multiple domains, from software engineering to emerging technologies like Web3 and IoT.
//               </p>
//               <p className="text-lg text-slate-300 leading-relaxed">
//                 Through my ventures like <span className="text-purple-400 font-semibold">spraditech.ng</span> and <span className="text-purple-400 font-semibold">SpradApp</span>, I'm committed to democratizing tech education and creating platforms that connect and empower students across Nigerian campuses, fostering a vibrant community of future tech leaders.
//               </p>
//             </div>

//             {/* Video Section */}
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
//               <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-purple-500/30 shadow-2xl">
//                 <div className="aspect-video relative">
//                   <video
//                     className="w-full h-full object-cover"
//                     poster="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&h=450&fit=crop"
//                     controls
//                   >
//                     <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
//                     Your browser does not support the video tag.
//                   </video>
//                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent pointer-events-none"></div>
//                 </div>
//                 <div className="p-4 bg-slate-900/50">
//                   <h3 className="text-lg font-semibold text-white flex items-center">
//                     <Play className="w-5 h-5 mr-2 text-purple-400" />
//                     Introduction to My Journey
//                   </h3>
//                   <p className="text-sm text-slate-400 mt-1">Learn about my vision for tech education in Africa</p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Expertise Section */}
//       <section id="expertise" className="py-20 px-4 bg-slate-900/50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Areas of Expertise
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             {expertise.map((item, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
//               >
//                 <item.icon className="w-12 h-12 text-purple-400 mb-4" />
//                 <h3 className="text-xl font-bold mb-2">{item.title}</h3>
//                 <p className="text-slate-400">{item.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Projects Section */}
//       <section id="projects" className="py-20 px-4">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Featured Projects
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {projects.map((project, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20"
//               >
//                 <h3 className="text-2xl font-bold mb-3 text-purple-300">{project.title}</h3>
//                 <p className="text-slate-300 mb-4">{project.desc}</p>
//                 <div className="flex flex-wrap gap-2 mb-4">
//                   {project.tech.map((tech, i) => (
//                     <span
//                       key={i}
//                       className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-sm border border-purple-500/30"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>
//                 <a
//                   href={project.link}
//                   className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
//                 >
//                   View Project <ExternalLink className="ml-2 w-4 h-4" />
//                 </a>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Courses Section */}
//       <section id="courses" className="py-20 px-4 bg-slate-900/50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Popular Courses
//           </h2>
//           <p className="text-center text-slate-300 mb-12 max-w-3xl mx-auto">
//             Comprehensive, industry-focused courses designed to take you from beginner to professional. Join thousands of students already transforming their careers.
//           </p>

//           {/* Featured Course Video */}
//           <div className="mb-12 max-w-4xl mx-auto">
//             <div className="relative group">
//               <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
//               <div className="relative bg-slate-800/80 backdrop-blur-sm rounded-2xl overflow-hidden border border-pink-500/30 shadow-2xl">
//                 <div className="aspect-video relative">
//                   <video
//                     className="w-full h-full object-cover"
//                     poster="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop"
//                     controls
//                   >
//                     <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4" />
//                     Your browser does not support the video tag.
//                   </video>
//                 </div>
//                 <div className="p-6 bg-gradient-to-br from-slate-900/90 to-pink-900/30">
//                   <h3 className="text-2xl font-bold text-white flex items-center mb-2">
//                     <Play className="w-6 h-6 mr-3 text-pink-400" />
//                     Course Preview: Full-Stack Web Development
//                   </h3>
//                   <p className="text-slate-300">Watch a sample lesson from our most popular course and see how we make complex concepts simple and practical.</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {courses.map((course, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-xl p-6 border border-pink-500/20 hover:border-pink-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/20"
//               >
//                 <div className="flex items-start justify-between mb-4">
//                   <h3 className="text-xl font-bold text-pink-300">{course.title}</h3>
//                   <BookOpen className="w-6 h-6 text-pink-400 flex-shrink-0 ml-2" />
//                 </div>
//                 <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
//                   <div>
//                     <p className="text-slate-400">Students</p>
//                     <p className="text-white font-semibold">{course.students}</p>
//                   </div>
//                   <div>
//                     <p className="text-slate-400">Duration</p>
//                     <p className="text-white font-semibold">{course.duration}</p>
//                   </div>
//                   <div>
//                     <p className="text-slate-400">Level</p>
//                     <p className="text-white font-semibold text-xs">{course.level}</p>
//                   </div>
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   {course.topics.map((topic, i) => (
//                     <span
//                       key={i}
//                       className="px-2 py-1 bg-pink-900/40 text-pink-300 rounded text-xs border border-pink-500/30"
//                     >
//                       {topic}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Blog Section */}
//       <section id="blog" className="py-20 px-4">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Latest Blog Posts
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//             {blogPosts.map((post, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 cursor-pointer"
//               >
//                 <div className="flex items-center justify-between mb-3">
//                   <span className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-xs border border-purple-500/30">
//                     {post.category}
//                   </span>
//                   <span className="text-slate-400 text-xs flex items-center">
//                     <Calendar className="w-3 h-3 mr-1" />
//                     {post.date}
//                   </span>
//                 </div>
//                 <h3 className="text-xl font-bold mb-3 text-white hover:text-purple-300 transition-colors">
//                   {post.title}
//                 </h3>
//                 <p className="text-slate-300 text-sm mb-4">{post.excerpt}</p>
//                 <div className="flex items-center justify-between">
//                   <span className="text-purple-400 text-sm">{post.readTime}</span>
//                   <a href="#" className="text-purple-400 hover:text-purple-300 transition-colors text-sm flex items-center">
//                     Read More <ExternalLink className="ml-1 w-3 h-3" />
//                   </a>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials Section */}
//       <section id="testimonials" className="py-20 px-4 bg-slate-900/50">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             What People Say
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {testimonials.map((testimonial, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
//               >
//                 <div className="flex items-center mb-4">
//                   <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold mr-4">
//                     {testimonial.avatar}
//                   </div>
//                   <div>
//                     <h4 className="font-bold text-white">{testimonial.name}</h4>
//                     <p className="text-sm text-slate-400">{testimonial.role}</p>
//                   </div>
//                 </div>
//                 <div className="flex mb-3">
//                   {[...Array(5)].map((_, i) => (
//                     <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                   ))}
//                 </div>
//                 <p className="text-slate-300 italic">"{testimonial.text}"</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Ventures Section */}
//       <section className="py-20 px-4">
//         <div className="max-w-6xl mx-auto">
//           <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             My Ventures
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//             <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20">
//               <h3 className="text-2xl font-bold mb-4 text-purple-300">spraditech.ng</h3>
//               <p className="text-slate-300 leading-relaxed">
//                 A comprehensive tech education platform providing cutting-edge courses, mentorship, and resources to aspiring technologists across Nigeria and beyond. Focused on bridging the skills gap in emerging technologies.
//               </p>
//             </div>
//             <div className="bg-gradient-to-br from-pink-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/30 hover:border-pink-400/60 transition-all duration-300 hover:shadow-2xl hover:shadow-pink-500/20">
//               <h3 className="text-2xl font-bold mb-4 text-pink-300">SpradApp</h3>
//               <p className="text-slate-300 leading-relaxed">
//                 An innovative educational hub connecting students across Nigerian campuses. SpradApp creates a unified platform for collaboration, resource sharing, and community building, fostering a nationwide network of student innovators.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Contact Section */}
//       <section id="contact" className="py-20 px-4 bg-slate-900/50">
//         <div className="max-w-4xl mx-auto text-center">
//           <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
//             Let's Connect
//           </h2>
//           <p className="text-xl text-slate-300 mb-12">
//             Interested in collaboration, speaking engagements, or just want to chat about tech? Reach out!
//           </p>
//           <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
//             <div className="flex flex-col items-center space-y-4">
//               <Mail className="w-16 h-16 text-purple-400" />
//               <p className="text-slate-300">Get in touch via email or connect on social media</p>
//               <div className="flex space-x-4 mt-6">
//                 <a href="#" className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all duration-300 hover:scale-105">
//                   Send Email
//                 </a>
//                 <a href="#" className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all duration-300 hover:scale-105">
//                   LinkedIn
//                 </a>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Footer */}
//       <footer className="py-8 px-4 border-t border-purple-500/20">
//         <div className="max-w-6xl mx-auto text-center text-slate-400">
//           <p>&copy; 2024 Sixtus Agbakwuru. All rights reserved.</p>
//         </div>
//       </footer>
//     </div>
//   );
// }