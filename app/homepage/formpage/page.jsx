'use client'
import Gemstone from "@/components/Homepagecomp/Gemstone";
// ✅ This is correct for app/
import { useSearchParams } from 'next/navigation'



export default function Formpage() {

    const params = useSearchParams();    
    const slug = params.get('slug');

  return (
  <Gemstone
    slug={slug}
  />
  );
}
