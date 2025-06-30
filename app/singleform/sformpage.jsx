'use client'
import Formscalc from '@/components/Homepagecomp/Formscalc';
import { useSearchParams } from 'next/navigation'



export default function Sformpage() {

    const params = useSearchParams();    
    const slug = params.get('slug');

  return (
  <Formscalc
    slug={slug}
  />
  
  );
}
