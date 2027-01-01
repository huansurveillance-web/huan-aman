import React from 'react';
import { useApp } from '../context/AppContext';

export const Reviews: React.FC = () => {
  const { navigate } = useApp();

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
      <div className="bg-[#081827] border border-slate-800 rounded-3xl p-8 sm:p-12 text-white space-y-4">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight">Client Feedback</h1>
        <p className="text-sm text-slate-300">Public testimonials are not shown at this time.</p>
        <button type="button" onClick={() => navigate('contact')}
          className="bg-[#E65100] hover:bg-[#D97706] px-5 py-3 rounded-xl text-sm font-bold">
          Contact HUAN
        </button>
      </div>
    </section>
  );
};

export default Reviews;
