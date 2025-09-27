import React from 'react';
import { Link } from 'react-router-dom';

export const Button = React.forwardRef(
  ({ className, children, variant = 'default', size = 'default', asChild = false, ...props }, ref) => {
    // Define base styles
    const baseStyles = 'inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none';
    
    // Size variations
    const sizeStyles = {
      default: 'h-10 py-2 px-4 text-sm',
      sm: 'h-9 px-3 text-sm',
      lg: 'h-12 px-8 text-base',
      icon: 'h-10 w-10',
    };
    
    // Variant styles
    const variantStyles = {
      default: 'bg-primary text-primary-foreground hover:bg-primary/90',
      outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
      secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
      ghost: 'hover:bg-accent hover:text-accent-foreground',
      link: 'underline-offset-4 hover:underline text-primary',
    };
    
    // Combine all styles
    const allStyles = [
      baseStyles,
      sizeStyles[size] || sizeStyles.default,
      variantStyles[variant] || variantStyles.default,
      className,
    ].join(' ');
    
    // If asChild is true, clone the child and pass the props
    if (asChild) {
      return React.cloneElement(children, {
        className: allStyles,
        ref,
        ...props,
      });
    }
    
    // Check if we have a to prop, render Link instead of button
    if (props.to) {
      return (
        <Link
          className={allStyles}
          ref={ref}
          {...props}
        >
          {children}
        </Link>
      );
    }
    
    // Default to button
    return (
      <button
        className={allStyles}
        ref={ref}
        type={props.type || 'button'}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';