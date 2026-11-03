# Buddy Budget

A personal budgeting app for iOS, Android and web. Sign up, set a monthly budget, log expenses, and see how much you have left at a glance.

Built with **Expo SDK 54**, **React Native**, **TypeScript**, **Expo Router** and **Firebase** (Authentication and Cloud Firestore).

## Features

- Email sign-up and log-in with Firebase Authentication
- Monthly budget card showing spent vs. remaining
- Add expenses from a modal with amount, description, date and category
- Live transaction list that updates in real time through Firestore listeners
- Profile screen to change your monthly budget

## Run it

```bash
npm install
cp .env.example .env   # add your Firebase web config
npx expo start
```

Firebase config is read from `EXPO_PUBLIC_FIREBASE_*` environment variables in `firebaseConfig.ts`, so no keys are committed.

## Project layout

```
app/            Screens (Expo Router): (auth), (tabs), expense modal
app/context/    Auth context
app/hooks/      useBudgetData: profile and live transactions
app/services/   Firestore reads and writes
components/     Budget card, transaction row, segmented control, floating action button
```
