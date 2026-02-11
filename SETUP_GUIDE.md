# RN Brainy - Setup और Deployment Guide

## 📋 आवश्यकताएं

- Node.js 16+
- npm या yarn
- Expo CLI
- iOS के लिए: Xcode (Mac)
- Android के लिए: Android Studio

## 🚀 Quick Start

### 1. डिपेंडेंसीज इंस्टॉल करें

```bash
cd /home/ubuntu/SmartOfficeApp
npm install
```

### 2. डेवलपमेंट सर्वर शुरू करें

```bash
npm start
```

### 3. ऐप चलाएं

```bash
# iOS सिम्युलेटर में
npm run ios

# Android एमुलेटर में
npm run android

# वेब ब्राउज़र में
npm run web
```

## 📱 Features

### ✅ Implemented
- [x] Dashboard with recent items
- [x] Document management (create, edit, delete)
- [x] Spreadsheet management (create, edit, delete)
- [x] File management (upload, download, delete)
- [x] Offline-first SQLite database
- [x] Theme system (Light/Dark/Auto)
- [x] Color schemes (Blue, Green, Purple, Orange, Red)
- [x] Multilingual support (English & Hindi)
- [x] Settings screen
- [x] Cloud backup toggle

### 🔜 Coming Soon
- [ ] Cloud backup integration (Google Drive/Dropbox)
- [ ] Real-time collaboration
- [ ] Advanced spreadsheet formulas
- [ ] AI-powered features
- [ ] Document sharing
- [ ] Export/Import functionality

## 🎨 Customization

### Theme Colors

`src/context/ThemeContext.tsx` में colors को customize करें:

```typescript
const lightColors = {
  background: '#ffffff',
  surface: '#f9fafb',
  primary: '#3b82f6',
  // ... अन्य colors
};
```

### Translations

`src/localization/strings.ts` में नई भाषाएं जोड़ें:

```typescript
export const strings = {
  en: { /* English */ },
  hi: { /* Hindi */ },
  // अपनी भाषा यहाँ जोड़ें
};
```

## 📦 Build और Deploy

### iOS Build

```bash
# Development build
eas build --platform ios

# Production build
eas build --platform ios --auto-submit
```

### Android Build

```bash
# Development build
eas build --platform android

# Production build (APK)
eas build --platform android --local

# Production build (AAB for Play Store)
eas build --platform android --auto-submit
```

## 🔐 Environment Variables

`.env` फाइल बनाएं:

```
EXPO_PUBLIC_API_URL=your_api_url
EXPO_PUBLIC_CLOUD_BACKUP_KEY=your_backup_key
```

## 📊 Database Schema

### Documents Table
```sql
CREATE TABLE documents (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  type TEXT NOT NULL,
  content TEXT,
  createdAt INTEGER NOT NULL,
  updatedAt INTEGER NOT NULL,
  isSynced INTEGER DEFAULT 0
);
```

### Files Table
```sql
CREATE TABLE files (
  id TEXT PRIMARY KEY,
  fileName TEXT NOT NULL,
  fileUri TEXT NOT NULL,
  fileSize INTEGER NOT NULL,
  mimeType TEXT,
  createdAt INTEGER NOT NULL,
  isSynced INTEGER DEFAULT 0
);
```

### Spreadsheet Data Table
```sql
CREATE TABLE spreadsheet_data (
  id TEXT PRIMARY KEY,
  documentId TEXT NOT NULL,
  rowIndex INTEGER NOT NULL,
  columnIndex INTEGER NOT NULL,
  value TEXT,
  formula TEXT,
  FOREIGN KEY(documentId) REFERENCES documents(id)
);
```

## 🐛 Troubleshooting

### npm install fails
```bash
# Cache clear करें
npm cache clean --force

# फिर से install करें
npm install
```

### Expo start नहीं हो रहा
```bash
# Expo CLI update करें
npm install -g expo-cli@latest

# फिर से try करें
npm start
```

### Database errors
```bash
# Database को reset करें
rm -rf node_modules/.expo
npm install
```

## 📚 Project Structure

```
SmartOfficeApp/
├── src/
│   ├── context/
│   │   └── ThemeContext.tsx
│   ├── database/
│   │   └── db.ts
│   ├── hooks/
│   │   └── useTranslation.ts
│   ├── localization/
│   │   └── strings.ts
│   └── screens/
│       ├── DashboardScreen.tsx
│       ├── DocumentsScreen.tsx
│       ├── SpreadsheetsScreen.tsx
│       ├── FilesScreen.tsx
│       ├── SettingsScreen.tsx
│       ├── DocumentEditorScreen.tsx
│       └── SpreadsheetEditorScreen.tsx
├── App.tsx
├── app.json
└── package.json
```

## 🤝 Support

किसी भी समस्या के लिए issues create करें या documentation देखें।

## 📄 License

MIT

---

**Made with ❤️ by RN Brainy Team**
