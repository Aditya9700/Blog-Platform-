import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AppContext';
import LoadingSpinner from '../components/LoadingSpinner';
import { User, Mail, Lock, ShieldCheck, Sparkles, UserPlus } from 'lucide-react';

export default function RegisterPage() {
  const { register, isLoading } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const errs = {};
    if (!formData.username) {
      errs.username = 'Username is required';
    } else if (formData.username.length < 3) {
      errs.username = 'Username must be at least 3 characters';
    }
    if (!formData.email) {
      errs.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      errs.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      errs.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errs.confirmPassword = 'Passwords do not match';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    setErrors(errs);

    if (Object.keys(errs).length > 0) return;

    const result = await register(formData.username, formData.email, formData.password);
    if (result.success) {
      navigate('/');
    } else {
      setApiError(result.error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const fields = [
    {
      name: 'username',
      label: 'Username',
      type: 'text',
      icon: <User size={16} />,
      placeholder: 'johndoe',
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      icon: <Mail size={16} />,
      placeholder: 'you@example.com',
    },
    {
      name: 'password',
      label: 'Password',
      type: 'password',
      icon: <Lock size={16} />,
      placeholder: '••••••••',
    },
    {
      name: 'confirmPassword',
      label: 'Confirm Password',
      type: 'password',
      icon: <ShieldCheck size={16} />,
      placeholder: '••••••••',
    },
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-24">
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <div className="w-full max-w-md animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl gradient-btn mb-4">
            <span>
              <Sparkles size={24} className="text-white" />
            </span>
          </div>
          <h1 className="text-3xl font-bold font-['Outfit'] text-white mb-2">Create Account</h1>
          <p className="text-sm text-gray-400">
            Join Blogify and start sharing your stories
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-strong rounded-2xl p-8">
          {apiError && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-sm text-red-400">
              {apiError}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" id="register-form">
            {fields.map((field) => (
              <div key={field.name}>
                <label
                  className="block text-sm font-medium text-gray-300 mb-2"
                  htmlFor={field.name}
                >
                  {field.label}
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
                    {field.icon}
                  </span>
                  <input
                    type={field.type}
                    id={field.name}
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    placeholder={field.placeholder}
                    className={`w-full pl-11 pr-4 py-3 rounded-xl glass-input text-sm text-white placeholder-gray-500 ${
                      errors[field.name] ? 'border-red-500/50' : ''
                    }`}
                  />
                </div>
                {errors[field.name] && (
                  <p className="mt-1.5 text-xs text-red-400">{errors[field.name]}</p>
                )}
              </div>
            ))}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              id="register-submit"
              className="w-full flex items-center justify-center gap-2 gradient-btn py-3.5 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
            >
              {isLoading ? (
                <LoadingSpinner size="sm" />
              ) : (
                <span className="flex items-center gap-2">
                  <UserPlus size={16} /> Create Account
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
