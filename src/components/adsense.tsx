"use client";

import { useEffect, useRef } from 'react';
import { Card } from './ui/card';

export function AdBanner() {
  const adRef = useRef<HTMLDivElement>(null);
  const adsterraScriptSrc = process.env.NEXT_PUBLIC_ADSTERRA_SCRIPT_SRC;

  useEffect(() => {
    if (adsterraScriptSrc && adRef.current && adRef.current.children.length === 0) {
      const script = document.createElement('script');
      script.type = 'text/javascript';
      script.innerHTML = `
        atOptions = {
          'key' : '${process.env.NEXT_PUBLIC_ADSTERRA_KEY}',
          'format' : 'iframe',
          'height' : 250,
          'width' : 300,
          'params' : {}
        };
      `;

      const adScript = document.createElement('script');
      adScript.type = 'text/javascript';
      adScript.src = adsterraScriptSrc;
      
      adRef.current.innerHTML = '';
      adRef.current.appendChild(script);
      adRef.current.appendChild(adScript);
    }
  }, [adsterraScriptSrc]);

  if (!process.env.NEXT_PUBLIC_ADSTERRA_KEY || !adsterraScriptSrc) {
    return (
      <div className="mt-8 w-full max-w-xs sm:max-w-sm p-4 text-center rounded-2xl bg-card/50 backdrop-blur-sm border-2 border-primary/10">
        <p className="text-sm text-muted-foreground">Advertisement</p>
        <p className="text-xs text-muted-foreground/50 mt-1">Ad provider not configured</p>
      </div>
    );
  }

  return (
    <Card 
      ref={adRef}
      className="mt-8 w-full max-w-xs sm:max-w-sm text-center rounded-2xl bg-card/50 backdrop-blur-sm border-2 border-primary/10 overflow-hidden min-h-[250px] flex items-center justify-center"
    />
  );
}
