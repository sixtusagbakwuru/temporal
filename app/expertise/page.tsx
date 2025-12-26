import React from 'react';
import Link from 'next/link';
import { Code, Database, Shield, Cpu, Globe, Cloud, CheckCircle } from 'lucide-react';
import { expertise } from '@/lib/data';

export default function Expertise() {
  const iconMap = {
    Code,
    Database,
    Shield,
    Cpu,
    Globe,
    Cloud
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pt-20">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Areas of Expertise
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed">
            With extensive experience across multiple technology domains, I bring a holistic approach to solving complex technical challenges and teaching the next generation of technologists.
          </p>
        </div>
      </section>

      {/* Expertise Details */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {expertise.map((item, index) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20 hover:border-purple-400/50 transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-purple-500/20 rounded-xl flex items-center justify-center">
                      <Icon className="w-10 h-10 text-purple-400" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-3xl font-bold mb-3 text-purple-300">{item.title}</h2>
                    <p className="text-lg text-slate-300 mb-4">{item.details}</p>
                    
                    {/* Additional details specific to each expertise */}
                    <div className="mt-6">
                      <h3 className="text-xl font-semibold mb-3 text-white">Key Skills & Technologies</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {getSkills(item.id).map((skill, i) => (
                          <div key={i} className="flex items-center text-slate-300">
                            <CheckCircle className="w-5 h-5 text-purple-400 mr-2 flex-shrink-0" />
                            <span>{skill}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Certifications & Recognition */}
      <section className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Certifications & Recognition
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'AWS Certified Solutions Architect',
              'Google Cloud Professional',
              'Certified Ethical Hacker (CEH)',
              'Microsoft Azure Administrator',
              'Kubernetes Administrator (CKA)',
              'Blockchain Developer Certification'
            ].map((cert, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800/80 to-purple-900/30 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center"
              >
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-purple-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">{cert}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Learn?</h2>
          <p className="text-xl text-slate-300 mb-8">
            Explore my courses and start mastering these technologies today.
          </p>
          <Link 
            href="/courses"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-all duration-300 hover:scale-105 font-semibold"
          >
            View Courses
          </Link>
        </div>
      </section>
    </div>
  );
}

// Helper function for expertise skills
function getSkills(expertiseId: string): string[] {
  const skillsMap: { [key: string]: string[] } = {
    'software-engineering': [
      'React, Next.js, Vue.js',
      'Node.js, Express, NestJS',
      'TypeScript, JavaScript, Python',
      'Microservices Architecture',
      'RESTful APIs & GraphQL',
      'Database Design (SQL & NoSQL)',
      'Testing & Quality Assurance',
      'Git & Version Control'
    ],
    'data-science': [
      'Python, R, SQL',
      'TensorFlow, PyTorch, Keras',
      'Pandas, NumPy, Scikit-learn',
      'Data Visualization (Matplotlib, Seaborn)',
      'Machine Learning Algorithms',
      'Deep Learning & Neural Networks',
      'Natural Language Processing',
      'Statistical Analysis & Modeling'
    ],
    'cybersecurity': [
      'Network Security & Protocols',
      'Penetration Testing (Kali Linux)',
      'Vulnerability Assessment',
      'Security Information & Event Management (SIEM)',
      'Cryptography & Encryption',
      'Incident Response & Forensics',
      'Compliance & Risk Management',
      'Security Tools (Wireshark, Metasploit, Burp Suite)'
    ],
    'iot': [
      'Arduino & Raspberry Pi Programming',
      'MQTT Protocol',
      'Sensor Integration & Data Collection',
      'Edge Computing',
      'IoT Cloud Platforms (AWS IoT, Azure IoT)',
      'Real-time Data Processing',
      'Embedded Systems Development',
      'IoT Security Best Practices'
    ],
    'web3': [
      'Solidity Smart Contract Development',
      'Ethereum & Blockchain Fundamentals',
      'Web3.js, Ethers.js',
      'DApp Development',
      'IPFS & Decentralized Storage',
      'DeFi Protocols',
      'NFT Development',
      'Cryptocurrency & Token Economics'
    ],
    'devops': [
      'AWS, Azure, Google Cloud',
      'Docker & Containerization',
      'Kubernetes Orchestration',
      'CI/CD Pipelines (Jenkins, GitLab CI)',
      'Infrastructure as Code (Terraform, Ansible)',
      'Monitoring & Logging (Prometheus, Grafana)',
      'Linux System Administration',
      'Scripting (Bash, Python)'
    ]
  };
  
  return skillsMap[expertiseId] || [];
}
