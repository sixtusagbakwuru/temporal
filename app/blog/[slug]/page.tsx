import React from 'react';
import Link from 'next/link';
import { type Metadata } from 'next';
import { ArrowLeft, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { blogPosts } from '@/lib/data';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPostPage({ params }: PageProps) {
  // Resolve the params promise
  const resolvedParams = await params;
  const post = blogPosts.find(p => p.slug === resolvedParams.slug);

  
  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-purple-400 hover:text-purple-300">
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Create structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.image,
    "datePublished": post.date,
    "dateModified": post.date, // Use same as published if no modification date
    "author": {
      "@type": "Person",
      "name": post.author,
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
      "@id": `https://www.sixtusagbakwuru.com/blog/${post.slug}`
    },
    "articleSection": post.category,
    "articleBody": post.content.replace(/<[^>]*>/g, ''), // Strip HTML tags
    "wordCount": post.content.split(/\s+/).length,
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
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <Link 
          href="/blog"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Blog
        </Link>
      </div>

      {/* Article Header */}
      <article className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Category and Meta */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-2 bg-purple-900/40 text-purple-300 rounded-full text-sm border border-purple-500/30 font-semibold">
              {post.category}
            </span>
            <span className="text-slate-400 flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              {post.date}
            </span>
            <span className="text-slate-400 flex items-center">
              <Clock className="w-4 h-4 mr-2" />
              {post.readTime}
            </span>
            <span className="text-slate-400 flex items-center">
              <User className="w-4 h-4 mr-2" />
              {post.author}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
            {post.title}
          </h1>

          {/* Featured Image */}
          <div className="relative group mb-12">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            <img 
              src={post.image}
              alt={post.title}
              className="relative w-full rounded-2xl shadow-2xl border border-purple-500/30"
            />
          </div>

          {/* Share Buttons */}
          <div className="flex items-center gap-4 mb-12 pb-12 border-b border-purple-500/20">
            <span className="text-slate-400 flex items-center font-semibold">
              <Share2 className="w-4 h-4 mr-2" />
              Share:
            </span>
            <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Facebook className="w-5 h-5 text-blue-400" />
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Twitter className="w-5 h-5 text-sky-400" />
            </a>
            <a href="#" className="p-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">
              <Linkedin className="w-5 h-5 text-blue-500" />
            </a>
          </div>

          {/* Article Content */}
          <div 
            className="prose prose-invert prose-lg max-w-none prose-headings:bg-gradient-to-r prose-headings:from-purple-400 prose-headings:to-pink-400 prose-headings:bg-clip-text prose-headings:text-transparent prose-p:text-slate-300 prose-p:leading-relaxed prose-a:text-purple-400 prose-a:no-underline hover:prose-a:text-purple-300"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>

      {/* Author Bio */}
      <section className="py-12 px-4 bg-slate-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <div className="flex items-start gap-6">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
                alt="Sixtus Agbakwuru"
                className="w-24 h-24 rounded-full object-cover border-4 border-purple-500/50"
              />
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">About the Author</h3>
                <p className="text-purple-300 mb-3">Sixtus Agbakwuru</p>
                <p className="text-slate-300 leading-relaxed">
                  Solutions Architect, Tech Educator, and Founder of spraditech.ng and SpradApp. Passionate about empowering the next generation of tech leaders across Africa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Related Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts
              .filter(p => p.slug !== post.slug)
              .slice(0, 3)
              .map((relatedPost, index) => (
                <Link
                  key={index}
                  href={`/blog/${relatedPost.slug}`}
                  className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl overflow-hidden border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
                >
                  <div className="aspect-video relative overflow-hidden">
                    <img 
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <span className="px-3 py-1 bg-purple-900/40 text-purple-300 rounded-full text-xs border border-purple-500/30 inline-block mb-2">
                      {relatedPost.category}
                    </span>
                    <h3 className="text-lg font-bold text-white group-hover:text-purple-300 transition-colors">
                      {relatedPost.title}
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
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

// Add Metadata type to function
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // Resolve the params promise
  const resolvedParams = await params;
  const post = blogPosts.find(p => p.slug === resolvedParams.slug);
  
  if (!post) {
    return {
      title: 'Blog Post Not Found - Spraditech Digital Solutions',
    };
  }

  return {
    title: `${post.title} - Spraditech Digital Solutions Blog`,
    description: post.excerpt,
   // keywords: post.tags.join(', '),
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: [post.image],
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}