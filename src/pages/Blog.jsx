import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, Clock, User } from 'lucide-react';
import BlogCard from '../components/cards/BlogCard';
import SectionReveal from '../components/ui-custom/SectionReveal';
import ReactMarkdown from 'react-markdown';

const blogPosts = [
  {
    id: 1,
    title: 'The Future of AI in Enterprise: Trends to Watch in 2026',
    excerpt: 'Artificial intelligence is reshaping how enterprises operate. Discover the key trends that will define AI adoption in the coming years.',
    category: 'AI',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/d92c3236f_generated_c364fdda.png',
    author: 'Priya Sharma',
    readTime: 6,
    content: `Artificial intelligence is no longer a futuristic concept — it's the backbone of modern enterprise operations. As we move through 2026, several key trends are reshaping how businesses leverage AI.\n\n## 1. Agentic AI\nAutonomous AI agents are becoming mainstream, capable of handling complex multi-step tasks without human intervention. From customer service to supply chain management, these agents are transforming workflows.\n\n## 2. Edge AI\nProcessing AI models directly on devices reduces latency and improves privacy. Edge computing combined with AI is enabling real-time decision-making in manufacturing, healthcare, and autonomous vehicles.\n\n## 3. AI Governance\nWith great power comes great responsibility. Enterprises are investing heavily in AI governance frameworks to ensure ethical, transparent, and compliant AI usage.\n\n## 4. Multimodal AI\nModels that understand text, images, audio, and video simultaneously are opening new possibilities for content creation, analysis, and customer interaction.\n\nAt Neuronix, we're at the forefront of these trends, helping our clients stay ahead of the curve.`,
  },
  {
    id: 2,
    title: 'Cloud Migration Done Right: A Step-by-Step Guide',
    excerpt: 'Moving to the cloud doesn\'t have to be painful. Here\'s our proven approach to seamless cloud migration.',
    category: 'Cloud',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/0a44712ae_generated_8b936bde.png',
    author: 'James Wilson',
    readTime: 8,
    content: `Cloud migration is one of the most impactful decisions a business can make. When done right, it delivers massive improvements in scalability, performance, and cost efficiency.\n\n## Step 1: Assessment\nBegin with a thorough audit of your current infrastructure. Identify dependencies, bottlenecks, and opportunities for optimization.\n\n## Step 2: Strategy Selection\nChoose between lift-and-shift, re-platforming, or re-architecting based on your business goals and technical requirements.\n\n## Step 3: Pilot Migration\nStart with non-critical workloads to test your migration process and identify potential issues before they become problems.\n\n## Step 4: Full Migration\nExecute the full migration with proper monitoring, rollback plans, and stakeholder communication.\n\n## Step 5: Optimization\nPost-migration, continuously optimize your cloud resources for performance and cost efficiency.\n\nNeed help with your cloud journey? Neuronix has migrated 50+ enterprises to the cloud successfully.`,
  },
  {
    id: 3,
    title: 'Cybersecurity in the Age of AI: What You Need to Know',
    excerpt: 'As AI evolves, so do cyber threats. Learn how to protect your business in this new landscape.',
    category: 'Security',
    image: 'https://media.base44.com/images/public/69df9293aab60d77bf16718d/d66672458_generated_82d7f25a.png',
    author: 'Alex Rivera',
    readTime: 5,
    content: `The intersection of AI and cybersecurity is creating both unprecedented opportunities and new challenges for businesses worldwide.\n\n## AI-Powered Threats\nCybercriminals are leveraging AI to create more sophisticated attacks, from deepfake social engineering to AI-generated phishing emails that are nearly indistinguishable from legitimate communications.\n\n## AI-Powered Defense\nOn the flip side, AI is our most powerful weapon against these threats. AI-driven security systems can detect anomalies in real-time, predict potential breaches, and automate incident response.\n\n## Best Practices\n- Implement zero-trust architecture\n- Use AI-powered threat detection\n- Regular security audits and penetration testing\n- Employee training and awareness programs\n- Multi-factor authentication everywhere\n\n## The Neuronix Approach\nWe integrate security into every solution we build. Our security-first development methodology ensures your applications are protected from day one.`,
  },
];

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState(null);

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-20 lg:py-28 relative">
        <div className="absolute inset-0 gradient-red-subtle opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-primary font-semibold uppercase tracking-widest"
          >
            Blog
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading mt-4"
          >
            Insights & <span className="text-primary">Ideas</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-base"
          >
            Explore our latest thoughts on technology, innovation, and the future of digital business.
          </motion.p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-8 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {!selectedPost ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.map((post, i) => (
                <BlogCard
                  key={post.id}
                  {...post}
                  index={i}
                  onClick={() => setSelectedPost(post)}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
              >
                <ArrowLeft size={16} /> Back to Blog
              </button>

              <div className="rounded-2xl overflow-hidden mb-8">
                <img src={selectedPost.image} alt={selectedPost.title} className="w-full h-64 sm:h-80 object-cover" />
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {selectedPost.category}
                </span>
                <span className="flex items-center gap-1"><User size={14} />{selectedPost.author}</span>
                <span className="flex items-center gap-1"><Clock size={14} />{selectedPost.readTime} min read</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold font-heading mb-6">{selectedPost.title}</h1>

              <div className="prose prose-invert prose-sm max-w-none text-muted-foreground leading-relaxed">
                <ReactMarkdown
                  components={{
                    h2: ({ children }) => <h2 className="text-xl font-bold font-heading text-foreground mt-8 mb-3">{children}</h2>,
                    p: ({ children }) => <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>,
                    ul: ({ children }) => <ul className="list-disc pl-5 space-y-1 text-muted-foreground mb-4">{children}</ul>,
                    li: ({ children }) => <li className="text-muted-foreground">{children}</li>,
                  }}
                >
                  {selectedPost.content}
                </ReactMarkdown>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}