import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import './Blog.css';

const blogPosts = [
  {
    id: 1,
    title: 'Principal\'s Welcome Address for 2026',
    excerpt: 'Welcome back to another exciting academic year at Chianda Senior School. As we fully embrace the CBC curriculum...',
    date: 'Jan 15, 2026',
    author: 'Principal Omondi',
    image: 'https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?q=80&w=2069&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Highlights from the Inter-School Sports Day',
    excerpt: 'Our athletes performed exceptionally well in the recent county-level sports tournament, securing top positions in track and field...',
    date: 'Feb 02, 2026',
    author: 'Sports Department',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'STEM Innovation Fair Winners Announced',
    excerpt: 'Congratulations to our form 11 students who built an award-winning renewable energy model at the National STEM Fair...',
    date: 'Mar 10, 2026',
    author: 'Science Club',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop'
  }
];

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const cardVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const Blog = () => {
  return (
    <div className="blog-page">
      <section className="page-header">
        <div className="container">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            News & Blog
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4"
          >
            Stay updated with the latest happenings at Chianda Senior School
          </motion.p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div 
            className="grid grid-cols-3 gap-8"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {blogPosts.map(post => (
              <motion.article key={post.id} className="blog-card" variants={cardVariant}>
                <div className="blog-image-wrapper">
                  <img src={post.image} alt={post.title} className="blog-image" />
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="meta-item"><Calendar size={16} /> {post.date}</span>
                    <span className="meta-item"><User size={16} /> {post.author}</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p>{post.excerpt}</p>
                  <button className="read-more-btn">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
