# TeamChat

A dark, minimalistic, Slack-like team chat mobile application built with React Native, Expo, TypeScript (strict mode), React Navigation, and Zustand.

## Features
- **Authentication**: Email/password sign up & login, persistent session via `expo-secure-store`, logout
- **Channels & DMs**: Public/private channels, create/join/leave channels, 1:1 DMs with online/offline presence
- **Chat**: Inverted paginated list, grouped consecutive messages, date separators, typing indicator, optimistic send with sent/failed state, emoji reactions, threads, image attachments
- **Device APIs**: Push notifications (`expo-notifications`), image picker (`expo-image-picker`), haptics (`expo-haptics`), clipboard (`expo-clipboard`), share sheet, offline queue (`NetInfo`), biometric app lock (`expo-local-authentication`)
- **Backend Abstraction**: `src/services/chatService.ts` provides an `IChatService` repository interface with a seeded mock implementation ready to swap with Firebase.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in Firebase credentials if connecting a live Firebase project:
   ```bash
   cp .env.example .env
   ```

## Running the App

- **Start dev server**: `npx expo start`
- **iOS Simulator**: Press `i` in the Expo CLI or run `npx expo start --ios`
- **Android Emulator**: Press `a` in the Expo CLI or run `npx expo start --android`
- **Physical Device**:
  - **Expo Go**: Scan the QR code from `npx expo start` with the Expo Go app.
  - **Development Build** (required for full push notifications / native modules): `npx expo run:ios` or `npx expo run:android`, or build with EAS (`npx eas-cli@latest build --profile development`).

## Verification

- Typecheck: `npx tsc --noEmit`
- Tests: `npm test`
