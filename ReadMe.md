# 🚀 Competetive Programming Contest Auto Calendar Sync

An automated Google Calendar integration that fetches selected competitive programming contests and syncs them into a dedicated calendar.

## What This Project Does

This script automatically:

- Fetches upcoming contests from Codeforces
- Fetches upcoming contests from LeetCode
- Filters only:
  - LeetCode Weekly Contest
  - LeetCode Biweekly Contest
  - Codeforces Div. 2
  - Codeforces Div. 3
  - Codeforces Div. 4
- Adds them to a dedicated Google Calendar
- Prevents duplicate entries
- Adds a 1-hour reminder automatically
- Updates daily via trigger

No manual tracking. No spam. Fully automated.


---

# Tech Stack

- Google Apps Script
- Google Calendar API
- Codeforces Public API
- LeetCode GraphQL API



---

# Step-by-Step Setup Guide

Follow carefully. Setup takes ~10 minutes.


## Step 1 — Create a Dedicated Calendar

1. Open Google Calendar.
2. On the left panel, click `+` beside **Other calendars**.
3. Click **Create new calendar**.
4. Name it exactly: Competitive Programming
5. Click **Create calendar**.

⚠️ It must appear under **My calendars**, not "Other calendars".



## Step 2 — Open Google Apps Script

1. Go to: https://script.google.com
2. Click **New Project**.
3. Rename project to: CP Contest Sync


## Step 3 — Replace Default Code

Delete everything inside `Code.gs` and paste the code.gs github file content.


## Step 4 — Run the Script (First-Time Authorization)

Before automation works, you must manually run the script once.

1. In Google Apps Script, make sure the function selected at the top is: syncContests
2. Click the ▶ **Run** button.

3. You will see a popup: Authorization required

4. Click:
   - **Review permissions**
   - Select your Google account
   - Click **Advanced**
   - Click **Go to project (unsafe)**
   - Click **Allow**
  
This is required because the script needs permission to:
  - Access your Google Calendar
  - Fetch data from external APIs (Codeforces & LeetCode)

After authorization, the script will execute once and may already add upcoming contests.


## Step 5 — Automate the Script (Daily Sync)

Now we’ll make it run automatically every day.

1. In the left sidebar of Google Apps Script, click the ⏰ **Triggers** icon.
2. Click **Add Trigger** (bottom-right corner).

Configure it as follows:
  - Choose function to run: `syncContests`
  - Choose deployment: Head
  - Select event source: `Time-driven`
  - Select type of time based trigger: `Day timer`
  - Select time of day: Choose any convenient time (e.g., 6 AM – 7 AM)

3. Click **Save**

That’s it.
The script will now automatically check for new contests every day and update your calendar.

---
## How the Automation Works

Every day the script:

1. Fetches upcoming contests from:
   - Codeforces API
   - LeetCode GraphQL API

2. Filters only:
   - Codeforces Div. 2
   - Codeforces Div. 3
   - Codeforces Div. 4
   - LeetCode Weekly Contest
   - LeetCode Biweekly Contest
   - Note: It is very easy to manipulate these and switch these as per you liking, it is kept so by design and hence can be implemented by chnage of 1 or 2 lines.

3. Checks for duplicates
4. Adds new contests to your **Competitive Programming** calendar
5. Sets a 1-hour reminder automatically
   - Note: You can add more notifications from the calender tab in google calender. 

No manual work needed after setup.

---

## Optional: Test Anytime

You can manually re-run the script anytime:

- Open Apps Script
- Select `syncContests`
- Click ▶ Run

Useful if a new contest was announced recently.

---

## 🎉 You’re Done

Your automated Competitive Programming calendar is now live.

It will:

- Stay updated daily
- Only include selected contests
- Avoid spam
- Keep your contest discipline consistent

---

Consistency built through systems > relying on memory.



