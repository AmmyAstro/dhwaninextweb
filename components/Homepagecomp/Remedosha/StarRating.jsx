'use client';

import { useState } from 'react';
import { FaStar } from "react-icons/fa";

export default function StarRating({ totalStars = 5, onRate }) { 

  return (
    <div className="flex space-x-1">
      {Array.from({ length: totalStars }, (_, i) => i + 1).map((star) => (
        <button   aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`} 
          key={star}        
   
          className="text-yellow-400 " >
          <FaStar  stroke="currentColor" className="w-5 h-5" />
        </button>
      ))}
    </div>
  );
}
