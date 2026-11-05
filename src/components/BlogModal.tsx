import React from 'react';
import { X, Calendar, Clock, User, Tag } from 'lucide-react';
import { BlogPostItem } from '../data/portfolioData';

interface BlogModalProps {
  post: BlogPostItem | null;
  onClose: () => void;
}

export const BlogModal: React.FC<BlogModalProps> = ({ post, onClose }) => {
  if (!post) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl rounded-3xl bg-slate-900 dark:bg-slate-900 light:bg-white border border-slate-800 dark:border-slate-800 light:border-slate-200 p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-10 p-2.5 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors"
          aria-label="Tutup Artikel"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Thumbnail Image */}
        <div className="relative rounded-2xl overflow-hidden mb-6 h-60 sm:h-72 border border-slate-800">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-75" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-500 text-white">
              {post.category}
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-2">
              {post.title}
            </h3>
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-1.5">
            <User className="w-4 h-4 text-primary-400" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-primary-400" />
            <span>{post.date}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-primary-400" />
            <span>{post.readTime}</span>
          </div>
        </div>

        {/* Article Body */}
        <div className="space-y-4 text-sm sm:text-base text-slate-300 dark:text-slate-300 light:text-slate-700 leading-relaxed mb-8">
          {post.content.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-slate-800">
          <Tag className="w-4 h-4 text-slate-400" />
          {post.tags.map((tag, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-800 text-slate-300"
            >
              #{tag}
            </span>
          ))}
        </div>

      </div>
    </div>
  );
};
