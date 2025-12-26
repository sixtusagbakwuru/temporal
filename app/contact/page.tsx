import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Send, MessageSquare, Calendar } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Get In Touch
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            Have a question, collaboration opportunity, or just want to connect? I'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                <h2 className="text-2xl font-bold mb-6 text-purple-300">Contact Information</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Email</p>
                      <a href="mailto:sixtus@spraditech.ng" className="text-white hover:text-purple-300 transition-colors">
                        sixtus@spraditech.ng
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Phone</p>
                      <a href="tel:+2348012345678" className="text-white hover:text-purple-300 transition-colors">
                        +234 801 234 5678
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-slate-400 text-sm mb-1">Location</p>
                      <p className="text-white">Lagos, Nigeria</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-purple-500/20">
                  <h3 className="text-lg font-semibold mb-4 text-white">Follow Me</h3>
                  <div className="flex gap-3">
                    <a href="#" className="w-12 h-12 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                      <Linkedin className="w-5 h-5 text-purple-400" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                      <Github className="w-5 h-5 text-purple-400" />
                    </a>
                    <a href="#" className="w-12 h-12 bg-purple-500/20 hover:bg-purple-500/30 rounded-lg flex items-center justify-center transition-colors">
                      <Twitter className="w-5 h-5 text-purple-400" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-2xl p-6 border border-pink-500/20">
                <h3 className="text-lg font-semibold mb-4 text-white">Quick Actions</h3>
                <div className="space-y-3">
                  <a 
                    href="#" 
                    className="flex items-center gap-3 p-3 bg-pink-900/20 hover:bg-pink-900/30 rounded-lg transition-colors group"
                  >
                    <Calendar className="w-5 h-5 text-pink-400" />
                    <span className="text-slate-300 group-hover:text-white">Schedule a Call</span>
                  </a>
                  <a 
                    href="/courses" 
                    className="flex items-center gap-3 p-3 bg-pink-900/20 hover:bg-pink-900/30 rounded-lg transition-colors group"
                  >
                    <MessageSquare className="w-5 h-5 text-pink-400" />
                    <span className="text-slate-300 group-hover:text-white">Join a Course</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                <h2 className="text-3xl font-bold mb-8 text-white">Send Me a Message</h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-semibold mb-2 text-slate-300">
                        First Name *
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-colors"
                        placeholder="John"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-semibold mb-2 text-slate-300">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-colors"
                        placeholder="Doe"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2 text-slate-300">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-colors"
                      placeholder="john@example.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2 text-slate-300">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-colors"
                      placeholder="+234 800 000 0000"
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold mb-2 text-slate-300">
                      Subject *
                    </label>
                    <select
                      id="subject"
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white focus:outline-none focus:border-purple-400 transition-colors"
                      required
                    >
                      <option value="">Select a subject</option>
                      <option value="course">Course Inquiry</option>
                      <option value="mentorship">Mentorship</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="speaking">Speaking Engagement</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2 text-slate-300">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      rows={6}
                      className="w-full px-4 py-3 rounded-lg bg-slate-900/50 border border-purple-500/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-400 transition-colors resize-none"
                      placeholder="Tell me about your inquiry..."
                      required
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold text-lg flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "How long does it take to get a response?",
                answer: "I typically respond to all inquiries within 24-48 hours during business days."
              },
              {
                question: "Do you offer one-on-one mentorship?",
                answer: "Yes! I offer personalized mentorship programs for individuals serious about advancing their tech careers. Contact me to discuss availability and pricing."
              },
              {
                question: "Can you speak at our event?",
                answer: "I'm always interested in speaking opportunities. Please provide details about your event, expected audience, and proposed dates in your message."
              },
              {
                question: "Do you consult for companies?",
                answer: "Yes, I provide consulting services for companies looking to build or improve their tech teams, implement new technologies, or develop training programs."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
              >
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-slate-300">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-12 border border-purple-500/30">
            <h2 className="text-4xl font-bold mb-4 text-white">Prefer to Connect Elsewhere?</h2>
            <p className="text-xl text-slate-300 mb-8">
              Find me on your favorite social platform or check out my latest courses and projects.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://spraditech.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
              >
                Visit spraditech.ng
              </a>
              <a 
                href="#"
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold border border-purple-500/30"
              >
                Check Out SpradApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}