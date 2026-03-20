import React from 'react';

const VARIANTS = {
  primary: 'bg-memphis-pink text-white',
  secondary: 'bg-memphis-yellow text-black',
  blue: 'bg-memphis-blue text-white',
  green: 'bg-memphis-green text-black',
  ghost: 'bg-white text-black',
  danger: 'bg-red-500 text-white',
};

const Button = ({ children, variant = 'primary', className = '', type = 'button', disabled = false, onClick }) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onClick}
    className={`btn-memphis px-4 py-2 text-sm border-2 border-black ${VARIANTS[variant]} ${
      disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
    } ${className}`}
  >
    {children}
  </button>
);

export default Button;
