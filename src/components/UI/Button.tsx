import React from 'react';

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'ghost'
};

export default function Button({ variant = 'primary', className = '', children, ...rest }: Props){
  if(variant === 'primary') {
    return (
      <button
        className={`btn-primary ${className}`}
        {...rest}
      >
        {children}
      </button>
    );
  }
  return (
    <button className={`px-3 py-2 rounded-md ${className}`} {...rest}>
      {children}
    </button>
  );
}
