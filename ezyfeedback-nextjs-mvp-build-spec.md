# EzyFeedback — Next.js MVP Build Specification

## 1. Project Goal

Build a complete MVP web app named **EzyFeedback**.

EzyFeedback is a feedback widget SaaS platform where a website owner can:

1. Login using phone number and static OTP.
2. Create their profile if they are a new user.
3. Create a new feedback integration.
4. Select and customize a feedback popup template.
5. Generate an `integrationId` and `authId`.
6. Copy a script and add it to their website.
7. Call `InitiateFeedback()` from any page.
8. Collect visitor feedback.
9. View all submitted feedback in the EzyFeedback dashboard.

For now, all data must be stored in local JSON files inside the same Next.js app.

Later, this JSON storage should be easy to replace with MongoDB.

---

## 2. Tech Stack

Use the following stack:

```txt
Framework: Next.js App Router
Language: JSX / JavaScript only
Styling: Tailwind CSS
UI Library: Shadcn UI
Icons: lucide-react
Storage: Local JSON files
Widget: Plain JavaScript file in public/widget.js
```

Do not use TypeScript.

Use `.jsx` and `.js` files only.

---

## 3. Main Product Flow

```txt
User visits EzyFeedback
→ Enters phone number
→ Enters OTP 123456
→ If new user, asks for name
→ Redirect to dashboard
→ Clicks "Start New Feedback Integration"
→ Selects feedback popup template
→ Customizes popup style
→ Configures optional metadata fields
→ Submits setup
→ System generates Integration ID and Auth ID
→ User copies script code
→ User adds script to their website
→ User calls InitiateFeedback()
→ Feedback popup opens on client website
→ Visitor submits rating and message
→ Feedback appears in EzyFeedback dashboard
```

---

## 4. Required Folder Structure

Create this structure:

```txt
ezyfeedback/
├─ app/
│  ├─ layout.jsx
│  ├─ page.jsx
│  ├─ login/
│  │  └─ page.jsx
│  ├─ complete-profile/
│  │  └─ page.jsx
│  ├─ dashboard/
│  │  └─ page.jsx
│  ├─ setup/
│  │  └─ page.jsx
│  ├─ integrations/
│  │  └─ [integrationId]/
│  │     └─ page.jsx
│  ├─ feedbacks/
│  │  └─ page.jsx
│  └─ api/
│     ├─ auth/
│     │  └─ verify-otp/
│     │     └─ route.js
│     ├─ profile/
│     │  └─ complete/
│     │     └─ route.js
│     ├─ integrations/
│     │  ├─ create/
│     │  │  └─ route.js
│     │  ├─ list/
│     │  │  └─ route.js
│     │  └─ detail/
│     │     └─ route.js
│     └─ feedback/
│        ├─ submit/
│        │  └─ route.js
│        ├─ list/
│        │  └─ route.js
│        └─ stats/
│           └─ route.js
├─ components/
│  ├─ app-sidebar.jsx
│  ├─ dashboard-header.jsx
│  ├─ feedback-preview.jsx
│  ├─ integration-card.jsx
│  ├─ copy-script-card.jsx
│  ├─ feedback-table.jsx
│  ├─ stats-card.jsx
│  └─ theme-provider.jsx
├─ components/ui/
│  └─ Shadcn UI components
├─ data/
│  ├─ users.json
│  ├─ integrations.json
│  └─ feedbacks.json
├─ lib/
│  ├─ jsonDb.js
│  ├─ ids.js
│  ├─ auth.js
│  └─ utils.js
├─ public/
│  └─ widget.js
├─ package.json
├─ tailwind.config.js
└─ README.md
```

---

## 5. Shadcn UI Components to Use

Use Shadcn UI for a consistent UI.

Install these components:

