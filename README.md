# 👥 KinKeeper — Keep Your Friendships Alive

KinKeeper is a modern friendship management app that helps you stay connected with the people who matter most. Track interactions, set contact goals, and never let an important relationship fade.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| **Next.js 14** (App Router) | React framework with file-based routing |
| **React 18** | UI library |
| **Tailwind CSS** | Utility-first styling |
| **DaisyUI** | Tailwind component library |
| **Recharts** | Pie chart analytics |
| **react-hot-toast** | Toast notifications |
| **Font Awesome 6** | Icons |
| **Inter (Google Fonts)** | Typography |

## ✨ Key Features

1. **Friend Dashboard** — View all friends as cards with status (On Track / Almost Due / Overdue), tags, and days since last contact. Loaded from `friends.json` with a loading animation.

2. **Friend Detail Page** — Two-column layout with profile info, bio, action buttons (Snooze, Archive, Delete), stats overview, editable relationship goal, and a Quick Check-In panel (Call / Text / Video) that logs to the Timeline.

3. **Timeline** — Full interaction history with filter by type (Call / Text / Video), sort by date (newest/oldest), and beautiful timeline UI with icons.

4. **Friendship Analytics** — Stats page with a Recharts pie chart showing interaction breakdown, plus progress bars for each type.

5. **Toast Notifications** — Every check-in action triggers a contextual toast notification.

6. **404 Page** — Custom not-found page for unknown routes.

7. **Fully Responsive** — Mobile, tablet, and desktop layouts.

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🌐 Deployment

Deploy to **Vercel** by connecting your GitHub repo — it auto-detects Next.js. Or use Netlify / Cloudflare Pages with `npm run build` and the `.next` output directory.
