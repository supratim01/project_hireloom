import React from 'react';
const LoadingSpinner = ({ fullScreen, size = 'md' }) => {
  const s = { sm:'w-4 h-4', md:'w-8 h-8', lg:'w-12 h-12' };
  if (fullScreen) return (
    <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
      <div className="text-center">
        <div className={`${s.lg} border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4`} />
        <p className="text-gray-500 text-sm">Loading...</p>
      </div>
    </div>
  );
  return <div className={`${s[size]} border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin`} />;
};
export default LoadingSpinner;
