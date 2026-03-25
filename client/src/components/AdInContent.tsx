/**
 * AdInContent Component
 * 
 * Displays Google AdSense ads within content sections
 * - Format: 728×90 or responsive
 * - Placement: Between article sections
 * 
 * To enable:
 * 1. Add your AdSense client ID to .env.local:
 *    VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
 * 2. Add the AdSense script to client/index.html
 * 3. Set VITE_ADSENSE_ENABLED=true
 */

import { useEffect } from 'react';

export default function AdInContent() {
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
      <div className="bg-secondary border border-dashed border-border rounded-lg flex items-center justify-center py-6 my-8">
        <div className="text-center text-xs text-muted">
          <div className="mb-1">📢 Anúncio AdSense — In-Content (728×90 / Responsivo)</div>
          <div className="text-xs opacity-50">Configure seu AdSense para ativar anúncios</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center my-8">
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          textAlign: 'center',
          minWidth: '300px',
          maxWidth: '728px',
          width: '100%',
          height: '90px',
        }}
        data-ad-client={clientId}
        data-ad-slot="5678901234"
        data-ad-format="auto"
        data-full-width-responsive="true"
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
