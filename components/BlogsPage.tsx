import React from 'react';
import { BLOG_POSTS } from '../constants';
import AnimatedBackground from './AnimatedBackground';

interface BlogsPageProps {
  onPostClick: (slug: string) => void;
}

const BlogCard: React.FC<{ post: typeof BLOG_POSTS[0], onPostClick: (slug: string) => void }> = ({ post, onPostClick }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onPostClick(post.slug);
  };

  return (
    <div
      className="relative rounded-lg overflow-hidden shadow-lg group bg-cover bg-center"
      style={{ backgroundImage: `url(${post.imageUrl})` }}
    >
      <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300"></div>
      <div className="relative p-8 flex flex-col justify-end h-96">
        <div>
          <p className="text-sm text-slate-300 mb-2">{post.date}</p>
          <h3 className="text-2xl font-bold text-white mb-3">
            <a
              href="#"
              onClick={handleLinkClick}
              className="hover:text-brand-orange transition-colors duration-300"
            >
              {post.title}
            </a>
          </h3>
          <p className="text-slate-200 mb-4 line-clamp-3">{post.excerpt}</p>
          <a
            href="#"
            onClick={handleLinkClick}
            className="font-semibold text-brand-orange hover:text-orange-400 transition-colors duration-300 inline-block group-hover:translate-x-1"
          >
            Continue Reading &rarr;
          </a>
        </div>
      </div>
    </div>
  );
};


export const BlogsPage: React.FC<BlogsPageProps> = ({ onPostClick }) => {
  return (
    <div className="pt-24 pb-12 bg-black/20 relative overflow-hidden min-h-screen">
      <AnimatedBackground />
      <div className="relative z-10">
        <section id="blogs" className="section py-12">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Our Blogs
              </h1>
              <div className="mt-4 w-24 h-1 bg-brand-orange mx-auto rounded"></div>
            </div>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
              {BLOG_POSTS.map((post) => (
                <BlogCard key={post.slug} post={post} onPostClick={onPostClick} />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
