import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const rootDir = process.cwd();
const androidDir = path.join(rootDir, 'android');
const appMainDir = path.join(androidDir, 'app', 'src', 'main');
const manifestPath = path.join(appMainDir, 'AndroidManifest.xml');
const mainActivityPath = path.join(appMainDir, 'java', 'com', 'telugutv', 'ultra', 'MainActivity.java');
const resDir = path.join(appMainDir, 'res');

if (!fs.existsSync(manifestPath)) {
  throw new Error(`AndroidManifest.xml not found at ${manifestPath}. Run "npx cap add android" first.`);
}

// 1. Configure AndroidManifest.xml for Android TV Leanback + Hardware + Cleartext Streams
let manifest = fs.readFileSync(manifestPath, 'utf8');

if (!manifest.includes('android.software.leanback')) {
  manifest = manifest.replace(
    '<application',
    `    <!-- Android TV Leanback & D-Pad Support -->
    <uses-feature
        android:name="android.software.leanback"
        android:required="false" />
    <uses-feature
        android:name="android.hardware.touchscreen"
        android:required="false" />

    <application`
  );
}

if (!manifest.includes('android:usesCleartextTraffic')) {
  manifest = manifest.replace(
    '<application',
    '<application\n        android:usesCleartextTraffic="true"\n        android:banner="@drawable/tv_banner"'
  );
} else if (!manifest.includes('android:banner=')) {
  manifest = manifest.replace(
    '<application',
    '<application\n        android:banner="@drawable/tv_banner"'
  );
}

if (!manifest.includes('android:screenOrientation=')) {
  manifest = manifest.replace(
    'android:name=".MainActivity"',
    'android:name=".MainActivity"\n            android:screenOrientation="sensorLandscape"'
  );
}

if (!manifest.includes('android.intent.category.LEANBACK_LAUNCHER')) {
  manifest = manifest.replace(
    '<category android:name="android.intent.category.LAUNCHER" />',
    `<category android:name="android.intent.category.LAUNCHER" />
                <category android:name="android.intent.category.LEANBACK_LAUNCHER" />`
  );
}

const extraPermissions = [
  'android.permission.ACCESS_NETWORK_STATE',
  'android.permission.WAKE_LOCK',
];

for (const perm of extraPermissions) {
  if (!manifest.includes(perm)) {
    manifest = manifest.replace(
      '<uses-permission android:name="android.permission.INTERNET" />',
      `<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="${perm}" />`
    );
  }
}

fs.writeFileSync(manifestPath, manifest, 'utf8');
console.log('Updated AndroidManifest.xml with Android TV Leanback support.');

// 2. Configure MainActivity.java to allow WebView stream autoplay & mixed content
const mainActivityJava = `package com.telugutv.ultra;

import android.webkit.WebSettings;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onStart() {
        super.onStart();
        if (getBridge() != null && getBridge().getWebView() != null) {
            WebView webView = getBridge().getWebView();
            WebSettings settings = webView.getSettings();
            settings.setMediaPlaybackRequiresUserGesture(false);
            settings.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
            settings.setDomStorageEnabled(true);
            settings.setJavaScriptEnabled(true);
            webView.setKeepScreenOn(true);
        }
    }
}
`;

fs.mkdirSync(path.dirname(mainActivityPath), { recursive: true });
fs.writeFileSync(mainActivityPath, mainActivityJava, 'utf8');
console.log('Updated MainActivity.java for Android TV media playback.');

// 3. Generate Android TV Banner (320x180) and App Launcher Icons from pwa-512x512.png
const sourceIconPath = path.join(rootDir, 'public', 'pwa-512x512.png');
if (fs.existsSync(sourceIconPath)) {
  const drawableDir = path.join(resDir, 'drawable');
  fs.mkdirSync(drawableDir, { recursive: true });

  const iconForBanner = await sharp(sourceIconPath)
    .resize(132, 132, { fit: 'contain', background: { r: 8, g: 8, b: 8, alpha: 0 } })
    .png()
    .toBuffer();

  const bannerSvg = Buffer.from(
    `<svg width="320" height="180" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#09090b" />
          <stop offset="100%" stop-color="#18181b" />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#bg)" />
      <rect x="0" y="174" width="320" height="6" fill="#f97316" />
      <text x="170" y="84" font-family="sans-serif" font-weight="900" font-size="22" fill="#ffffff">TELUGU</text>
      <text x="170" y="112" font-family="sans-serif" font-weight="800" font-size="20" fill="#f97316">ULTRA TV</text>
    </svg>`
  );

  await sharp(bannerSvg)
    .composite([{ input: iconForBanner, left: 24, top: 24 }])
    .png()
    .toFile(path.join(drawableDir, 'tv_banner.png'));

  const mipmaps = [
    { dir: 'mipmap-mdpi', size: 48 },
    { dir: 'mipmap-hdpi', size: 72 },
    { dir: 'mipmap-xhdpi', size: 96 },
    { dir: 'mipmap-xxhdpi', size: 144 },
    { dir: 'mipmap-xxxhdpi', size: 192 },
  ];

  for (const { dir, size } of mipmaps) {
    const targetDir = path.join(resDir, dir);
    if (fs.existsSync(targetDir)) {
      await sharp(sourceIconPath).resize(size, size).png().toFile(path.join(targetDir, 'ic_launcher.png'));
      await sharp(sourceIconPath).resize(size, size).png().toFile(path.join(targetDir, 'ic_launcher_round.png'));
      await sharp(sourceIconPath).resize(size, size).png().toFile(path.join(targetDir, 'ic_launcher_foreground.png'));
    }
  }
  console.log('Generated Android TV Leanback banner and launcher icons.');
}
