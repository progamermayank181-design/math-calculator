"use client";

import { useEffect } from 'react';
import { Card } from './ui/card';

export function AdBanner() {
  useEffect(() => {
    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error(err);
    }
  }, []);

  const adClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const adSlot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;

  if (!adClient || !adSlot) {
    return (
      <div className="mt-8 w-full max-w-xs sm:max-w-sm p-4 text-center rounded-2xl bg-card/50 backdrop-blur-sm border-2 border-primary/10">
        <p className="text-sm text-muted-foreground">Advertisement</p>
        <p className="text-xs text-muted-foreground/50 mt-1">Ad client not configured</p>
      </div>
    );
  }

  return (
    <Card className="mt-8 w-full max-w-xs sm:max-w-sm text-center rounded-2xl bg-card/50 backdrop-blur-sm border-2 border-primary/10 overflow-hidden">
      <ins
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      ></ins>
    </Card>
  );
}
