import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog, useAuth } from '../context/AppContext';
import { categories } from '../data/mockData';
import LoadingSpinner from '../components/LoadingSpinner';
import { PenSquare, Type, FolderOpen, FileText, Send } from 'lucide-react';

export default function CreatePostPage() {
  const { createPost, isLoading } = useBlog();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.title.trim()) errs.title = 'Title is required';
    if (!formData.category) errs.category = 'Please select a category';
    if (!formData.content.trim()) errs.content = 'Content is required';
    else if (formData.content.trim().length < 50)
      errs.content = 'Content must be at least 50 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const newPost = await createPost({
      ...formData,
      authorId: user.id,
    });
    navigate(`/blog/${newPost.slug}`);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="bg-orb bg-orb-1" />

      <div className="max-w-3xl mx-auto animate-fade-in-up">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-4">
            <PenSquare size={14} className="text-violet-400" />
            <span className="text-xs font-medium text-gray-300">New Article</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-['Outfit'] text-white">
            Create a New Post
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Share your ideas with the world
          </p>
        </div>

        {/* Form */}
        <div className="glass-strong rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" id="create-post-form">
            {/* Title */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="title">
                <Type size={14} /> Title
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Give your article a compelling title..."
                className={`w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-gray-500 ${
                  errors.title ? 'border-red-500/50' : ''
                }`}
              />
              {errors.title && (
                <p className="mt-1.5 text-xs text-red-400">{errors.title}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="category">
                <FolderOpen size={14} /> Category
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white appearance-none cursor-pointer ${
                  errors.category ? 'border-red-500/50' : ''
                } ${!formData.category ? 'text-gray-500' : ''}`}
              >
                <option value="" className="bg-gray-900">Select a category</option>
                {categories
                  .filter((c) => c !== 'All')
                  .map((cat) => (
                    <option key={cat} value={cat} className="bg-gray-900">
                      {cat}
                    </option>
                  ))}
              </select>
              {errors.category && (
                <p className="mt-1.5 text-xs text-red-400">{errors.category}</p>
              )}
            </div>

            {/* Content */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="content">
                <FileText size={14} /> Content
              </label>
              <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your article content here... You can use markdown-style headings (## Heading) and lists."
                rows={14}
                className={`w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white placeholder-gray-500 resize-none leading-relaxed ${
                  errors.content ? 'border-red-500/50' : ''
                }`}
              />
              <div className="flex items-center justify-between mt-1.5">
                {errors.content ? (
                  <p className="text-xs text-red-400">{errors.content}</p>
                ) : (
                  <span />
                )}
                <span className="text-xs text-gray-500">
                  {formData.content.length} characters
                </span>
              </div>
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isLoading}
                id="publish-btn"
                className="flex items-center gap-2 gradient-btn px-8 py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
              >
                {isLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={16} /> Publish Article
                  </span>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
