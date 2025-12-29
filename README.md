
# 📱 Daily Fetal Movement (DFM) / Kick Counter App

A production-quality, offline-first mobile application built using **Expo + React Native (TypeScript)**.
The app helps track the time taken to feel **10 fetal movements** and stores all records locally.

---

## ✨ Features

### 🏠 Home Screen — DFM (Kick counter)
- Static educational article card
- Primary CTA: Record fetal movement
- Past records list with date & duration
- Records persist across app restarts

### ⏱ Record DFM Screen
- Auto-starting timer
- Play / Pause control
- Save session locally
- Manual confirmation after 10 kicks

### ℹ️ Info Sheet
- Read-only modal with step-by-step instructions
- Scrollable and dismissible
- Matches provided design exactly

---

## 🗄 Local Data Storage

- Uses AsyncStorage
- Fully offline (no backend, no APIs)

### Session Structure
```
{
  id: string,
  completedAt: ISOString,
  durationSeconds: number
}
```

---

## 🧠 Architecture

- Clean separation of screens, components, storage, and utils
- Minimal global state
- Easy to explain in interviews

---

## 🛠 Tech Stack

- Expo
- React Native
- TypeScript
- AsyncStorage
- React Navigation
- EAS Build

---

## 📦 Android APK

Built using Expo EAS:

```
eas build -p android --profile production
```

---

## ▶️ Run Locally

```
npm install
npx expo start
```

---

## 👤 Author

Prabor Kar  
GitHub: https://github.com/Praborkar  
Portfolio: https://prabor.netlify.app/
