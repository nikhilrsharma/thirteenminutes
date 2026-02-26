# 13 minutes

> a quieter kind of social

## Deploy in 5 minutes

### 1. Install dependencies
```bash
npm install
```

### 2. Run locally
```bash
npm run dev
```
Open http://localhost:5173

### 3. Add localhost to Google Cloud Console
Go to [Google Cloud Console](https://console.cloud.google.com) → APIs & Services → Credentials → your OAuth client → add to **Authorized JavaScript origins**:
```
http://localhost:5173
```

### 4. Deploy to Vercel (free, one command)
```bash
npm install -g vercel
vercel
```
Copy the deployed URL (e.g. `https://13minutes.vercel.app`) and add it to **Authorized JavaScript origins** in Google Cloud Console.

### 5. That's it
Google OAuth will work on both localhost and your deployed URL.

---

## Sign out
To sign out a user (clear their session), open the browser console and run:
```js
localStorage.removeItem("auth_user")
```
Then refresh.
