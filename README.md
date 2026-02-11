# SmartOffice Mobile App

एक क्रॉस-प्लेटफॉर्म मोबाइल ऐप्लिकेशन जो iOS और Android दोनों पर काम करता है, ऑफलाइन डेटा स्टोरेज के साथ।

## विशेषताएं

✅ **क्रॉस-प्लेटफॉर्म**: iOS और Android दोनों पर काम करता है  
✅ **ऑफलाइन-फर्स्ट**: SQLite के साथ स्थानीय डेटा स्टोरेज  
✅ **दस्तावेज़ संपादन**: रिच टेक्स्ट संपादक  
✅ **स्प्रेडशीट**: ग्रिड-आधारित डेटा प्रबंधन  
✅ **फाइल प्रबंधन**: क्लाउड फाइल अपलोड और डाउनलोड  
✅ **सिंक्रोनाइजेशन**: क्लाउड के साथ स्वचालित सिंक  

## आवश्यकताएं

- Node.js 16 या उससे अधिक
- npm या yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS के लिए: Xcode (Mac पर)
- Android के लिए: Android Studio

## इंस्टॉलेशन

```bash
# डिपेंडेंसीज इंस्टॉल करें
npm install

# या yarn के साथ
yarn install
```

## चलाना

```bash
# Expo डेवलपमेंट सर्वर शुरू करें
npm start

# iOS सिम्युलेटर में खोलें
npm run ios

# Android एमुलेटर में खोलें
npm run android

# वेब ब्राउज़र में खोलें
npm run web
```

## प्रोजेक्ट संरचना

```
SmartOfficeApp/
├── src/
│   ├── database/
│   │   └── db.ts              # SQLite डेटाबेस और ऑपरेशन
│   └── screens/
│       ├── DashboardScreen.tsx # होम स्क्रीन
│       ├── DocumentsScreen.tsx # दस्तावेज़ प्रबंधन
│       ├── SpreadsheetsScreen.tsx # स्प्रेडशीट प्रबंधन
│       ├── FilesScreen.tsx     # फाइल प्रबंधन
│       ├── DocumentEditorScreen.tsx # दस्तावेज़ संपादक
│       └── SpreadsheetEditorScreen.tsx # स्प्रेडशीट संपादक
├── App.tsx                     # मुख्य ऐप कंपोनेंट
├── app.json                    # Expo कॉन्फ़िगरेशन
└── package.json                # डिपेंडेंसीज
```

## डेटाबेस स्कीमा

### Documents Table
- `id`: यूनिक आइडेंटिफायर
- `title`: दस्तावेज़ का शीर्षक
- `type`: 'document' या 'spreadsheet'
- `content`: दस्तावेज़ की सामग्री
- `createdAt`: निर्माण समय
- `updatedAt`: अंतिम अपडेट समय
- `isSynced`: क्लाउड सिंक स्थिति

### Files Table
- `id`: यूनिक आइडेंटिफायर
- `fileName`: फाइल का नाम
- `fileUri`: स्थानीय फाइल पथ
- `fileSize`: फाइल का आकार
- `mimeType`: फाइल का MIME प्रकार
- `createdAt`: अपलोड समय
- `isSynced`: क्लाउड सिंक स्थिति

### Spreadsheet Data Table
- `id`: यूनिक आइडेंटिफायर
- `documentId`: संबंधित दस्तावेज़
- `rowIndex`: पंक्ति संख्या
- `columnIndex`: कॉलम संख्या
- `value`: सेल का मान
- `formula`: सेल का फॉर्मूला (वैकल्पिक)

## अगले कदम

- [ ] क्लाउड सिंक्रोनाइजेशन लागू करें
- [ ] AI-संचालित सुविषेषताएं जोड़ें
- [ ] स्प्रेडशीट फॉर्मूला समर्थन
- [ ] रीयल-टाइम सहयोग
- [ ] ऑफलाइन-ऑनलाइन कॉन्फ्लिक्ट रेजोल्यूशन

## लाइसेंस

MIT

## समर्थन

किसी भी समस्या या सुझाव के लिए कृपया एक issue बनाएं।
