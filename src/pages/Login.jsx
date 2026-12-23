import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail, User, ShieldCheck, BookOpen } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { PageTransition } from '../components/PageTransition';
import { Button } from '../components/Button';

export function Login() {
  const { login } = useLibrary();
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('amara.okafor@evergreen.edu');
  const [password, setPassword] = useState('readingroom1928');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setEmail(
      nextRole === 'admin'
        ? 'librarian@evergreen.edu'
        : 'amara.okafor@evergreen.edu'
    );
    setErrors({});
  };

  const validate = () => {
    const next = {};
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Please enter a valid library or university email.';
    }
    if (!password || password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    login({ email, role });
    navigate(role === 'admin' ? '/admin' : '/student');
  };

  return (
    <PageTransition>
      <div className="min-h-[82vh] flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-md bg-[#FBF8F2] border border-[#1B3B2B]/15 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-[#12281D] text-[#F6F1E7] px-7 py-6 text-center">
            <div className="w-11 h-11 rounded-xl bg-[#C89B4B] text-[#26231E] flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-3xl font-semibold">Sign In</h1>
            <p className="text-xs text-[#F6F1E7]/75 mt-1">
              Access your Evergreen Library reading card or librarian desk
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-7 space-y-5">
            {/* Role Selection */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-2">
                Select Portal Role
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => handleRoleSwitch('student')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold border transition-all cursor-pointer ${
                    role === 'student'
                      ? 'bg-[#12281D] text-[#F6F1E7] border-[#1B3B2B]'
                      : 'bg-[#F6F1E7] text-[#26231E] border-[#1B3B2B]/15 hover:border-[#C89B4B]'
                  }`}
                >
                  <User className="w-4 h-4" aria-hidden="true" />
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSwitch('admin')}
                  className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold border transition-all cursor-pointer ${
                    role === 'admin'
                      ? 'bg-[#12281D] text-[#F6F1E7] border-[#1B3B2B]'
                      : 'bg-[#F6F1E7] text-[#26231E] border-[#1B3B2B]/15 hover:border-[#C89B4B]'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  Librarian
                </button>
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="login-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-[#26231E] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                />
              </div>
              {errors.email && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="login-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="w-4 h-4 text-[#26231E] absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#26231E] hover:text-[#26231E] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-700 mt-1" role="alert">
                  {errors.password}
                </p>
              )}
            </div>

            <Button type="submit" variant="primary" size="lg" showArrow className="w-full">
              Enter Reading Room
            </Button>

            <p className="text-center text-xs text-[#26231E] pt-1">
              New to Evergreen Library?{' '}
              <Link to="/register" className="font-semibold text-[#26231E] underline">
                Register for a Library Card
              </Link>
            </p>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
