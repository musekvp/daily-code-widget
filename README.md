# Daily Code Widget

An iPhone widget that shows today's instrument code.

The widget runs in the free [Scriptable](https://scriptable.app) app, so you don't need a Mac.

## Installation

### 1. Install Scriptable
Download **Scriptable** from the App Store. It's free.

### 2. Add the script
1. Open [`daily-code.js`](daily-code.js) in this repository.
2. Copy all of the code. In the GitHub app or website, the **Raw** view makes it easy to select everything.
3. Open Scriptable and tap **+** in the top-right corner.
4. Paste the code.
5. Tap the script's title at the top and rename it, for example to **Daily Code**.
6. Tap **Done**.
7. Tap the script once to run it. You should see a preview showing today's code.

### 3. Add the widget to your home screen
1. Long-press an empty spot on your home screen until the apps jiggle.
2. Tap **Edit** (top-left), then **Add Widget**.
3. Search for **Scriptable** and choose a size. Small works well.
4. Tap **Add Widget**, then **Done**.
5. Long-press the new widget and tap **Edit Widget**.
6. Under **Script**, choose **Daily Code**.
7. Tap outside the box to close it.

### 4. Add it to your lock screen (optional)
1. Long-press the lock screen and tap **Customize**, then **Lock Screen**.
2. Tap the widget area and add a **Scriptable** widget.
3. Tap the widget you added and choose **Daily Code** as the script.

## Good to know

- **Updates around midnight:** the widget asks iOS to refresh just after midnight, but iOS decides exactly when that happens. For a short while after midnight it may still show yesterday's code. The date under the code tells you which day the code is for.
- **To get the code right away:** tap the widget to open Scriptable and run the script. That always shows the correct code.
- **Uses your phone's date:** the code is calculated from the date and time zone set on your iPhone.

## Updating the script

If the script changes, open it in Scriptable, delete the old code, and paste in the new version from [`daily-code.js`](daily-code.js). Widgets that already use it update automatically.