```bash
npx shadcn@latest init
npx shadcn@latest add button
npx shadcn@latest add input
npx shadcn@latest add label
npx shadcn@latest add card
npx shadcn@latest add badge
npx shadcn@latest add table
npx shadcn@latest add tabs
npx shadcn@latest add dialog
npx shadcn@latest add drawer
npx shadcn@latest add sheet
npx shadcn@latest add select
npx shadcn@latest add textarea
npx shadcn@latest add switch
npx shadcn@latest add separator
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tooltip
npx shadcn@latest add alert
npx shadcn@latest add sonner
npx shadcn@latest add skeleton
npx shadcn@latest add avatar
npx shadcn@latest add scroll-area
npx shadcn@latest add radio-group
```

Use these components properly:

| Feature | Shadcn Components |
|---|---|
| Login form | Card, Input, Label, Button |
| OTP form | Card, Input, Button |
| Profile form | Card, Input, Button |
| Dashboard stats | Card, Badge |
| Integration list | Card, Badge, Button |
| Setup wizard | Tabs, Card, Input, Select, Textarea, RadioGroup, Switch |
| Popup preview | Card, Badge, Button |
| Copy script | Card, Textarea, Button, Tooltip |
| Feedback list | Table, Badge, Select |
| Modal preview | Dialog |
| Mobile drawer preview | Drawer |
| Sidebar | Sheet or custom sidebar |
| Toast messages | Sonner |
| Loading states | Skeleton |

---

## 6. Color Theme

Use a clean SaaS theme.

Primary color:

```txt
Primary: Indigo / Blue
Primary Hex: #4f46e5
Accent: Emerald
Accent Hex: #10b981
Background: #f8fafc
Card Background: #ffffff
Text: #0f172a
Muted Text: #64748b
Border: #e2e8f0
Danger: #ef4444
Warning: #f59e0b
Success: #10b981
```

Design style:

```txt
Minimal
Rounded cards
Soft shadows
Good spacing
Mobile responsive
Clear CTA buttons
Dashboard SaaS look
```

Tailwind theme should feel close to:

```txt
bg-slate-50
text-slate-900
text-slate-500
border-slate-200
bg-indigo-600
hover:bg-indigo-700
bg-emerald-500
```

---

## 7. JSON Data Storage

Create a `data` folder.

### `data/users.json`

```json
[]
```

User object format:

```json
{
  "id": "usr_abc123",
  "name": "Rahul Sharma",
  "phone": "9876543210",
  "createdAt": "2026-05-11T10:30:00.000Z",
  "updatedAt": "2026-05-11T10:30:00.000Z"
}
```

### `data/integrations.json`

```json
[]
```

Integration object format:

```json
{
  "id": "int_abc123",
  "userId": "usr_abc123",
  "integrationId": "fb_live_abc123",
  "authId": "auth_xyz789",
  "projectName": "My Website Feedback",
  "websiteUrl": "https://example.com",
  "templateType": "star_rating",
  "position": "bottom-right",
  "primaryColor": "#4f46e5",
  "buttonText": "Give Feedback",
  "popupTitle": "How was your experience?",
  "popupDescription": "Share your feedback with us.",
  "allowName": true,
  "allowUserId": true,
  "allowExtraParam1": true,
  "allowExtraParam2": true,
  "status": "active",
  "createdAt": "2026-05-11T10:30:00.000Z",
  "updatedAt": "2026-05-11T10:30:00.000Z"
}
```

### `data/feedbacks.json`

```json
[]
```

Feedback object format:

```json
{
  "id": "fdb_abc123",
  "integrationId": "fb_live_abc123",
  "authId": "auth_xyz789",
  "rating": 5,
  "message": "Very good service.",
  "name": "Amit",
  "userId": "USER_101",
  "extraParam1": "Premium Plan",
  "extraParam2": "Delhi Branch",
  "pageUrl": "https://example.com/pricing",
  "deviceType": "mobile",
  "browser": "Chrome",
  "createdAt": "2026-05-11T10:30:00.000Z"
}
```

---

## 8. JSON Helper

Create `lib/jsonDb.js`.

It should provide:

```js
readJson(fileName)
writeJson(fileName, data)
appendJson(fileName, item)
updateJson(fileName, callback)
```

Important:

