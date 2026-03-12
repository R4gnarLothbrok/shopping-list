# 🛒 Fresh List - Cloud Setup Guide

Your shopping list app now syncs in real-time across both phones! Here's how to set it up.

## Step 1: Create a Firebase Project (5 minutes)

1. Go to **[firebase.google.com](https://firebase.google.com)**
2. Click **"Get Started"** → **"Create a project"**
3. Name it: `shopping-list-sync`
4. Choose your country, accept terms, click **"Create Project"**
5. Wait for it to complete, then click **"Continue"**

## Step 2: Enable Realtime Database

1. In the Firebase console, go to **Build** → **Realtime Database**
2. Click **"Create Database"**
3. Choose your region (pick the one closest to you)
4. Select **"Start in test mode"** (we'll secure it later)
5. Click **"Enable"**

## Step 3: Enable Email/Password Authentication

1. Go to **Build** → **Authentication**
2. Click **"Get Started"**
3. Click **"Email/Password"**
4. Toggle **"Enable"** and click **"Save"**

## Step 4: Get Your Firebase Config

1. In Firebase console, click the **⚙️ Settings** icon (top left)
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click **"Web"** (the `</>` icon) to create a web app
5. Give it a name: `shopping-list`
6. Check the box for Firebase Hosting (optional)
7. Click **"Register app"**
8. Copy the config object that looks like:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.REGION.firebasedatabase.app",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 5: Update the App Code

In the `shopping-list-cloud.jsx` file, find this section:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDL_placeholder_key_replace_with_yours",
  authDomain: "shopping-list-sync.firebaseapp.com",
  projectId: "shopping-list-sync",
  databaseURL: "https://shopping-list-sync-default-rtdb.europe-west1.firebasedatabase.app",
  storageBucket: "shopping-list-sync.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

Replace it with your actual config from Step 4. **Keep the closing brace and semicolon!**

## Step 6: Deploy to the Web (Choose One)

### Option A: Firebase Hosting (Easiest - Free)

1. Install Node.js if you don't have it: [nodejs.org](https://nodejs.org)
2. Open a terminal/command prompt
3. Create a folder for your project:
   ```bash
   mkdir shopping-list-app
   cd shopping-list-app
   ```
4. Create a `package.json` file:
   ```json
   {
     "name": "shopping-list",
     "version": "1.0.0"
   }
   ```
5. Install Firebase CLI:
   ```bash
   npm install -g firebase-tools
   ```
6. Login to Firebase:
   ```bash
   firebase login
   ```
7. Initialize Firebase in your folder:
   ```bash
   firebase init hosting
   ```
   - Choose your project
   - Use `public` as public directory
   - Don't overwrite index.html
8. Create `public/index.html` with the React app
9. Deploy:
   ```bash
   firebase deploy
   ```
10. You'll get a live URL like: `https://shopping-list-sync.web.app`

### Option B: Vercel (Simplest - Free)

1. Create a GitHub account and upload your code
2. Go to [vercel.com](https://vercel.com)
3. Click **"Import Project"**
4. Select your GitHub repo
5. Click **"Deploy"**
6. You'll get a live URL instantly!

### Option C: Netlify (Also Simple - Free)

1. Go to [netlify.com](https://netlify.com)
2. Click **"Drop your site here"** or connect GitHub
3. Upload your app
4. You'll get a live URL!

## Step 7: Set Up Database Security (Important!)

1. Go back to Firebase → **Realtime Database**
2. Click **"Rules"** tab
3. Replace the rules with:

```json
{
  "rules": {
    "lists": {
      "$listCode": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

4. Click **"Publish"**

⚠️ **Note**: These rules are for development only. For production, you'd want to add authentication checks.

## How Your Wife Uses It

1. **First Person (You):**
   - Create an account with your email and password
   - You'll get a unique **List Code** (8 characters)
   - Share this code with your wife

2. **Second Person (Your Wife):**
   - At the login screen, scroll down to **"Already have a list code?"**
   - Create her own account with her email and password
   - Enter your **List Code** in the code field
   - Click **"Join Shared List"**
   - She's now synced to your list!

## Real-Time Syncing

- When you add an item on your phone, it appears on your wife's phone instantly
- When she checks off an item, you see it updated immediately
- Changes sync whenever there's an internet connection
- The app works offline and syncs when connection returns

## Troubleshooting

**"Firebase not ready" error:**
- Refresh the page
- Check your internet connection
- Make sure you replaced the config correctly

**Login not working:**
- Make sure you've enabled Email/Password auth in Firebase
- Check your email spelling
- Use at least 6 characters for password

**Items not syncing:**
- Make sure both phones are signed in with the same list code
- Check internet connection
- Try refreshing the page
- Check Firebase console to see if database is running

**List code not working:**
- Make sure both people use the SAME list code
- List codes are 8 uppercase characters
- The code is shown at the top of the app

## Testing Locally Before Deploying

If you want to test before going live:

1. Save the `shopping-list-cloud.jsx` as your component
2. Create a React app locally: `npx create-react-app shopping-list`
3. Replace `src/App.js` with your component
4. Run `npm start`
5. Test in your browser

## Support

If you hit any issues:
- Check [Firebase docs](https://firebase.google.com/docs)
- Try the Firebase console to see what's happening
- Make sure your internet connection is stable on both phones

Happy shopping! 🥬🛒
