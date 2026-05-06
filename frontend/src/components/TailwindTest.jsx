import React from 'react';

function TailwindTest() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
      <div className="card animate-fade-in">
        <h1 className="text-beauty-pink mb-4">Tailwind CSS is Working! 🎉</h1>
        <p className="text-gray-600 mb-4">Your Beauty Warehouse project is ready!</p>
        <div className="flex gap-4">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
        </div>
      </div>
    </div>
  );
}

export default TailwindTest;