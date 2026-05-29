import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useBlog, useAuth } from '../context/AppContext';
import { categories } from '../data/mockData';
import LoadingSpinner from '../components/LoadingSpinner';
import { Edit3, Type, FolderOpen, FileText, Save } from 'lucide-react';

export default function EditPostPage() {
  const { id } = useParams();
  const { posts, updatePost, isLoading } = useBlog();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    content: '',
  });
  const [errors, setErrors] = useState({});
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const post = posts.find((p) => p.id === id);
    if (post) {
      if (user && user.id !== post.authorId) {
        navigate('/');
        return;
      }
      setFormData({
        title: post.title,
        category: post.category,
        content: post.content,
      });
    } else {
      setNotFound(true);
    }
  }, [id, posts, user, navigate]);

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

    await updatePost(id, formData);
    const updatedPost = posts.find((p) => p.id === id);
    const slug = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    navigate(`/blog/${slug}`);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  if (notFound) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center glass rounded-2xl p-12 max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Post Not Found</h2>
          <p className="text-sm text-gray-400">The post you're trying to edit doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="bg-orb bg-orb-2" />

      <div className="max-w-3xl mx-auto animate-fade-in-up">
        {/* Header */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass mb-4">
            <Edit3 size={14} className="text-cyan-400" />
            <span className="text-xs font-medium text-gray-300">Editing</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold font-['Outfit'] text-white">
            Edit Post
          </h1>
          <p className="text-sm text-gray-400 mt-2">
            Update your article
          </p>
        </div>

        {/* Form */}
        <div className="glass-strong rounded-2xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-6" id="edit-post-form">
            {/* Title */}
            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="edit-title">
                <Type size={14} /> Title
              </label>
              <input
                type="text"
                id="edit-title"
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
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="edit-category">
                <FolderOpen size={14} /> Category
              </label>
              <select
                id="edit-category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className={`w-full px-4 py-3.5 rounded-xl glass-input text-sm text-white appearance-none cursor-pointer ${
                  errors.category ? 'border-red-500/50' : ''
                }`}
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
              <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2" htmlFor="edit-content">
                <FileText size={14} /> Content
              </label>
              <textarea
                id="edit-content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                placeholder="Write your article content here..."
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
                id="update-btn"
                className="flex items-center gap-2 gradient-btn px-8 py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
              >
                {isLoading ? (
                  <LoadingSpinner size="sm" />
                ) : (
                  <span className="flex items-center gap-2">
                    <Save size={16} /> Save Changes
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