- Use Node `fs/promises`.
- Always check if the file exists.
- If file does not exist, create it with `[]`.
- Keep the functions reusable.
- Later, this file can be replaced with MongoDB.

---

## 9. ID Helper

Create `lib/ids.js`.

Required functions:

```js
generateUserId()
generateIntegrationId()
generateAuthId()
generateFeedbackId()
```

Expected output:

```txt
usr_xxxxxx
int_xxxxxx
fb_live_xxxxxx
auth_xxxxxx
fdb_xxxxxx
```

Use a simple random string generator for now.

---

## 10. Authentication Logic

For MVP, use simple localStorage/sessionStorage based login.

OTP is static:

```txt
123456
```

### Login Page

Route:

```txt
/login
```

UI:

- Centered card.
- Brand name: EzyFeedback.
- Phone number input.
- OTP input appears after phone input submit.
- Verify OTP button.

Behavior:

1. User enters phone number.
2. User enters OTP.
3. Call `/api/auth/verify-otp`.
4. If user exists, save user in localStorage.
5. If user does not exist, redirect to `/complete-profile?phone=...`.

### Complete Profile Page

Route:

```txt
/complete-profile
```

Fields:

- Name
- Phone number readonly
- Submit button

On submit:

- Call `/api/profile/complete`.
- Save user in localStorage.
- Redirect to `/dashboard`.

---

## 11. API Routes

### `POST /api/auth/verify-otp`

Request:

```json
{
  "phone": "9876543210",
  "otp": "123456"
}
```

Response if existing user:

```json
{
  "success": true,
  "isNewUser": false,
  "user": {
    "id": "usr_abc123",
    "name": "Rahul Sharma",
    "phone": "9876543210"
  }
}
```

Response if new user:

```json
{
  "success": true,
  "isNewUser": true,
  "phone": "9876543210"
}
```

Invalid OTP:

```json
{
  "success": false,
  "message": "Invalid OTP"
}
```

---

### `POST /api/profile/complete`

Request:

```json
{
  "name": "Rahul Sharma",
  "phone": "9876543210"
}
```

Response:

```json
{
  "success": true,
  "user": {
    "id": "usr_abc123",
    "name": "Rahul Sharma",
    "phone": "9876543210"
  }
}
```

---

### `POST /api/integrations/create`

Request:

```json
{
  "userId": "usr_abc123",
  "projectName": "My Website Feedback",
  "websiteUrl": "https://example.com",
  "templateType": "star_rating",
  "position": "bottom-right",
  "primaryColor": "#4f46e5",
  "buttonText": "Give Feedback",
  "popupTitle": "How was your experience?",
  "popupDescription": "Share your feedback with us.",
  "allowName": true,
  "allowUserId": true,
  "allowExtraParam1": true,
  "allowExtraParam2": true
}
```

Response:

```json
{
  "success": true,
  "integration": {
    "integrationId": "fb_live_abc123",
    "authId": "auth_xyz789"
  }
}
```

---

### `GET /api/integrations/list?userId=usr_abc123`

Response:

```json
{
  "success": true,
  "data": []
}
```

---

### `GET /api/integrations/detail?integrationId=fb_live_abc123`

Response:

```json
{
  "success": true,
  "data": {}
}
```

---

### `POST /api/feedback/submit`

Request:

```json
{
  "integrationId": "fb_live_abc123",
  "authId": "auth_xyz789",
  "rating": 5,
  "message": "Very good service.",
  "name": "Amit",
  "userId": "USER_101",
  "extraParam1": "Premium Plan",
  "extraParam2": "Delhi Branch",
  "pageUrl": "https://example.com/pricing",
  "deviceType": "mobile",
  "browser": "Chrome"
}
```

Validation:

- `integrationId` required.
- `authId` required.
- Verify integration exists.
- Verify `authId` matches integration.
- `rating` required.
- `message` optional.

Response:

```json
{
  "success": true,
  "message": "Feedback submitted successfully"
}
```

---

### `GET /api/feedback/list?integrationId=fb_live_abc123`

