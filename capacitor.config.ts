import type { CapacitorConfig } from '@capacitor/cli';

// iOS wrapper for the in-app honey bear pet (ios.html -> dist-ios).
// Change appId to something unique to you (e.g. com.yourname.honeybear) before signing in Xcode.
const config: CapacitorConfig = {
  appId: 'com.example.honeybear',
  appName: '蜂蜜熊',
  webDir: 'dist-ios',
  backgroundColor: '#fdf3dc',
  ios: {
    contentInset: 'never',
    scrollEnabled: false,
  },
};

export default config;
