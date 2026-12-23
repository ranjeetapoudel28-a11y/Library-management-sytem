import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, IdCard, Mail, Lock, BookOpen } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { PageTransition } from '../components/PageTransition';
import { Button } from '../components/Button';

export function Register() {
  const { register } = useLibrary();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    studentId: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!form.studentId.trim() || form.studentId.trim().length < 4) {
      next.studentId = 'Enter a valid student ID (e.g., STU-2026-0512).';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }
    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    register({
      name: form.name.trim(),
      studentId: form.studentId.trim().toUpperCase(),
      email: form.email.trim(),
    });
    navigate('/student');
  };

  return (
    <PageTransition>
      <div className="min-h-[82vh] flex items-center justify-center px-4 py-14">
        <div className="w-full max-w-lg bg-[#FBF8F2] border border-[#1B3B2B]/15 rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-[#12281D] text-[#F6F1E7] px-7 py-6 text-center">
            <div className="w-11 h-11 rounded-xl bg-[#C89B4B] text-[#26231E] flex items-center justify-center mx-auto mb-3">
              <BookOpen className="w-6 h-6" aria-hidden="true" />
            </div>
            <h1 className="font-serif text-3xl font-semibold">Create Library Card</h1>
            <p className="text-xs text-[#F6F1E7]/75 mt-1">
              Register as a student member to borrow and reserve volumes
            </p>
          </div>

          <form onSubmit={handleSubmit} noValidate className="p-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-name" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#26231E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Maya Lin"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                </div>
                {errors.name && <p className="text-xs text-red-700 mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="reg-id" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Student ID
                </label>
                <div className="relative">
                  <IdCard className="w-4 h-4 text-[#26231E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-id"
                    type="text"
                    value={form.studentId}
                    onChange={(e) => setForm({ ...form, studentId: e.target.value })}
                    placeholder="STU-2026-0512"
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                </div>
                {errors.studentId && <p className="text-xs text-red-700 mt-1">{errors.studentId}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                University Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#26231E] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="reg-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="maya.lin@evergreen.edu"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                />
              </div>
              {errors.email && <p className="text-xs text-red-700 mt-1">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="reg-pass" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#26231E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-pass"
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full pl-9 pr-9 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#26231E] cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-700 mt-1">{errors.password}</p>}
              </div>

              <div>
                <label htmlFor="reg-confirm" className="block text-xs font-semibold uppercase tracking-wider text-[#26231E] mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#26231E] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="reg-confirm"
                    type={showPass ? 'text' : 'password'}
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 rounded-lg bg-[#F6F1E7] border border-[#1B3B2B]/15 text-sm text-[#26231E]"
                  />
                </div>
                {errors.confirmPassword && (
                  <p className="text-xs text-red-700 mt-1">{errors.confirmPassword}</p>
                )}
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" showArrow className="w-full mt-2">
              Activate Library Card
            </Button>

            <p className="text-center text-xs text-[#26231E] pt-1">
              Already have a card?{' '}
              <Link to="/login" className="font-semibold text-[#26231E] underline">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>
    </PageTransition>
  );
}