Response:

```json
{
  "success": true,
  "data": []
}
```

---

### `GET /api/feedback/stats?userId=usr_abc123`

Response:

```json
{
  "success": true,
  "stats": {
    "totalFeedback": 120,
    "averageRating": 4.6,
    "todayFeedback": 8,
    "totalIntegrations": 3
  }
}
```

---

## 12. Pages

## 12.1 Landing Page

Route:

```txt
/
```

Purpose:

Promote EzyFeedback.

Sections:

1. Navbar
2. Hero section
3. Feature cards
4. How it works
5. CTA section

Hero copy:

```txt
Collect website feedback in minutes.
Add a beautiful feedback popup to any website with one simple script.
```

CTA:

```txt
Start Free
```

Use:

- Button
- Card
- Badge
- Separator

---

## 12.2 Login Page

Route:

```txt
/login
```

UI:

- Centered login card
- Phone number input
- OTP input
- Static OTP hint for MVP: `Use OTP: 123456`

Use:

- Card
- Input
- Label
- Button
- Alert
- Sonner toast

---

## 12.3 Complete Profile Page

Route:

```txt
/complete-profile
```

UI:

- Name input
- Phone readonly
- Submit button

Use:

- Card
- Input
- Label
- Button

---

## 12.4 Dashboard Page

Route:

```txt
/dashboard
```

Dashboard should show:

1. Welcome header
2. Stats cards
3. Start New Feedback Integration button
4. Recent integrations
5. Recent feedbacks

Stats cards:

```txt
Total Integrations
Total Feedback
Average Rating
Today Feedback
```

Use:

- Card
- Badge
- Button
- Table
- Skeleton
- DropdownMenu

---

## 12.5 Setup Page

Route:

```txt
/setup
```

This is the main setup wizard.

Use Tabs:

```txt
Tab 1: Project
Tab 2: Template
Tab 3: Design
Tab 4: Metadata
Tab 5: Preview
```

### Tab 1: Project

Fields:

```txt
Project Name
Website URL
```

### Tab 2: Template

Template options:

```txt
Star Rating
Emoji Feedback
NPS Score
Simple Text Feedback
```

For MVP, implement Star Rating fully.

Other templates can be visible but marked as coming soon.

### Tab 3: Design

Fields:

```txt
Primary Color
Popup Position
Button Text
Popup Title
Popup Description
```

Popup positions:

```txt
bottom-right
bottom-left
top-right
top-left
center
```

### Tab 4: Metadata

Switches:

```txt
Allow Name
Allow User ID
Allow Extra Param 1
Allow Extra Param 2
```

Explain:

```txt
These fields are optional. Your client website can pass them when calling InitiateFeedback().
```

### Tab 5: Preview

Show live preview:

```txt
Floating button preview
Popup preview
Mobile preview
Laptop preview
```

Use:

- Tabs
- Card
- Input
- Select
- Textarea
- RadioGroup
- Switch
- Dialog
- Drawer
- Button
- Badge

On final submit:

- Call `/api/integrations/create`
- Redirect to `/integrations/[integrationId]`

---

## 12.6 Integration Detail Page

Route:

```txt
/integrations/[integrationId]
```

Show:

1. Project name
2. Integration ID
3. Auth ID
4. Script code
5. Example usage
6. Optional metadata usage
7. Copy buttons
8. Feedback list for this integration

Script example:

```html
<script
  src="https://yourdomain.com/widget.js"
  data-integration-id="fb_live_xxxxxx"
  data-auth-id="auth_xxxxxx">
</script>
```

Basic usage:

```html
<button onclick="InitiateFeedback()">Give Feedback</button>
```

Advanced usage:

```js
InitiateFeedback({
  name: "Rahul Sharma",
  userId: "USER_101",
  extraParam1: "Premium Plan",
  extraParam2: "Delhi Branch"
})
```

Use:

- Card
- Button
- Badge
- Tooltip
- Textarea
- Table
- Tabs

---

