import React from 'react';
import Link from 'next/link';
import { Mail, Linkedin, Github, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-purple-500/20 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Sixtus Agbakwuru
            </h3>
            <p className="text-slate-400">
              Empowering the next generation of tech leaders across Africa
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/about" className="hover:text-purple-400">About</Link></li>
              <li><Link href="/expertise" className="hover:text-purple-400">Expertise</Link></li>
              <li><Link href="/projects" className="hover:text-purple-400">Projects</Link></li>
              <li><Link href="/courses" className="hover:text-purple-400">Courses</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/blog" className="hover:text-purple-400">Blog</Link></li>
              <li><Link href="/contact" className="hover:text-purple-400">Contact</Link></li>
              <li><a href="https://spraditech.ng" className="hover:text-purple-400">spraditech.ng</a></li>
              <li><a href="#" className="hover:text-purple-400">SpradApp</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Mail size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Linkedin size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Github size={24} />
              </a>
              <a href="#" className="text-slate-400 hover:text-purple-400 transition-colors">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-400">
          <p>&copy; {new Date().getFullYear()} Sixtus Agbakwuru. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}