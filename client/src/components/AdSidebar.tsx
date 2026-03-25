/**
 * AdSidebar Component
 * 
 * Displays Google AdSense ads in the sidebar
 * - Formats: 300×250 (Medium Rectangle) or 300×600 (Half Page)
 * - Placement: Right sidebar
 * 
 * To enable:
 * 1. Add your AdSense client ID to .env.local:
 *    VITE_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
 * 2. Add the AdSense script to client/index.html
 * 3. Set VITE_ADSENSE_ENABLED=true
 */

import { useEffect } from 'react';

interface AdSidebarProps {
  format?: 'rectangle' | 'half-page';
  slot?: string;
}

export default function AdSidebar({ format = 'rectangle', slot = '3456789012' }: AdSidebarProps) {
  const clientId = import.meta.env.VITE_ADSENSE_CLIENT_ID;
  const enabled = import.meta.env.VITE_ADSENSE_ENABLED === 'true';

  const dimensions = {
    rectangle: { width: '300px', height: '250px' },
    'half-page': { width: '300px', height: '600px' },
  };

  const dim = dimensions[format];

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
      <div
        className="bg-secondary border border-dashed border-border rounded-lg flex items-center justify-center"
        style={{ width: dim.width, height: dim.height }}
      >
        <div className="text-center text-xs text-muted px-2">
          <div className="mb-1">📢 AdSense</div>
          <div className="text-xs opacity-50">{dim.width} × {dim.height}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center">
      <ins
        className="adsbygoogle"
        style={{
          display: 'inline-block',
          width: dim.width,
          height: dim.height,
        }}
        data-ad-client={clientId}
        data-ad-slot={slot}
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