## 12.7 Feedbacks Page

Route:

```txt
/feedbacks
```

Show all feedback from all user integrations.

Table columns:

```txt
Date & Time
Project
Rating
Message
Name
User ID
Extra Param 1
Extra Param 2
Page URL
Device
```

Filters:

```txt
Integration
Rating
Date
Device
```

Use:

- Table
- Select
- Badge
- Card
- Input

---

## 13. Widget Script

Create:

```txt
public/widget.js
```

This script should:

1. Read `data-integration-id` and `data-auth-id` from script tag.
2. Create global function `window.InitiateFeedback`.
3. Accept optional params.
4. Create popup UI dynamically.
5. Allow star rating selection.
6. Allow comment text.
7. Submit data to `/api/feedback/submit`.
8. Close popup after success.
9. Show success message.

Client usage:

```html
<script
  src="http://localhost:3000/widget.js"
  data-integration-id="fb_live_xxxxxx"
  data-auth-id="auth_xxxxxx">
</script>

<button onclick="InitiateFeedback()">Give Feedback</button>
```

Optional usage:

```html
<script>
  function openFeedback() {
    InitiateFeedback({
      name: "Rahul Sharma",
      userId: "USER_101",
      extraParam1: "Premium",
      extraParam2: "Delhi"
    })
  }
</script>

<button onclick="openFeedback()">Give Feedback</button>
```

Important widget behavior:

- Should not depend on React.
- Should work on any HTML website.
- Should work on mobile and laptop.
- Should create all CSS using JavaScript.
- Should avoid affecting client website CSS.
- Use unique class names like `ezyfb-*`.
- Use fixed positioning.
- Use high z-index.
- Should be responsive.

Popup UI:

```txt
Title
Description
5 star rating
Textarea
Submit button
Close button
```

Success UI:

```txt
Thank you for your feedback!
```

---

## 14. Widget API URL Handling

For local development:

```js
const API_BASE = "http://localhost:3000"
```

Later for production:

```js
const API_BASE = "https://ezyfeedback.com"
```

In widget, derive base from script src if possible:

```js
const scriptSrc = currentScript.src
const API_BASE = new URL(scriptSrc).origin
```

This makes it work automatically when hosted.

---

## 15. UI/UX Rules

Follow these UI rules:

1. Use consistent spacing.
2. Use `max-w-7xl mx-auto` for dashboard pages.
3. Use responsive grid.
4. Use mobile-first design.
5. Use loading skeletons.
6. Use toast after success/error.
7. Use empty states when no data exists.
8. Use clean cards instead of plain divs.
9. Use badges for status.
10. Keep forms simple and readable.
11. Show helpful descriptions under important fields.
12. Keep buttons clear and action-based.
13. Use preview before final submit.

---

## 16. Empty States

When no integrations:

```txt
No feedback integrations yet.
Create your first feedback widget and start collecting feedback from your website.
[Start New Integration]
```

When no feedback:

```txt
No feedback received yet.
Once users submit feedback from your website, it will appear here.
```

---

## 17. Validation Rules

Login:

```txt
Phone is required
Phone must be 10 digits
OTP is required
OTP must be 123456
```

Profile:

```txt
Name is required
Phone is required
```

Integration:

```txt
Project name is required
Website URL is required
Template is required
Popup title is required
Button text is required
```

Feedback submit:

```txt
Integration ID is required
Auth ID is required
Rating is required
Rating must be 1 to 5
Message max length: 500
```

---

## 18. Responsive Requirements

The app must work properly on:

```txt
Mobile
Tablet
Laptop
Desktop
```

Dashboard behavior:

- Sidebar should become Sheet/Drawer on mobile.
- Cards should stack on mobile.
- Tables should be horizontally scrollable.
- Setup wizard should be usable on mobile.

Widget behavior:

- On mobile, popup should appear as bottom sheet style.
- On desktop, popup should appear as floating modal/card.
- Stars should be large enough to tap.

---

## 19. Security Notes for MVP

For now this is an MVP, but still follow basic safety:

