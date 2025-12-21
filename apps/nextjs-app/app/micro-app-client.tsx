'use client';

import { useEffect } from 'react';

const MicroAppClient = () => {
  useEffect(() => {
    // Register microApp lifecycle hooks on client side
    if (typeof window !== 'undefined') {
      ;(window as any).microApp = {
        mount() {
          console.log('Next.js app mounted');
        },
        unmount() {
          console.log('Next.js app unmounted');
        },
        update(data: any) {
          console.log('Next.js app update:', data);
        }
      };
    }
  }, []);

  return null;
};

export default MicroAppClient;
