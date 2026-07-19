<div align="center">

# 🏋️ GymLogSporGunlugu

**Spor salonu antrenmanlarını takip etmek için React Native ile geliştirilmiş, App Store ve Google Play'de yayında olan mobil uygulama.**
**A React Native workout tracking app for the gym, live on the App Store and Google Play.**

[![App Store](https://img.shields.io/badge/App%20Store-Yayında-0D96F6?logo=apple&logoColor=white)](https://apps.apple.com/us/app/gymlogsporgunlugu/id6757125327)
[![Google Play](https://img.shields.io/badge/Google%20Play-Yayında-414141?logo=googleplay&logoColor=white)](https://play.google.com/store/apps/details?id=com.gorkemuysal.gymlogsporgunlugu)
[![React Native](https://img.shields.io/badge/React%20Native-0.82-61DAFB?logo=react&logoColor=black)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

</div>

---

## 🇹🇷 Türkçe

### Hakkında

GymLogSporGunlugu, spor salonunda yapılan antrenmanları kaydetmeyi, geçmiş performansı takip etmeyi ve vücut ölçümlerindeki değişimi görselleştirmeyi amaçlayan bir React Native uygulamasıdır. Uygulama tek başıma tasarlanıp geliştirildi ve hem **App Store** hem **Google Play**'de yayınlandı.

- 📱 App Store: https://apps.apple.com/us/app/gymlogsporgunlugu/id6757125327
- 🤖 Google Play: https://play.google.com/store/apps/details?id=com.gorkemuysal.gymlogsporgunlugu

### Özellikler

- **Egzersiz kütüphanesi** — Göğüs, sırt, biceps, triceps, omuz, bacak, ön kol, karın ve kardiyo kategorilerinde onlarca egzersiz, her biri Lottie ile animasyonlu hareket gösterimi içerir.
- **Antrenman kaydı** — Yapılan setleri, tekrarları ve ağırlıkları kaydedip geçmiş kayıtları ("Son Değişiklikler", "Tüm Kayıtlar") egzersiz bazında görüntüleme.
- **İlerleme grafikleri** — Egzersiz bazlı ilerleme çizgi grafiği, vücut ağırlığı grafiği ve vücut skoru grafiği.
- **Takvim görünümü** — Hangi günlerde antrenman yapıldığını takvim üzerinden görme.
- **Favoriler** — Sık kullanılan egzersizleri favorilere ekleyip hızlı erişim.
- **Profil ve BMI** — Kullanıcı profili ve vücut kitle indeksi (BMI) hesaplama.
- **Onboarding & rehber akışı** — İlk açılışta kullanıcıyı yönlendiren tanıtım ekranları ve uygulama içi rehber modalı.
- **Yerel veri saklama** — Tüm veriler cihazda `AsyncStorage` ile saklanır, herhangi bir backend/sunucu gerektirmez.

### Kullanılan Teknolojiler

| Katman | Teknoloji |
|---|---|
| Framework | React Native 0.82 (New Architecture), React 19 |
| Dil | TypeScript |
| Navigasyon | React Navigation (Stack + Bottom Tabs) |
| State yönetimi | React Context API (`ExerciseRecordsContext`, `FavouritesContext`, `ProfileContext`) |
| Yerel depolama | `@react-native-async-storage/async-storage` |
| Animasyon | `lottie-react-native` |
| Grafikler | `react-native-chart-kit`, `react-native-gifted-charts` |
| Takvim | `react-native-calendars` |
| Diğer UI | `@shopify/flash-list`, `react-native-linear-gradient`, `react-native-modal`, `react-native-svg`, `react-native-size-matters` |
| Test | Jest |
| Debug | Reactotron |

### Proje Yapısı

```
src/
├── assets/          # Fontlar, görseller, Lottie animasyonları
├── components/       # Yeniden kullanılabilir UI bileşenleri
├── context/          # Context API ile global state (kayıtlar, favoriler, profil)
├── data/             # Statik veri (egzersiz listesi, animasyon eşlemeleri)
├── hooks/             # Custom React hook'ları
├── navigation/        # Stack ve Bottom Tab navigasyon yapılandırması
├── screens/           # Uygulama ekranları
├── styles/            # Ortak renk/tipografi tanımları
└── utils/             # Yardımcı fonksiyonlar (BMI hesaplayıcı vb.)
```

### Yerel Kurulum

> Bu bölüm, projeyi kendi cihazınızda derlemek istemeniz durumu içindir. Uygulamayı kullanmak için yukarıdaki mağaza linklerinden indirebilirsiniz.

**Gereksinimler:** Node.js ≥ 20, bir React Native geliştirme ortamı ([resmi kurulum rehberi](https://reactnative.dev/docs/set-up-your-environment)), Android için Android Studio, iOS için Xcode + CocoaPods.

```sh
# Bağımlılıkları kur
yarn install

# iOS için CocoaPods bağımlılıklarını kur
bundle install
bundle exec pod install --project-directory=ios

# Metro'yu başlat
yarn start

# Uygulamayı çalıştır
yarn android
# veya
yarn ios
```

> **Not:** Release (imzalı) Android build'i almak için gereken keystore ve imzalama bilgileri güvenlik nedeniyle bu repoda **bulunmuyor**. Kendi keystore'unuzu oluşturup `~/.gradle/gradle.properties` içine eklemeniz gerekir — detaylar için [Android imzalı APK dokümantasyonu](https://reactnative.dev/docs/signed-apk-android).

### İletişim

Sorularınız veya geri bildirimleriniz için: **gorkmuysal@gmail.com**

---

## 🇬🇧 English

### About

GymLogSporGunlugu is a React Native app for logging gym workouts, tracking historical performance, and visualizing changes in body metrics over time. It was designed and built solo, and is published on both the **App Store** and **Google Play**.

- 📱 App Store: https://apps.apple.com/us/app/gymlogsporgunlugu/id6757125327
- 🤖 Google Play: https://play.google.com/store/apps/details?id=com.gorkemuysal.gymlogsporgunlugu

### Features

- **Exercise library** — Dozens of exercises across chest, back, biceps, triceps, shoulders, legs, forearms, abs and cardio categories, each with a Lottie-animated movement demo.
- **Workout logging** — Record sets, reps and weights per exercise, and browse history ("Recent Changes", "All Records") per exercise.
- **Progress charts** — Per-exercise progress line chart, body weight chart, and body score chart.
- **Calendar view** — See which days had a logged workout at a glance.
- **Favorites** — Bookmark frequently used exercises for quick access.
- **Profile & BMI** — User profile screen with BMI (Body Mass Index) calculation.
- **Onboarding & guided tour** — First-launch onboarding flow and an in-app guide modal.
- **Local-first storage** — All data is persisted on-device via `AsyncStorage`; no backend/server required.

### Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.82 (New Architecture), React 19 |
| Language | TypeScript |
| Navigation | React Navigation (Stack + Bottom Tabs) |
| State management | React Context API (`ExerciseRecordsContext`, `FavouritesContext`, `ProfileContext`) |
| Local storage | `@react-native-async-storage/async-storage` |
| Animation | `lottie-react-native` |
| Charts | `react-native-chart-kit`, `react-native-gifted-charts` |
| Calendar | `react-native-calendars` |
| Other UI | `@shopify/flash-list`, `react-native-linear-gradient`, `react-native-modal`, `react-native-svg`, `react-native-size-matters` |
| Testing | Jest |
| Debugging | Reactotron |

### Project Structure

```
src/
├── assets/          # Fonts, images, Lottie animations
├── components/       # Reusable UI components
├── context/          # Global state via Context API (records, favorites, profile)
├── data/             # Static data (exercise list, animation mappings)
├── hooks/             # Custom React hooks
├── navigation/        # Stack and bottom-tab navigation setup
├── screens/           # App screens
├── styles/            # Shared color/typography definitions
└── utils/             # Helper functions (BMI calculator, etc.)
```

### Local Setup

> This section is for building the project locally. To just use the app, download it from the store links above.

**Requirements:** Node.js ≥ 20, a working React Native environment ([official guide](https://reactnative.dev/docs/set-up-your-environment)), Android Studio for Android, Xcode + CocoaPods for iOS.

```sh
# Install dependencies
yarn install

# Install CocoaPods dependencies for iOS
bundle install
bundle exec pod install --project-directory=ios

# Start Metro
yarn start

# Run the app
yarn android
# or
yarn ios
```

> **Note:** The keystore and signing credentials required to produce a signed Android release build are **intentionally excluded** from this repository for security reasons. To build a release yourself, generate your own keystore and add it to `~/.gradle/gradle.properties` — see the [React Native signed APK docs](https://reactnative.dev/docs/signed-apk-android).

### Contact

Questions or feedback: **gorkmuysal@gmail.com**
