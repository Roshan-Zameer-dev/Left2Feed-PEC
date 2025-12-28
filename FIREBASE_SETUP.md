# Firebase Configuration Guide

## Firebase Storage CORS Configuration

### Problem
Firebase Storage blocks cross-origin requests from localhost by default, causing CORS errors during development.

### Solution: Apply CORS Configuration

#### Prerequisites
- Install [Google Cloud SDK](https://cloud.google.com/sdk/docs/install)
- Authenticate with your Firebase project

#### Steps

1. **Install Google Cloud SDK** (if not already installed)
   - Download from: https://cloud.google.com/sdk/docs/install
   - Follow installation instructions for your OS

2. **Authenticate with Google Cloud**
   ```bash
   gcloud auth login
   ```

3. **Set your project**
   ```bash
   gcloud config set project left2feed-132c4
   ```

4. **Apply CORS configuration**
   ```bash
   gsutil cors set cors.json gs://left2feed-132c4.appspot.com
   ```

5. **Verify CORS configuration**
   ```bash
   gsutil cors get gs://left2feed-132c4.appspot.com
   ```

#### CORS Configuration Details

The `cors.json` file allows:
- **Origins**: `http://localhost:5173`, `http://localhost:5174`, and your Firebase hosting domains
- **Methods**: GET, POST, PUT, DELETE, HEAD
- **Max Age**: 3600 seconds (1 hour)
- **Response Headers**: Content-Type, Authorization, etc.

---

## Firebase Storage Security Rules

### Current Issue
Your Firebase Storage may have restrictive security rules that prevent uploads.

### Recommended Rules

Go to [Firebase Console](https://console.firebase.google.com/) → Storage → Rules and update:

```javascript
rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {
    // Allow authenticated users to upload profile pictures to their own folder
    match /profile_pictures/{userId}/{allPaths=**} {
      allow read: if true; // Public read access for profile pictures
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to upload documents to their own folder
    match /documents/{userId}/{allPaths=**} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Allow authenticated users to upload food images to their own folder
    match /food_images/{userId}/{allPaths=**} {
      allow read: if true; // Public read access for food images
      allow write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

### Rules Explanation

1. **Profile Pictures**: 
   - Anyone can read (for displaying in UI)
   - Only the owner can upload/modify

2. **Documents**: 
   - Only the owner can read/write (private verification docs)

3. **Food Images**: 
   - Anyone can read (for food listings)
   - Only the owner can upload/modify

---

## Troubleshooting

### CORS Error Persists After Configuration

1. **Clear browser cache** and hard reload (Ctrl+Shift+R)
2. **Wait a few minutes** for CORS changes to propagate
3. **Check Firebase Storage rules** are correctly set
4. **Verify authentication** - user must be logged in

### gsutil Command Not Found

Install Google Cloud SDK:
- **Windows**: Download installer from Google Cloud
- **Mac**: `brew install google-cloud-sdk`
- **Linux**: Follow [official guide](https://cloud.google.com/sdk/docs/install)

### Permission Denied

Ensure you have:
- Owner or Editor role in the Firebase project
- Authenticated with the correct Google account
- Selected the correct project with `gcloud config set project`

---

## Alternative: Firebase Emulator (Development Only)

For local development without CORS issues:

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Initialize emulators**
   ```bash
   firebase init emulators
   ```

3. **Start emulators**
   ```bash
   firebase emulators:start
   ```

4. **Update firebase.ts** to use emulators in development (already configured if using `connectStorageEmulator`)
