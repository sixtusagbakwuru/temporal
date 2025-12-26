import React from 'react';
import Link from 'next/link';
import { type Metadata } from 'next';
import { ArrowLeft, Briefcase, Users, Code, Shield, Mic, CheckCircle, Clock, DollarSign, Package } from 'lucide-react';
import { services } from '@/lib/data';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ServiceDetail({ params }: PageProps) {
  // Resolve the params promise
  const resolvedParams = await params;
  const service = services.find(p => p.slug === resolvedParams.slug);
  
  if (!service) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Service Not Found</h1>
          <Link href="/services" className="text-purple-400 hover:text-purple-300">
            Back to Services
          </Link>
        </div>
      </div>
    );
  }

  const iconMap = {
    Briefcase,
    Users,
    Code,
    Shield,
    Mic
  };
  
  const Icon = iconMap[service.icon as keyof typeof iconMap] || Briefcase;

  // Create structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": service.title,
    "description": service.description,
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
      "@id": `https://www.sixtusagbakwuru.com/services/${service.slug}`
    },
    //"articleSection": course.category,
    "articleBody": service.description.replace(/<[^>]*>/g, ''), // Strip HTML tags
    "wordCount": service.description.split(/\s+/).length,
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
          href="/services"
          className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Services
        </Link>
      </div>

      {/* Service Header */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center">
                  <Icon className="w-10 h-10 text-purple-400" />
                </div>
                <div>
                  <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    {service.title}
                  </h1>
                </div>
              </div>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-8">
                {service.description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <DollarSign className="w-6 h-6 text-purple-400 mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Pricing</p>
                  <p className="text-lg font-bold">{service.pricing}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <Clock className="w-6 h-6 text-purple-400 mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Duration</p>
                  <p className="text-lg font-bold">{service.duration}</p>
                </div>
                <div className="bg-slate-800/50 rounded-lg p-4">
                  <Package className="w-6 h-6 text-purple-400 mb-2" />
                  <p className="text-sm text-slate-400 mb-1">Type</p>
                  <p className="text-lg font-bold capitalize">{service.id}</p>
                </div>
              </div>
            </div>
            
            {/* Booking Card */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-slate-800/80 to-pink-900/30 backdrop-blur-sm rounded-2xl p-8 border border-pink-500/30 sticky top-24">
                <h3 className="text-2xl font-bold mb-4 text-white">Get Started</h3>
                <p className="text-slate-300 mb-6">
                  Ready to work together? Schedule a free consultation to discuss your needs.
                </p>
                <Link 
                  href="/contact"
                  className="block w-full px-6 py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold text-center mb-4"
                >
                  Schedule Consultation
                </Link>
                <Link 
                  href="/contact"
                  className="block w-full px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-center font-semibold"
                >
                  Request Quote
                </Link>
                
                <div className="mt-6 pt-6 border-t border-pink-500/20">
                  <h4 className="font-semibold mb-3 text-white">Quick Facts:</h4>
                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Free initial consultation
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Flexible payment options
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      100% satisfaction guarantee
                    </li>
                    <li className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-pink-400 mr-2 flex-shrink-0" />
                      Ongoing support included
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            What's Included
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {service.features.map((feature, index) => (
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

      {/* Deliverables */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Deliverables
          </h2>
          <div className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <p className="text-slate-300 text-lg mb-6">
              Upon completion of this engagement, you will receive:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {service.deliverables.map((deliverable, index) => (
                <div
                  key={index}
                  className="flex items-start bg-slate-900/50 rounded-lg p-4"
                >
                  <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-purple-400 font-bold text-sm">{index + 1}</span>
                  </div>
                  <p className="text-slate-300">{deliverable}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ideal For */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            This Service Is Perfect For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.idealFor.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center"
              >
                <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-6 h-6 text-purple-400" />
                </div>
                <p className="text-slate-300">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                question: "How do we get started?",
                answer: "Simply schedule a free consultation through the contact form. We'll discuss your needs, goals, and how I can best help you achieve them."
              },
              {
                question: "What's your availability?",
                answer: "I work with a limited number of clients at a time to ensure quality. Current availability varies, but I typically have openings within 2-4 weeks."
              },
              {
                question: "Do you offer payment plans?",
                answer: "Yes! For larger projects, I offer flexible payment plans with milestone-based payments. We'll discuss options during our consultation."
              },
              {
                question: "What if I'm not satisfied?",
                answer: "Your satisfaction is my priority. I offer revisions and will work with you until you're completely satisfied with the results."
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

      {/* Other Services */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Other Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services
              .filter(s => s.slug !== service.slug)
              .slice(0, 3)
              .map((s, index) => {
                const OtherIcon = iconMap[s.icon as keyof typeof iconMap] || Briefcase;
                return (
                  <Link
                    key={index}
                    href={`/services/${s.slug}`}
                    className="group bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
                  >
                    <OtherIcon className="w-10 h-10 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                    <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors mb-2">
                      {s.title}
                    </h3>
                    <p className="text-slate-400 text-sm mb-3">{s.shortDescription}</p>
                    <p className="text-purple-400 text-sm font-semibold">{s.pricing}</p>
                  </Link>
                );
              })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-gradient-to-r from-purple-900/50 to-pink-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work Together?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's turn your vision into reality. Schedule a free consultation to get started.
          </p>
          <Link 
            href="/contact"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            Schedule Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}


export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Add Metadata type to function
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  // Resolve the params promise
  const resolvedParams = await params;
  const service = services.find(p => p.slug === resolvedParams.slug);
  
  if (!service) {
    return {
      title: 'Service Not Found - Sixtus Agbakwuru',
    };
  }

  return {
    title: `${service.title} - Spraditech Digital Solutions Blog`,
    description: service.description,
   // keywords: post.tags.join(', '),
    authors: [{ name: "Sixtus Agbakwuru" }],
    openGraph: {
      title: service.title,
      description: service.description,
     // images: [course.image],
      type: 'article',
      //publishedTime: post.date,
      authors: ["Sixtus Agbakwuru"],
    },
  };
}