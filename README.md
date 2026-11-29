# rn-driver-shuttle

Driver app for shuttle assignments. The driver signs in, opens today's trips, runs a trip stop by stop, and reads messages from dispatch. Data lives in local JSON files. There is no server.

## How to run

Requires Node.js and the Expo CLI (SDK 58).

```bash
npm install
npx expo start
```

Open the project in Expo Go (scan the QR code), or press `i` for the iOS simulator and `a` for Android.

The login form is prefilled with the email and password of the first account in `src/data/login.json` (`driver@example.com` / `Password1!`), so you can sign in without typing. You can change those fields to any other account in that file.

| Account | Identifier | Password |
| --- | --- | --- |
| Test Driver | `driver@example.com` | `Password1!` |
| Luis Ortega | `+34600111222` | `Password1!` |

On first launch the app shows onboarding. After that it opens the login screen. Assignments, the trip, and the inbox are saved on the device, so a reload keeps the trip you already started.

Checks:

```bash
npx tsc --noEmit
npx expo lint
```

## Key decisions and trade-offs

**Local JSON instead of an API.** Assignments, login users, and messages are files under `src/data`. The download services page that data (10 items at a time) the same way a network call would. The app runs with no backend and the trip flow is easy to demo. Nothing is shared between phones, and the lists only change when the driver acts on this device.

**Saved assignments, trip, and messages.** Assignments, the active trip, and inbox messages are persisted with AsyncStorage. The login session is stored separately. A started trip is still there after the app restarts. Each load checks the JSON for assignments or messages that are not already saved and adds those. Local trip progress and messages already marked read stay as they are. The same check will use the server once the JSON is replaced.

**The assignment is the record of the trip.** Pressing Start, Arrived, and Departed updates both the trip screen and the assignment `statusHistory`, including `arrivedAt` and `departedAt`. Opening the trip again rebuilds the stops from that history. The trip slice is the screen you are driving; the assignment is what survives. Ending the trip marks it completed and opens the read-only completed screen.

**Stop buttons follow the drive, not a free toggle.** Each stop starts as Arrived. The first and middle stops then show Departed. The last stop has Arrived only. The first Arrived sets the assignment to Arrived at pickup. The first Departed sets In progress. Cancel stays available until a stop has been departed.

**Inbox is a group chat, view only for now.** Messages come from `src/data/messages.json` and are grouped by date, newest first. Your messages and the driver's messages sit on the right. Other people sit on the left. Your own messages are labeled Me. An urgent unread message turns the tab badge red; any other unread message turns it blue. Opening Inbox marks the loaded page as read. The new-message button is on screen and disabled, so the chat can be read and not written yet.

**Login matches a local user, and the session id is that user's id.** Email and phone are told apart with `isEmail`. The phone account and the email account can point at the same driver record and still stay different people. Sign up is a placeholder.

**Passengers are a count.** The assignment card can show how many people are on the trip. Individual passengers are not tracked getting on or off, and stop rows do not list them.

## What to do next

1. **Passengers who board and leave.** Model who gets on and off at each stop. The shape of that depends on how the business works: named passengers, a headcount, or both.
2. **Send messages in the Inbox group chat.** Let the driver write a message or record one, with a checkbox to mark it urgent. Today the chat only shows `src/data/messages.json`.
3. **Driver profile.** A screen for the signed-in driver: name, photo, and contact details, separate from the More menu.
4. **Map on the Trip screen.** Show the stops for the current trip on a map. Building that map needs a location for each stop.
5. **Bus location.** Poll the bus's current location, for example every minute.
6. **Load data from the server.** In the real app, assignments, messages, and the signed-in user come from the server. Login returns the user the app needs. That user does not have to be part of the assignments response. Today the driver is stored inside `src/data/driverAssignments.json`. The check for new assignments and messages stays the same: saved data is kept, and anything new from the server is added. Each location poll can also return new data, such as new messages or new passengers.
