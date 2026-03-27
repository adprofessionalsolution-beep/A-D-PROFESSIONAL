import React from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={cn("text-green-600", className)}
    >
      {/* Pyramid outline */}
      <path d="m12 2-9 19h18z" />
      {/* Center line for 3D pyramid effect */}
      <path d="m12 2v19" />
      {/* Crossbar to form the letter 'A' */}
      <path d="M7.5 13h9" />
    </svg>
  );
}
