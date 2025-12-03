# Deployment Guide - SandeshJoApp

This guide covers how to deploy the **Backend** to Vercel and the **Mobile App** using Expo EAS.

## 1. Backend Deployment (Vercel)

### Prerequisites
- A [Vercel](https://vercel.com/) account.
- [Vercel CLI](https://vercel.com/docs/cli) installed (`npm i -g vercel`).
- Your project pushed to a Git repository (GitHub/GitLab/Bitbucket).

### Steps
1.  **Navigate to Backend**:
    ```bash
    cd backend
    ```
2.  **Login to Vercel**:
    ```bash
    vercel login
    ```
3.  **Deploy**:
    ```bash
    vercel
    ```
    - Follow the prompts.
    - Set the build command to `npm install` (or leave default).
    - Set the output directory to `.` (or leave default).

4.  **Environment Variables**:
    - Go to your Vercel Project Dashboard > Settings > Environment Variables.
    - Add your Firebase Service Account keys (if you are using them in `server.js`).

5.  **Update Mobile App**:
    - Once deployed, copy the production URL (e.g., `https://sandeshjoapp-backend.vercel.app`).
    - Update `mobile/src/services/SyncService.js` to use this URL instead of `localhost`.

---

## 2. Mobile App Deployment (Expo EAS)

### Prerequisites
- An [Expo](https://expo.dev/) account.
- [EAS CLI](https://docs.expo.dev/eas/cli/) installed (`npm i -g eas-cli`).

### Steps
1.  **Navigate to Mobile**:
    ```bash
    cd mobile
    ```
2.  **Login to EAS**:
    ```bash
    eas login
    ```
3.  **Configure Project**:
    ```bash
    eas build:configure
    ```
    - Select `Android` and/or `iOS`.

4.  **Build for Preview (Internal Testing)**:
    ```bash
    eas build -p android --profile preview
    # or
    eas build -p ios --profile preview
    ```
    - This will generate an APK (Android) or a Simulator build (iOS).

5.  **Build for Production (Store)**:
    ```bash
    eas build -p android --profile production
    # or
    eas build -p ios --profile production
    ```
    - This generates an AAB (Android App Bundle) for the Play Store.

### Troubleshooting
- **Build Failures**: Check the logs provided in the EAS dashboard link.
- **Credentials**: EAS will ask to generate Keystores/Certificates. Let it handle this automatically unless you have your own.
