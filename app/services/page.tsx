import React from 'react';
import Link from 'next/link';
import { Briefcase, Users, Code, Shield, Mic, CheckCircle, ArrowRight, Award } from 'lucide-react';
import { services } from '@/lib/data';

export default function Services() {
  const iconMap = {
    Briefcase,
    Users,
    Code,
    Shield,
    Mic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Services
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed mb-8">
            Comprehensive technology services designed to help individuals and organizations thrive in the digital age. From consulting to custom development, I provide expert solutions tailored to your needs.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            Get Started
          </Link>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Why Work With Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                title: '8+ Years Experience',
                description: 'Proven track record across multiple tech domains'
              },
              {
                icon: Users,
                title: '10,000+ Students',
                description: 'Successfully trained thousands of professionals'
              },
              {
                icon: CheckCircle,
                title: '100+ Projects',
                description: 'Delivered successful solutions for diverse clients'
              },
              {
                icon: Briefcase,
                title: 'Industry Expert',
                description: 'Deep expertise in latest technologies and trends'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center"
              >
                <item.icon className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Service Offerings
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] || Briefcase;
              return (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 flex flex-col"
                >
                  <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-10 h-10 text-purple-400" />
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-3 text-purple-300 group-hover:text-purple-200 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-300 mb-6 flex-grow">
                    {service.shortDescription}
                  </p>
                  
                  <div className="mb-6 pb-6 border-b border-purple-500/20">
                    <p className="text-sm text-slate-400 mb-2">Starting at</p>
                    <p className="text-2xl font-bold text-white">{service.pricing}</p>
                  </div>
                  
                  <Link
                    href={`/services/${service.slug}`}
                    className="w-full px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-center font-semibold flex items-center justify-center gap-2"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            How We Work Together
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Discovery Call',
                description: 'We discuss your needs, goals, and challenges in detail'
              },
              {
                step: '02',
                title: 'Proposal',
                description: 'Receive a detailed proposal with scope, timeline, and pricing'
              },
              {
                step: '03',
                title: 'Execution',
                description: 'We work together to deliver your project with regular updates'
              },
              {
                step: '04',
                title: 'Support',
                description: 'Ongoing support and maintenance to ensure continued success'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center relative"
              >
                <div className="text-6xl font-bold text-purple-500/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                <p className="text-slate-400">{item.description}</p>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-purple-500/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Client Success Stories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'TechStart Nigeria',
                role: 'CEO',
                text: 'Sixtus helped us scale our platform from 100 to 10,000 users. His technical expertise and strategic guidance were invaluable.',
                type: 'Consulting'
              },
              {
                name: 'Edulearn Africa',
                role: 'CTO',
                text: 'The corporate training transformed our development team. Productivity increased by 40% within 3 months.',
                type: 'Training'
              },
              {
                name: 'FinanceHub',
                role: 'Product Manager',
                text: 'From concept to launch in 8 weeks. The custom development service exceeded all our expectations.',
                type: 'Development'
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-bold text-white">{testimonial.name}</h4>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                  </div>
                  <span className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-xs border border-purple-500/30">
                    {testimonial.type}
                  </span>
                </div>
                <p className="text-slate-300 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's discuss how I can help you achieve your technology goals. Schedule a free consultation today.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/contact"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              Schedule Consultation
            </Link>
            <Link 
              href="/projects"
              className="px-8 py-3 bg-white text-purple-900 hover:bg-slate-100 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}