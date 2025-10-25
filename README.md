# ☁️ Cloud Notes Web App

A real-time note-taking application built with HTML, CSS, JavaScript, and Firebase. Create, edit, and delete notes that sync instantly across devices—no frameworks, no billing required!

## 🎯 Features

- ✅ **Create, Edit, Delete Notes** - Full CRUD operations with title and content
- ⚡ **Real-time Sync** - Notes update instantly without page refresh
- 🎨 **Clean Card Layout** - Responsive sticky-note style design
- 🔐 **Optional Google Authentication** - Sign in to keep your notes private
- 💾 **Auto-sync with Firebase** - Notes persist after reload
- 📱 **Fully Responsive** - Works on desktop, tablet, and mobile

## 🚀 Quick Start Guide

### Prerequisites
- A Google account
- A web browser
- Basic knowledge of HTML/CSS/JS

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name (e.g., "cloud-notes-app")
4. Disable Google Analytics (optional for Spark plan)
5. Click **"Create project"**

### Step 2: Add Web App to Firebase

1. In your Firebase project, click the **Web icon** (`</>`)
2. Register app with a nickname (e.g., "Cloud Notes Web")
3. **Do NOT check** "Also set up Firebase Hosting" yet
4. Click **"Register app"**
5. Copy the `firebaseConfig` object shown

### Step 3: Enable Firebase Realtime Database

1. In Firebase Console, go to **Build → Realtime Database**
2. Click **"Create Database"**
3. Choose a location (e.g., United States)
4. Start in **"Test mode"** (for development)
5. Click **"Enable"**

> **Security Note**: Test mode allows all reads/writes for 30 days. For production, update rules:
```json
{
  "rules": {
    "notes": {
      "public": {
        ".read": true,
        ".write": true
      },
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

### Step 4: Enable Google Authentication (Optional)

1. Go to **Build → Authentication**
2. Click **"Get started"**
3. Click **"Google"** under Sign-in providers
4. Toggle **"Enable"**
5. Select support email
6. Click **"Save"**

### Step 5: Configure Your App

1. Open `firebaseConfig.js` in your code editor
2. Replace the placeholder values with your Firebase config:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
    authDomain: "your-project-id.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
    projectId: "your-project-id",
    storageBucket: "your-project-id.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdefghijklmnop"
};
```

3. Save the file

### Step 6: Test Locally

1. Open `index.html` in your web browser
2. Try creating a note
3. Open the same page in another browser/tab - notes should sync!

### Step 7: Deploy to Firebase Hosting

#### Install Firebase CLI
```bash
npm install -g firebase-tools
```

#### Login to Firebase
```bash
firebase login
```

#### Initialize Firebase in Your Project
```bash
cd "d:\sem 5\CCL Lab\cloud notes app"
firebase init hosting
```

When prompted:
- **Use existing project**: Select your project
- **Public directory**: Press Enter (use default: `public`)
- **Configure as single-page app**: `N` (No)
- **Set up automatic builds**: `N` (No)
- **Overwrite index.html**: `N` (No)

#### Move Files to Public Folder
If Firebase created a `public` folder, move your files there:
```bash
# Windows PowerShell
Move-Item index.html, style.css, app.js, firebaseConfig.js public/
```

Or create `firebase.json` manually in your root directory:
```json
{
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**",
      "README.md"
    ]
  }
}
```

#### Deploy
```bash
firebase deploy --only hosting
```

#### Get Your Live URL
After deployment completes, you'll see:
```
✔  Deploy complete!

Project Console: https://console.firebase.google.com/project/your-project/overview
Hosting URL: https://your-project-id.web.app
```

🎉 **Your app is now live!**

## 📁 Project Structure

```
/cloud-notes-app
 ├── index.html          # Main HTML structure
 ├── style.css           # Styling and responsive design
 ├── app.js              # Core application logic
 ├── firebaseConfig.js   # Firebase configuration
 ├── README.md           # This file
 └── firebase.json       # Firebase hosting config (after init)
```

## 🧩 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Firebase Realtime Database
- **Authentication**: Firebase Auth (Google Sign-In)
- **Hosting**: Firebase Hosting
- **Plan**: Spark (Free)

## 💡 How It Works

### Data Structure
Notes are stored in Firebase Realtime Database:
```
notes/
  ├── public/          # Anonymous user notes
  │   └── noteId1/
  │       ├── title: "My Note"
  │       ├── content: "Note content"
  │       └── timestamp: 1234567890
  └── userId/          # Authenticated user notes
      └── noteId2/
          ├── title: "Private Note"
          ├── content: "Secret stuff"
          └── timestamp: 1234567890
```

### Real-time Sync
The app uses Firebase's `on('value')` listener to detect changes instantly:
```javascript
notesRef.on('value', (snapshot) => {
    const notes = snapshot.val();
    displayNotes(notes);
});
```

## 🎨 Customization

### Change Colors
Edit `style.css`:
```css
/* Main gradient background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Primary button color */
.btn-primary {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Modify Layout
Adjust grid columns in `style.css`:
```css
.notes-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
}
```

## 🔒 Security Best Practices

### For Production:

1. **Update Database Rules**:
```json
{
  "rules": {
    "notes": {
      "$uid": {
        ".read": "$uid === auth.uid",
        ".write": "$uid === auth.uid"
      }
    }
  }
}
```

2. **Restrict API Key**: In Firebase Console → Project Settings → API Keys → Restrict your API key to your domain

3. **Enable App Check**: Add protection against abuse

## 📊 Firebase Spark Plan Limits

| Resource | Free Limit |
|----------|------------|
| Realtime Database Storage | 1 GB |
| Realtime Database Downloads | 10 GB/month |
| Hosting Storage | 10 GB |
| Hosting Transfer | 360 MB/day |
| Authentication | Unlimited users |

Perfect for personal projects and small teams!

## 🐛 Troubleshooting

### Notes Not Saving?
- Check browser console for errors
- Verify Firebase config is correct
- Ensure database rules allow writes

### Authentication Not Working?
- Verify Google Sign-In is enabled in Firebase Console
- Check that authDomain matches your Firebase project

### Deployment Failed?
- Ensure Firebase CLI is installed: `firebase --version`
- Re-login: `firebase logout` then `firebase login`
- Check you selected the correct project: `firebase use --add`

## 📝 License

This project is free to use for educational and personal purposes.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For Firebase issues: [Firebase Support](https://firebase.google.com/support)

---

**Built with ❤️ using Firebase and Vanilla JavaScript**

Happy note-taking! ✨
