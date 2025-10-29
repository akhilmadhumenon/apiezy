import React from 'react';
import { BLOG_POSTS } from '../constants';
import AnimatedBackground from './AnimatedBackground';

interface BlogPostPageProps {
  postSlug: string;
  onBack: () => void;
}

type ContentBlock = {
  type: 'paragraph' | 'list' | 'quote';
  content: string | string[];
};

const renderContentBlock = (block: ContentBlock, index: number) => {
  switch (block.type) {
    case 'paragraph':
      return <p key={index}>{block.content}</p>;
    case 'list':
      return (
        <ul key={index} className="list-disc list-inside space-y-2 pl-4">
          {(block.content as string[]).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote key={index} className="border-l-4 border-brand-orange pl-4 italic text-slate-400">
          {block.content}
        </blockquote>
      );
    default:
      return null;
  }
};


export const BlogPostPage: React.FC<BlogPostPageProps> = ({ postSlug, onBack }) => {
  const post = BLOG_POSTS.find(p => p.slug === postSlug);

  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onBack();
  };

  const renderNotFound = () => (
    <div className="container mx-auto px-6 flex items-center justify-center min-h-[calc(100vh-160px)]">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white mb-4">Blog Post Not Found</h1>
        <a
            href="#"
            onClick={handleBackClick}
            className="font-semibold text-brand-orange hover:text-orange-400"
        >
            &larr; Back to Blogs
        </a>
      </div>
    </div>
  );

  const renderPost = () => (
    <div className="container mx-auto px-6 max-w-4xl">
      <a
        href="#"
        onClick={handleBackClick}
        className="inline-block mb-8 font-semibold text-brand-orange hover:text-orange-400 transition-colors"
      >
        &larr; Back to Blogs
      </a>
      <article className="space-y-6">
        <p className="text-slate-400 mb-2">{post.date}</p>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">
          {post.title}
        </h1>
        <div className="text-lg text-slate-300 leading-relaxed space-y-6">
          {(post.content as ContentBlock[]).map(renderContentBlock)}
        </div>
      </article>
    </div>
  );

  return (
    <div className="pt-24 pb-12 bg-brand-dark-blue min-h-screen relative overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10">
        {post ? renderPost() : renderNotFound()}
      </div>
    </div>
  );
};
