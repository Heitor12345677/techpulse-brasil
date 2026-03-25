/**
 * AdMobileAnchor Component
 * 
 * Displays Google AdSense anchor ads at the bottom of mobile screens
 * - Format: Autorelaxed (sticky anchor)
 * - Placement: Bottom of page on mobile
 * 
 * To enable:
 * 1. Add your AdSense client ID to .env.local:
 *    VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
 * 2. Add the AdSense script to client/index.html
 * 3. Set VITE_ADSENSE_ENABLED=true
 */

import { useEffect } from 'react';

export default function AdMobileAnchor() {
  const clientId = import.meta.env.VITE_ADSENSE_CLIENT_ID;
  const enabled = import.meta.env.VITE_ADSENSE_ENABLED === 'true';

  useEffect(() => {
    if (enabled && clientId && window.adsbygoogle) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        console.error('AdSense error:', e);
      }
    }
  }, [enabled, clientId]);

  // Show placeholder if AdSense is not configured
  if (!enabled || !clientId) {
    return (
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-secondary border-t border-border flex items-center justify-center py-2">
        <div className="text-center text-xs text-muted">
          <div>📢 Anúncio AdSense — Mobile Anchor</div>
        </div>
      </div>
    );
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-secondary border-t border-border">
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
        }}
        data-ad-client={clientId}
        data-ad-slot="6666666666"
        data-ad-format="autorelaxed"
      />
    </div>
  );
}

// Declare global window type for AdSense
declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}
