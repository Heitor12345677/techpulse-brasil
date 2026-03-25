/**
 * AdBannerTop Component
 * 
 * Displays Google AdSense banner ads at the top of the page
 * - Desktop: 728×90 Leaderboard
 * - Mobile: 320×100 Mobile Banner
 * 
 * To enable:
 * 1. Add your AdSense client ID to .env.local:
 *    VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
 * 2. Add the AdSense script to client/index.html
 * 3. Set VITE_ADSENSE_ENABLED=true
 */

import { useEffect } from 'react';

export default function AdBannerTop() {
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
      <div className="bg-secondary border-b border-border flex items-center justify-center py-3">
        <div className="text-center text-xs text-muted">
          <div className="mb-1">📢 Anúncio AdSense — 728×90 / 320×100</div>
          <div className="text-xs opacity-50">Configure seu AdSense para ativar anúncios</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-secondary border-b border-border flex items-center justify-center py-3">
      {/* Desktop Leaderboard 728×90 */}
      <div className="hidden md:block">
        <ins
          className="adsbygoogle"
          style={{ display: 'inline-block', width: '728px', height: '90px' }}
          data-ad-client={clientId}
          data-ad-slot="1234567890"
        />
      </div>

      {/* Mobile Banner 320×100 */}
      <div className="md:hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'inline-block', width: '320px', height: '100px' }}
          data-ad-client={clientId}
          data-ad-slot="0987654321"
        />
      </div>
    </div>
  );
}

// Declare global window type for AdSense
declare global {
  interface Window {
    adsbygoogle?: any[];
  }
}
