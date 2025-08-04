import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.a16f60e4460049b2943aed80a086472c',
  appName: 'PRAVAT',
  webDir: 'dist',
  server: {
    url: 'https://a16f60e4-4600-49b2-943a-ed80a086472c.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert']
    }
  }
};

export default config;