1. Do not expose internal file paths.
2. Validate all inputs.
3. Escape user-generated text in widget.
4. Do not use `dangerouslySetInnerHTML`.
5. Verify `authId` before accepting feedback.
6. Do not allow feedback submit without valid integration.

Later production improvements:

```txt
Real OTP provider
JWT auth
MongoDB
Rate limiting
Domain verification
CORS restrictions
API key rotation
Spam protection
reCAPTCHA / Turnstile
```

---

## 20. MongoDB Migration Plan

Keep storage logic inside:

```txt
lib/jsonDb.js
```

All API routes should call helper functions instead of directly using `fs`.

Later replace:

```txt
readJson()
writeJson()
appendJson()
```

With MongoDB functions:

```txt
User.find()
Integration.find()
Feedback.create()
```

Do not write JSON file logic directly inside API routes.

---

## 21. Expected Final Output

The final project should allow this complete test:

### Test 1: New user login

```txt
Open /login
Enter phone number
Enter OTP 123456
Redirect to complete profile
Enter name
Redirect to dashboard
```

### Test 2: Create integration

```txt
Open /setup
Enter project details
Select Star Rating template
Customize design
Enable optional metadata
Submit
Get integrationId and authId
```

### Test 3: Add script to external HTML page

```html
<script
  src="http://localhost:3000/widget.js"
  data-integration-id="fb_live_xxxxxx"
  data-auth-id="auth_xxxxxx">
</script>

<button onclick="InitiateFeedback()">Feedback</button>
```

### Test 4: Submit feedback

```txt
Click Feedback button
Popup opens
Select 5 stars
Type message
Submit
Success message appears
```

### Test 5: View feedback

```txt
Open EzyFeedback dashboard
Feedback appears with date, rating, message, page URL, device and optional metadata
```

---

## 22. Important Developer Instructions

Use these rules while building:

1. Use Next.js App Router.
2. Use JavaScript/JSX only.
3. Use Shadcn components.
4. Use local JSON storage only.
5. Do not use MongoDB yet.
6. Keep storage replaceable.
7. Use clean reusable components.
8. Keep UI polished and SaaS-like.
9. Add comments where logic is important.
10. Make the widget independent from React.
11. Use `window.InitiateFeedback`.
12. Optional metadata should not be required.
13. Feedback must work even when no optional user data is passed.
14. The whole app should run with `npm run dev`.

---

## 23. Suggested Package Installation

```bash
npx create-next-app@latest ezyfeedback
cd ezyfeedback

npm install lucide-react
npm install sonner
npm install clsx tailwind-merge

npx shadcn@latest init

npx shadcn@latest add button input label card badge table tabs dialog drawer sheet select textarea switch separator dropdown-menu tooltip alert sonner skeleton avatar scroll-area radio-group
```

---

## 24. Suggested Sidebar Menu

Dashboard sidebar:

```txt
Dashboard
Integrations
Create Integration
Feedbacks
Settings
```

Use lucide icons:

```txt
LayoutDashboard
Plug
PlusCircle
MessageSquareText
Settings
LogOut
```

---

## 25. Final Quality Checklist

Before finishing, verify:

```txt
[ ] Login works with OTP 123456
[ ] New user profile creation works
[ ] Data saves in users.json
[ ] Integration creates successfully
[ ] Data saves in integrations.json
[ ] Integration ID and Auth ID are generated
[ ] Script code is shown
[ ] widget.js loads on external page
[ ] InitiateFeedback() opens popup
[ ] Optional metadata works
[ ] Feedback submits successfully
[ ] Data saves in feedbacks.json
[ ] Dashboard stats update
[ ] Feedback list shows date and time
[ ] UI is responsive
[ ] Shadcn components are used consistently
[ ] Empty states are handled
[ ] Loading states are handled
[ ] Error toasts are shown
```

---

# End Goal

Create a polished MVP of **EzyFeedback** that looks like a real SaaS product and can later be upgraded from local JSON storage to MongoDB without changing the full app architecture.
