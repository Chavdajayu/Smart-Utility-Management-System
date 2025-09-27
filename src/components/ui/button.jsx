import React from 'react';
import { Link } from 'react-router-dom';

export function Button({ className, children, asChild, href, ...props }) {
  const Comp = asChild ? 'span' : href ? Link : 'button';
  const linkProps = href ? { to: href } : {};
  
  return (
    <Comp
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${className || ''}`}
      {...linkProps}
      {...props}
    >
      {children}
    </Comp>
  );
}