# StylePlus POS - Clothing Store PWA (Firebase Ready)

A responsive Arabic (RTL) Progressive Web App for managing a clothing store: POS with A4 PDF & direct WhatsApp invoices, A4 QR code label printing, camera QR scanning, multi-item & color/size supplier purchases with weighted average cost, collections, financials, staff salary advances/partial payments, WhatsApp marketing campaigns, and offline JSON backup/sync.

## Project Structure

```text
styleplus-pwa/
├── index.html             # Main PWA entry point
├── manifest.json          # PWA manifest (installable on Android/iOS/Desktop)
├── sw.js                  # Service Worker for offline caching
├── css/
│   └── styles.css         # Custom RTL & A4 print styles
├── js/
│   ├── firebase-config.js # Your Firebase project keys
│   └── app.js             # Application logic & UI
├── firestore.rules        # Role-based Firestore Security Rules (owner, manager, seller)
├── firebase.json          # Firebase Hosting & Firestore config
└── README.md              # This deployment & permissions guide
```

## Step 1: Create & Configure Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/) and create a new project.
2. Enable **Authentication** -> **Sign-in method** -> **Email/Password**.
3. Create a **Cloud Firestore** database (start in production mode).
4. In **Project Settings** -> **Your apps** -> **Web (`</>`)**, copy your `firebaseConfig` object and paste it into `js/firebase-config.js` (or paste the JSON directly inside the app's **Settings** tab).

## Step 2: Assign User Roles (`owner`, `manager`, `seller`)

The included `firestore.rules` file enforces three roles at the database level:
- **`owner`**: Full access to everything including store settings, user management, and net profits.
- **`manager`**: Access to inventory, purchases, suppliers, collections, expenses, staff salaries, and CRM.
- **`seller`**: Restricted to POS (`sales`, `customers`, and reading `products` / updating `stock` on sale). **Blocked from reading `expenses`, `purchases`, `suppliers`, or `staff`.**

To assign roles:
1. Create your users in **Firebase Console -> Authentication -> Users** (e.g., `owner@store.com`, `manager@store.com`, `cashier@store.com`) and copy each user's **UID**.
2. In **Firestore Database**, create a collection named `users`.
3. For each user, create a document whose **Document ID** is their **UID**, with the field:
   ```json
   {
     "role": "owner",
     "name": "Store Owner"
   }
   ```
   Use `"owner"`, `"manager"`, or `"seller"` for the `role` field.

## Step 3: Deploy to Firebase Hosting & Firestore Rules

Install the Firebase CLI once on your computer:
```bash
npm install -g firebase-tools
```

Login and deploy from inside the `styleplus-pwa/` folder:
```bash
firebase login
firebase init hosting firestore   # Choose your existing project, keep existing firestore.rules & index.html
firebase deploy
```

After deployment, Firebase will give you a live `https://your-project.web.app` URL that you can install on Android, iOS, or Desktop as a PWA.
"# style_plus_pos" 
