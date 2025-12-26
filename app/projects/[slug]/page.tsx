import React from 'react';
import Link from 'next/link';
import { type Metadata } from 'next';
import { ExternalLink, Github, ArrowLeft, CheckCircle } from 'lucide-react';
import { projects } from '@/lib/data';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectDetail({ params }: PageProps) {
  // Resolve the params promise
  const resolvedParams = await params;
  const project = projects.find(p => p.slug === resolvedParams.slug);
  
  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects" className="text-purple-400 hover:text-purple-300">
            Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  // Create structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": project.title,
    "description": project.fullDescription,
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
      "name": "Sixtus Agbakwuru",
      "url": "https://www.sixtusagbakwuru.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.sixtusagbakwuru.com/logo.png" // Add your actual logo URL
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.sixtusagbakwuru.com/courses/${project.slug}`
    },
    //"articleSection": course.category,
    "articleBody": project.fullDescription.replace(/<[^>]*>/g, ''), // Strip HTML tags
    "wordCount": project.fullDescription.split(/\s+/).length,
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
          href="/projects"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Projects
        </Link>
      </div>

      {/* Project Header */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                {project.title}
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed mb-6">
                {project.fullDescription}
              </p>
              <div className="flex gap-4 mb-8">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold inline-flex items-center"
                  >
                    View Live <ExternalLink className="ml-2 w-4 h-4" />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold inline-flex items-center border border-purple-500/30"
                  >
                    <Github className="mr-2 w-5 h-5" /> View Code
                  </a>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-purple-900/40 text-purple-300 rounded-full text-sm border border-purple-500/30 font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
              <img 
                src={project.image}
                alt={project.title}
                className="relative w-full rounded-2xl shadow-2xl border border-purple-500/30"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 flex items-start"
              >
                <CheckCircle className="w-6 h-6 text-purple-400 mr-4 flex-shrink-0 mt-1" />
                <p className="text-slate-300 text-lg">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-purple-900/40 to-slate-800/40 backdrop-blur-sm rounded-2xl p-12 border border-purple-500/30 text-center">
            <h2 className="text-3xl font-bold mb-4 text-purple-300">Project Impact</h2>
            <p className="text-2xl text-white font-semibold">{project.impact}</p>
          </div>
        </div>
      </section>

      {/* More Projects */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            More Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects
              .filter(p => p.slug !== project.slug)
              .slice(0, 3)
              .map((proj, index) => (
                <Link
                  key={index}
                  href={`/projects/${proj.slug}`}
                  className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      {proj.title}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}


export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Add Metadata type to function
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // Resolve the params promise
  const resolvedParams = await params;
  const project = projects.find(p => p.slug === resolvedParams.slug);
  
  if (!project) {
    return {
      title: 'Blog Post Not Found - Spraditech Digital Solutions',
    };
  }

  return {
    title: `${project.title} - Sixtus Agbakwuru`,
    description: project.description,
   // keywords: post.tags.join(', '),
    authors: [{ name: "Sixtus Agbakwuru" }],
    openGraph: {
      title: project.title,
      description: project.description,
     // images: [course.image],
      type: 'article',
      //publishedTime: post.date,
      authors: ["Sixtus Agbakwuru"],
    },
  };
}