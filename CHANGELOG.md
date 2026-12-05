# Changelog

## 2026-12-05

### Fixed
- **What's new is easier to read** — each item's title is now bold, sub-points sit indented under their item, and code-style words show in a small typewriter font. Before, the text showed raw asterisks, backticks and dashes.

### Changed
- **New example text** — the grey examples in the Dep and Arr boxes now read KBOS and KDEN, and the Invoice note box's example is XYZ. Only the examples changed; what you've logged is untouched.

## 2026-12-03

### Added
- **Invoice note** — under the legs in Add Duty Entry and Edit Duty Entry, tick **Invoice note** to add a billing code (e.g. XYZ) or a short note for your invoice tool. Separate several with commas. While it's ticked, the note is required. Untick it and save to remove the note. The note goes on every leg of the duty and is included in backups, which is where the invoice tool reads it. It isn't compliance data, so it doesn't appear in the Flight Log, the PDF reports or the CSV export. To see a duty's note, open the duty with its pencil.

## 2026-11-17

### Added
- **Check on duty entries over 14 hours** — if Show to Release is longer than 14 hours, Part 91 or Part 135, saving stops and a yellow box under the times shows how long the duty is, with its Show and Release spelled out, so a wrong date (say Show 10 Nov, Release 17 Nov) is caught before it lands in your log. Tap **Times are correct — Save** if it's right, or **Fix times** to change them. Change any Show or Release date, time or zone and it asks again. Editing a long duty that's already logged only asks if you change its Show or Release.

## 2026-11-02

### Added
- **Edit a whole duty entry, legs and all** — the pencil on any duty or leg in the Flight Log opens "Edit Duty Entry", laid out like the Add Duty Entry form. You can change everything, add legs, delete legs, and move legs up or down with the ▲ ▼ buttons under each leg number. It replaces the separate Edit Flight Entry and Edit Duty Period dialogs. If a duty's legs have different tail numbers or entities, those boxes say "Varies by leg": leave them blank to keep each leg's own, or fill them in to set every leg.
- **Reorder legs while adding** — the same ▲ ▼ buttons work in the Add Duty Entry form.
- **Autocomplete from your log** — Tail Number, Entity and the airport boxes suggest values you've logged before, most recent first.
- **Errors point at the field** — when something can't be saved, the field at fault is outlined in red, the page scrolls to it, and the message appears right beside it (for a leg, under that leg).
- **"New Duty Entry" button** near the top of the page jumps to the Add Duty Entry form and puts the cursor in Tail Number.
- **Flight Log shows when there's more to the side** — on narrow screens, a fade appears at whichever edge has more columns, with a ‹ or › arrow on it. Tap › to move a full screen: the column cut off at the right edge becomes the first one, and the last tap stops with the last column at the edge. ‹ goes back the same way. Dragging the table still works too. The arrows stay clear of the column headers and hold steady at the middle of the screen as you scroll down a long log.
- **Example text in empty date and time boxes** — e.g. "e.g. 07:15", since iPhone and iPad show nothing in an empty date or time box.
- **Backup reminder you can set** — under the ☰ menu, choose to be reminded every 1, 3, 7, 10 or 14 days or every 5, 10, 15 or 20 new duty entries, whichever comes first (default 14 days / 20 entries). The reminder banner says which one triggered it.
- **Airport code check** — after you leave a Departure or Arrival field holding a 3-character code that matches a known airport, a "Confirm KBOS" button appears under it (for "BOS"); tap it to use the ICAO code, or "Keep BOS" to leave it. A code that matches two airports offers both (e.g. KCHU or PACH). Codes with no ICAO match, like L52 or 0Q3, are accepted as typed with no prompt. It never blocks saving. Works in the Add Duty Entry form and the Edit Duty Entry dialog, and offline. The airport list (from OurAirports, about 42 KB to download) loads in the background after the app opens.

### Fixed
- **Mixed Part 135 / Part 91 days no longer read Rest DEFICIENT.** For example: an operator's Part 135 flight in the morning, a Part 91 flight for another entity after it, then the operator again in the afternoon. Duties less than 10 hours apart now count as one duty period, from the first Show to the last Release, because a break under 10 hours isn't rest. In the Flight Log, each entry still has its own row under its own entity.
  - Under the duty time, a line gives the start of the whole duty and its total break time, for example "from 07:00 · 1h 15m break".
  - Every row except the last one shows **Same duty** and the break that followed it. The last row shows the real rest after the duty.
  - Part 91 flight time is still left out of the flight-time limits, but Part 91 duty counts toward the 14-hour duty day.
  - A run of short breaks is still caught: the duty period keeps growing until it passes 14 hours and reads **Duty EXCEEDED**, and the 10-hour look-back flags it as well.
  - "Next Legal Duty" counts your required rest from the end of the whole duty period.
  - The PDF report and the CSV export show the same wording. A long chain of duties gets one "Duty Period Exceeded" line, not one per entry.
- **No gap above the Part 91 box on narrow iPhones** — when it wraps to its own line under Off/On Blocks, it now sits right below them.
- **Airport codes no longer cut off** in the leg boxes on a phone — wide letters (Q, M, W) cut 4-letter codes short, showing only the first three.
- **Crew Configuration is two radio buttons, Single and Dual** — the dropdown was cut off in the edit dialog and the Add Duty Entry form on smaller screens, and couldn't be used with Apple Pencil. A filled dot marks the choice, so it's clear in light and dark mode. The "8 hr / 10 hr limit" text is gone; on a phone they sit on their own row under Tail Number and Entity.

### Changed
- **Leg reorder buttons moved to the right end of each leg**, away from the trash can under the leg number, so a mis-tap can't delete a leg. They are now ↑ ↓ arrows instead of chevrons, so it's clearer they move the leg.
- **The top header bar stays on screen** as you scroll, so the ☰ menu is always one tap away. Jumping to the Add Duty Entry form or to a field with an error stops just below it.
- **Exceedance Reason only appears when there's an exceedance, and is then required** — it's one box for the whole duty, under the legs, instead of a box on every leg. It appears as soon as the times and Hobbs readings put the duty over the flight time limit, says by how much, and must be filled in to save. Each leg now fits on one line on an iPad mini in portrait. A reason already saved on a duty still shows when editing, so it can be changed or cleared.
- **Off Blocks and On Blocks no longer say "(Hobbs)"**, and the example Hobbs reading is 1234.5 everywhere (boxes, error messages, How to use).
- **How to use reads more easily** — short paragraphs, with the flight time formula set out on its own line: Flight time = On Blocks − Off Blocks. It also says plainly to enter each time in the timezone you were in.
- **One menu for everything in the header** — the home timezone, light/dark mode, How to use, What's new, Check for update and Buy me a coffee are all in a ☰ menu at the far right of the header, on every screen size and orientation (an iPad in landscape no longer spreads them across the header).
- **"How to use" is in the menu** — it's always there. On first launch it also shows, open, on the main page, with a "Got it" button; after that it no longer appears on the main page.
- **Clearer sections** — the Dashboard, Add Duty Entry and Flight Log each sit in their own outlined box with a titled header bar.
- **"Add Flight Leg" is now "Add Duty Entry"** for the section, and its button reads **"Add to Flight Log"**, whatever the number of legs.
- **Show Time and Release Time hints sit beside their labels** instead of under the pickers.
- **Leg number stays on one line** ("Leg 1"), and deleting a leg is a trash-can button under its number. Leg 1 has no delete button.
- **The Regulatory Reference note no longer explains timezone entry**; How to use covers it.

## 2026-11-01

### Added
- **Reports show Part 91 hours** — the monthly report's scorecard has a "Part 91 Flight Hours (Month)" line right below "Part 135 Flight Hours (Month)", and the quarterly report has a "Part 91 Flight Hours (Quarter)" line below the flight-hour limit lines. Each totals the Part 91 flight time in the report's period (for the selected entity, if one is chosen). They're for reference only: Part 91 time still doesn't count toward any Sec. 135.267 limit.

## 2026-10-26

### Fixed
- **Hobbs readings must run forward in the same aircraft** — a later leg could be saved with Hobbs readings below an earlier leg's. Now, in the Add Flight Leg form, each leg's Off Blocks can't be below the previous leg's On Blocks. When you add or edit a leg (or edit a whole duty period), it's also checked against every logged leg with the same tail number: legs on earlier duty periods must end at or below its Off Blocks, legs on later duty periods must start at or above its On Blocks, and two legs in one duty period can't cover the same Hobbs range. If a check fails, the save is blocked and the error names the conflicting leg (route, show time, Hobbs). Different aircraft are never compared, since each has its own Hobbs meter. Logged legs without a tail number aren't checked.

## 2026-10-16

### Fixed
- **Edit dialogs fit the screen they're on** — the Edit Flight Entry and Edit Duty Period dialogs now arrange their fields based on the dialog's own width. When there's room (e.g. iPad), fields sit in pairs: Departure beside Arrival ICAO, Off beside On Blocks, and the "Flight Leg" and "Other" headings get their own row instead of pushing Arrival down a row. When there isn't (e.g. a phone held upright), fields stack one per row, and Crew Configuration moves under Tail Number and Entity instead of being cut off. On tablets the edit dialog is also a little wider so the top row fits.

## 2026-10-13 (2)

### Added
- **Show Time and Release Time each have their own timezone** — a globe dropdown after each time picks the zone the clock read in, so a duty that starts at 16:00 PDT and ends at 20:50 MDT is entered as-is, with no converting. Both start on your device's current timezone, which phones update automatically when you change zones, and both reset to it after each entry. The Zulu preview under each time shows what will be saved. The edit dialogs have the same dropdowns.
- **Each time displays in the zone it was entered in** — the Flight Log and PDF reports show, for example, "16:00 PDT" and "20:50 MDT" on the same duty day. Calculations are unchanged: every time is still stored and compared in Zulu. Entries saved before this update have no zone of their own and display in the header timezone. Backups and CSV export carry each time's zone (new "Show TZ" / "Release TZ" CSV columns).

### Changed
- **The header timezone is now your home timezone** — it sets where months, quarters and years begin for the period limits, rest-period counts and reports, and shows the dashboard and older entries.
- **The Regulatory Reference note no longer says to pick one timezone and stick with it**, and "How to use this tool" explains the per-time dropdowns.

## 2026-10-13

### Changed
- **The Flight Log and PDF reports show times in your local time** — times display in the timezone selected in the header, labeled with the zone in effect on that date (e.g. "05/14 20:15 PDT", "12/14 19:15 PST"). In the PDF this covers Violations Detail, Exceedances, both flight logs (the summary log was already local but had no zone label) and the "Generated" time. Choosing UTC / Zulu shows Zulu times as before. Only the display changed: entries are still stored in Zulu, every calculation is unchanged, and CSV export and backups stay in Zulu.
- **Flight time shows in Hobbs decimal hours in the Flight Log and PDF reports** — leg time, the duty period's total flight time in the Flight Log, Part 135 / Part 91 daily totals in the PDF summary log, and monthly / quarterly / yearly totals read like the Hobbs (e.g. "2.3h") instead of hours and minutes ("2h 18m"). Flight time checked against the 8/10-hour limit (duty-period and rolling 24-hour), exceedance amounts, duty period and rest still show hours and minutes.
- **"How to use this tool" no longer says Hobbs readings are 5 digits** — Hobbs meters vary in length; it now says readings are in tenths of an hour (e.g. 12345.6). Any number of digits was already accepted.

## 2026-10-09 (2)

### Changed
- **Flight time is counted in exact tenths of an hour** — Hobbs readings are tenths, but the app did its math in decimals the computer can't store exactly, so 12345.6 − 12343.3 came out as 2.29999… hours. Yesterday's rounding fix kept that from mattering; now the app counts whole tenths (2.3 h is 23 tenths), so a day of exactly 8.0 hours can never land a hair over the limit. Every flight-time total, limit check and exceedance in your log calculates the same as before.
- **Hobbs readings always show one decimal** — a reading typed as 12345 is saved as 12345.0, and older readings saved without the decimal display as 12345.0 in the Flight Log, PDF reports and CSV export. Your stored data isn't rewritten.

### Fixed
- **Hobbs readings with more than one decimal are refused** — Add Entry and both edit dialogs now say "Hobbs readings must be in tenths of an hour, e.g. 12345.6." instead of accepting a reading like 12345.67. CSV import skips such rows and says why.

## 2026-10-09

### Removed
- **One-time timezone setup dialog** — the prompt that converted entries saved before the app switched to UTC timestamps. That conversion is long complete, and backups, restores and new installs already skipped it, so the dialog and its conversion code are gone. Stored data is unaffected.

### Fixed
- **"Check for update" no longer says "Up to date" when it couldn't check** — offline, the check fails, but the app still waited and then reported "Up to date." It now says "Couldn't check for updates — are you online?"
- **"Check for update" reports a slow download correctly** — the app used to wait 2.5 seconds for a new version to start downloading and then assume there wasn't one. On a slow connection you'd see "Up to date" followed by the update banner. It now asks the browser directly: "Downloading update…" while a new version is coming in (the banner takes over when it's ready), or "Up to date" right away when there's nothing new.
- **The update watcher runs once** — the header and the update banner each started their own copy of the service-worker update watcher. One copy now runs and both share its result. No visible change.
- **Flight Log "Duty OK?" no longer shows N/A on multi-leg days that end with a Part 91 leg** — the duty-period summary row took its 14-hour duty result from the day's last leg, and a Part 91 leg carries no Part 135 results. Mixed days ending in a Part 91 leg showed N/A, which would have hidden a duty day over 14 hours. It now uses the day's last Part 135 leg, as the rest and flight-limit columns already did. The dashboard and PDF report were not affected.
- **Hours always display as valid minutes** — values are rounded to whole minutes before formatting, so an amount like 1.9999 hours shows "2h 00m" and can never show "1h 60m".

## 2026-10-08 (4)

### Fixed
- **Times that don't exist on a daylight-saving change are refused** — on the day clocks spring forward, 02:00–02:59 never happens. Entering, say, 02:30 was quietly stored as 01:30, an hour off. The form now says the time doesn't exist and asks for the time after the change. (A time that happens twice when clocks fall back still uses the first one; the Zulu preview under the field shows which.)
- **Timezone labels match the date being entered** — a December date now reads PST rather than today's PDT. Conversions were already correct; only the label was wrong.
- **The Add Entry form's default date uses your selected timezone**, not the device's, so it can't be a day off around midnight when the two differ.
- **A duty period whose flight time is longer than the duty period itself is refused** — this catches mistyped Hobbs readings, such as 8831.3 for 8381.3, in Add Entry and both edit dialogs. The duty-period edit also checks that every leg's Hobbs readings still make sense after you change the first or last reading.
- **Dashboard "Active Violations" now includes look-back failures and counts duty periods**, not legs. One bad four-leg day counts once, not four times.
- **"Next Legal Duty" now accounts for Part 91 duty** — it's the later of your last Part 135 release plus the required rest, and your last release of any duty (Part 91 included) plus 10 hours. Before, a Part 91 duty after your last Part 135 one was ignored, so the card could show "Legal" right after it.
- **PDF reports now count look-back failures as violations** — they're listed in Violations Detail, scored in the scorecard, mark the day in the summary log, and have their own column in the full-detail log. Before, a failed look-back appeared nowhere in the report. Each violation is now also counted once per duty period instead of once per leg.
- **Quarterly PDF reports check all three §135.267(a) limits** — the 800-hour two-quarter and 1,400-hour calendar-year limits are added alongside the 500-hour quarterly one. The yearly figure runs from January 1 through the end of the reported quarter. All three count your total Part 135 flying, even when the report is filtered to one entity, and going over any of them marks the report "REVIEW REQUIRED."

## 2026-10-08 (3)

### Changed
- **Rest is now calculated from your duty times: it runs from each Release Time to your next Show Time.** Rest-day entries, the Rest Start / Rest End fields, and the "set previous Rest End?" prompt are gone. Days off need no entry at all. A Part 91 duty ends a rest just like a Part 135 one, because Part 91 duty is still duty. This assumes every duty period is logged, so log Part 91 duty too. Your existing rest-day entries aren't deleted; they're kept in storage and in backups but hidden and ignored. Rest values may read a little longer than before where your recorded Rest Start was after release or your Rest End was before the next show.
- **Duty periods that meet §135.267(c) are judged on their own flight time** — a duty period of 14 hours or less, with at least 10 hours of rest before and after it and no more than 8 hours of Part 135 flight time (10 hours dual), is now checked against that limit by itself. The rolling 24-hour window no longer applies to it, as (c) allows. This removes false "EXCEEDED" flags on back-to-back duty days whose release times fall less than 24 hours apart. Duty periods that don't qualify, for example after less than 10 hours of rest, are still checked against the rolling 24-hour window. The Flight Log, PDF report and CSV show which basis was used. The latest duty period is treated as followed by enough rest until your next duty is logged.
- **Quarterly rest periods now count each full 24 hours of rest** — §135.267(f) requires 13 rest periods of at least 24 consecutive hours per calendar quarter. Each rest (release → next show) now earns one rest period per full 24 hours. A rest crossing a quarter boundary is split there, so each one credited lies wholly inside the quarter. The rest in progress since your last release counts too. Rest before your first logged duty can't be measured and isn't counted. Labels now say "rest periods" instead of "rest days."
- **CSV export** — rest-day rows and their columns are gone. Rest Start / Rest End now show the calculated rest (release → next show), and a new "Flight Limit Basis" column shows (c) or (b). Importing an older CSV still works; its rest-day rows are listed as skipped, and its Rest Start / Rest End columns are ignored.
- **The "needs review" (⚠) marker and the "rest overlap" warning are removed** — they only existed to catch rest times entered inconsistently with duty times, which can no longer happen. Instead, adding or editing a duty period that overlaps another one is refused.

### Fixed
- **10-hr look-back now requires the 10 hours of rest to fall *within* the 24 hours before release** — §135.267(d) requires at least 10 consecutive hours of rest during the 24 hours before the duty period ends. The check accepted any rest of 10+ hours that merely *ended* inside that window, even if most of it came before the window. A 13-hour rest with only 7 hours inside the window passed. Now only the hours inside the window count.
- **Look-back shows N/A, not CHECK, when there's no earlier data** — for the first duty in your log, and whenever the 24-hour window reaches back before it, the rest can't be known. Previously the check also looked at entries *after* the one being checked to decide whether earlier data existed.
- **No more false EXCEEDED at exactly 8.0 or 10.0 flight hours** — Hobbs subtraction carries tiny rounding errors (2.3 h computed as 2.2999999999992724), so about 1 in 1,000 duty periods totalling exactly the limit summed to 8.000000000000028 and was flagged EXCEEDED with 11 hours of rest required. Flight times and totals are now rounded to 0.01 h.
- **Exactly 30 minutes over now requires 11 hours of rest, not 12** — §135.267(e) calls for 11 hours when the limit is exceeded by not more than 30 minutes. The Quick Reference wording is updated to match.
- **Exactly 500 / 800 / 1,400 hours no longer shows EXCEEDED** — the §135.267(a) limits may not be *exceeded*, so reaching exactly the limit is legal. This applies to the dashboard cards and the quarterly PDF report.

## 2026-10-08 (2)

### Fixed
- **"What's new?" on the update banner now shows the waiting update's changes** — the banner is shown by the version you're still running, and its built-in changelog stopped at that version, so it never listed what the update actually contained. The changelog is now fetched from the site when opened, falling back to the built-in copy when offline. The first update banner after this release will still show the older list, since that banner comes from the previous version; it's correct for every update after that.
- **No "No backup yet" banner right after restoring on a new device** — restoring now counts the backup file you restored from as your latest backup, using the date that file was made, so the 15-day reminder starts from there. Restoring an older backup never moves the date backwards.

## 2026-10-08

### Added
- **Back Up Data / Restore Backup** — a new backup file (`.json`) stores every entry exactly as saved, plus your timezone setting, so a restore is an exact copy. Unlike the CSV export, it can't be damaged by opening it in a spreadsheet app. Restore checks the whole file first and refuses a damaged or unrecognized file instead of restoring part of it. Restoring replaces all current data, and the confirmation shows the backup's date and entry counts first.
- **Backup reminder** — your log lives only in this browser's storage, which can be lost if Safari clears website data, the home-screen app is deleted, or the device is reset or replaced. If you have entries and haven't made a backup in 15 days (or ever), a banner at the top offers **Back Up Now**. Only Back Up Data counts as a backup; a CSV export doesn't.
- **Asks the browser to keep the app's data permanently** — the app now requests persistent storage on launch, so the browser is less likely to clear it on its own. Browsers can decline, so this helps but doesn't replace a backup.

### Changed
- **On iPhone and iPad, Back Up Data and Export CSV open the share sheet** so the file can be saved straight to Files or iCloud Drive. Plain downloads are unreliable in home-screen apps. Other devices still get a normal download.

### Fixed
- **Imported CSV entries no longer all show "needs review"** — the CSV file doesn't carry the internal validation marker, so every imported entry was flagged. Import now runs the same rest-overlap check as adding a new entry and only flags entries that genuinely fail it.
- **CSV import no longer drops rows silently** — rows missing a departure or arrival, missing a Hobbs reading, or with On Blocks not greater than Off Blocks were skipped without any notice. The import confirmation now lists each skipped row by line number with the reason, before anything is replaced.

## 2026-09-26 (2)

### Fixed
- **Calendar periods now consistently use the selected timezone** — month/quarter/year boundaries for the PDF reports, the dashboard's quarterly / two-quarter / annual flight hours and quarterly rest-day count were built from the *device's* clock (`new Date(year, month, 1)`), while rest days and Flight Log month grouping used the timezone selected in the app. If the two differed, a flight or rest day near a period boundary could be counted in the neighboring month/quarter. All boundaries now come from one helper, `monthStartMs()` in `timezone.ts` (DST-aware local midnight in the selected timezone, as UTC). The dashboard's "current quarter", the Flight Log's auto-expanded current month (previously the *UTC* month, which rolled over early in the evening on the last day of the month for US timezones), and the Run Report dialog's default period also now use the selected timezone. Stored data is unchanged.

## 2026-09-26

### Fixed
- **Flight Log month headers now count rest *days*, not rest-day entries** — a multi-day "24-HOUR REST DAYS" entry spanning several months was counted as "1 rest day" in every month it touched (e.g. a 2026-07-28 – 2026-09-16 entry showed "1 rest day" for August). Each month header now counts only the calendar days of each rest entry that fall within that month (4 / 31 / 16 for that example). Counting walks local calendar dates rather than 24-hr millisecond steps, so DST transitions can't shift a day into the wrong month.
- **PDF report / dashboard rest-day counts no longer drift across DST** — `countRestDaysInWindow()` stepped through multi-day rest spans in fixed 24-hr increments, so after a fall-back DST transition each day landed at 23:00 of the previous date. Totals stayed right, but a day could be credited to the wrong month/quarter (e.g. 2026-10-25 – 2026-12-03 counted Nov 31 / Dec 2 instead of Nov 30 / Dec 3). It now walks local calendar dates in the selected timezone and tests each date's DST-aware local midnight against the report window. Also, a rest entry with an end date before its start no longer counts as 1 day in every report window regardless of its date.

## 2026-07-27 (2)

### Reverted
- **5-minute time picker step reverted** — `step={300}` on the time inputs (added earlier today) doesn't reliably work: confirmed live on an iPad Mini (iPadOS 26.5.2) that Safari's time-wheel picker ignores `step` for minute-wheel granularity, so the attribute had no effect while adding dead code. Reliably enforcing 5-minute increments would require replacing the native `<input type="time">` with a custom hour/minute dropdown control, which wasn't worth the UX tradeoff for now.

## 2026-07-27

### Changed
- **Rest End removed from the Add Flight Leg form; Rest Start is now required** — you often don't know your next Show Time when logging the current duty period, so Rest End is no longer collected at creation time. Rest Start is now a mandatory field instead, since the compliance checks need an actual, non-inferred rest window to evaluate the §135.267 10-hr lookback — Part 91 duty is still duty (not rest) per the "free from all restraint imposed by the operator" definition, so it can't be assumed away.
- **Rest End backfill prompt no longer skips Part 91 entries** — adding a new entry now always offers to backfill the previous entry's Rest End (to the new entry's Show Time) when it's blank, regardless of whether that previous entry was Part 91. Previously this was skipped for Part 91 entries, which meant a Part 91 leg's Rest End could go uncaptured indefinitely even though later Part 135 legs' 10-hr lookback checks still depend on it — this was the actual cause of unexplained "CHECK REST" flags on legs following Part 91 flying. Editing an existing entry (`EditModal` / `DutyEditModal`) is unaffected — both Rest Start and Rest End remain editable there.
- **Time pickers now step in 5-minute increments** — Show Time, Release Time, and Rest Start/End fields (`DTField` and the Add Flight Leg form) all use `step={300}` on their `<input type="time">` elements, so the native picker's spinner/scroll-wheel snaps to 5-minute stops instead of every minute. Speeds up entry on mobile, where this app is primarily used. Manual keyboard entry is unaffected — the browser doesn't enforce `step` on typed values, only on the picker UI.

## 2026-07-13

### Added
- **Prompt to backfill previous entry's Rest End when adding a new duty period** — if the last logged entry has a blank Rest End (common when your next show time isn't known yet), adding a new flight entry now offers to set that entry's Rest End to the new entry's Show Time. Skipped automatically if the previous entry is Part 91 or already has a Rest End.

### Fixed
- **"Next Legal Duty" dashboard card no longer anchors on a trailing Part 91 leg** — since §135.267 rest requirements don't apply to Part 91 flying, the card now anchors on the last actual Part 135 duty period instead of a Part 91 entry that happens to be the most recently logged one. `Computed.reqRest` is now `null` (not a hardcoded `10`) for Part 91 entries, matching the other compliance fields.
- **New entries no longer show a false-positive "needs review" warning** — entries created via Add Entry now get `validationVersion` stamped immediately based on whether they actually pass the rest-overlap check, instead of always starting flagged. `EditModal` and `DutyEditModal` also no longer unconditionally clear the warning on Save — they only clear it if the saved entry genuinely passes, matching the same check the bulk validator already used. `VALIDATION_RESET_EPOCH` bumped to 3 to re-scan entries that may have been incorrectly stamped "validated" by the old unconditional-save behavior.
- **"Check for update" no longer shows "Up to date" before the check has actually finished** — `reg.update()` resolving only means the update-check request completed, not that no update was found; a new service worker installs asynchronously afterward. The button now shows "Checking for update…" until it's actually known whether an update was found (via the same `needRefresh` signal `UpdateBanner` uses), then resolves to either "Up to date" or hands off cleanly to the existing "Update available" banner — the two can no longer show at the same time.

### Changed (internal, no user-visible changes)
- **`FlightLog.tsx` no longer writes to a ref during render** — the month-grouping ref sync moved into a `useEffect`, fixing an ESLint `react-hooks/refs` error with no behavior change.
- **`splitForEdit` moved from `FormHelpers.tsx` to `lib/timezone.ts`** — resolves a `react-refresh/only-export-components` lint error (a component file was also exporting a plain utility function); `splitForEdit` is a timezone-splitting helper, not a form component, so it belongs alongside `utcToLocalParts`.

## 2026-07-12

### Changed
- **Compliance reports now generate as B&W PDF downloads instead of styled HTML pages** — the Run Report dialog generates a jsPDF document directly rather than opening an HTML report in a new browser tab for printing. Reports are plain black-text-on-white, matching regulatory record-keeping conventions. Filenames follow `YYYY-QQ-ENTITY.pdf` (quarterly) / `YYYY-MM-ENTITY.pdf` (monthly), with `ALL` used when no entity filter is applied.
- **Added Log Detail selector to Run Report dialog** — choose Summary (portrait, 6-column daily rollup), Full Detail (landscape, 13-column per-leg log), or Both (summary pages followed by landscape full-detail pages) when generating a report.
- **Summary Flight Log now flags violation days** — a Status column (OK / VIOLATION) was added to the Summary log table so a violation is visible directly in the daily rollup, without cross-referencing the Violations Detail table by date.

### Fixed
- **PDF report header now repeats on the landscape Full Detail page** — when Log Detail is set to "Both", the title/period/entity/status header is now redrawn on the landscape continuation page; previously that page had no identifying header if separated from the summary pages.
- **Section headings in PDF reports no longer land on a different page than their table** — Scorecard, Violations Detail, Exceedances, and Flight Log headings now check remaining page space before drawing, matching the auto-pagination already performed by the table beneath them.
- **Report meta line no longer risks clipping the "Generated" timestamp** — the Period/Entity/Generated line now wraps instead of being drawn as a single unwrapped line, so a long entity name can no longer push the timestamp past the page edge.

## 2026-07-06

### Changed
- **Pilot removed from compliance reports** — since pilot name is no longer recorded on new entries, it has been removed from the report meta line, Violations Detail table, Exceedances table, and both Summary and Full Log flight log tables.

### Fixed
- **Pilot Name / ID field no longer appears when editing a rest day entry** — the field was visible in the Edit Flight Entry modal for all entry types despite pilot not being recorded on new entries.

## 2026-06-30

### Changed
- **Report summary flight log now shows Show Time and Release Time columns** — the daily summary table in generated reports now includes Show Time and Release Time (displayed in the user's local timezone) between Date and Pilot(s), replacing the previous 4-column layout with a 6-column layout.

### Fixed
- **Rest overlap check no longer flags Part 91 flights as the next duty period** — `checkRestOverlapForEntry` now skips Part 91 entries when searching for the next show time, since Part 91 operations do not affect Part 135 rest requirements. `VALIDATION_RESET_EPOCH` bumped to 2 to force a full re-scan of all previously validated entries on next load.

### Added
- **"All Entities" option in Run Report dialog** — generates a report covering flights across all entities; report header shows "Entity: All Entities". Defaults to All when more than one entity exists.
- **Rest overlap validation** — detects when Rest Start is before Release Time, or Rest End extends past the next duty period's Show Time. Flagged entries show "⚠ rest overlap" in the Rest After column and an amber ⚠ button in the actions column. The warning also appears live in the edit modals as you type.
- **Validation versioning** (`validationVersion` on each entry, `VALIDATION_RESET_EPOCH` + `ENTRY_VALIDATION_VERSION` constants) — on first load after this update, all existing entries are scanned once and stamped if they pass. A `far135_bulk_validated` localStorage key prevents re-scanning on subsequent loads (O(1) check). Bumping `ENTRY_VALIDATION_VERSION` triggers an incremental re-scan on next load; bumping `VALIDATION_RESET_EPOCH` forces a full reset of all entry versions before re-scanning.

### Fixed
- **"Up to date" toast after checking for updates** — a brief toast now appears at the bottom of the screen when a manual update check completes with no new version, giving clear confirmation the check ran (previously the menu just closed silently on mobile).
- **Clear button on Rest Start / Rest End fields** — a "Clear" link appears next to the label when the field has a value, allowing rest period entries to be removed (e.g. for Part 91 legs where rest is not tracked).
- **Date picker no longer opens automatically on modal open (iOS)** — Edit Flight Entry and Edit Duty Period modals now suppress Radix Dialog's auto-focus behavior, preventing the native date picker from covering the form on tap.
- **Rest Start/End now editable on duty period summary row** — the Edit Duty Period modal (pencil icon on collapsed multi-leg duty rows) now includes a Rest Period section. Values are stored on the last leg, which is what drives the "Rest After" column and compliance check.

## 2026-06-22 (8)

### Changed
- **Remove legacy no-Z branches** — dead code handling pre-migration no-Z timestamps removed from `compute()` lookback and `countRestDaysInWindow()`; all data is now UTC (Z-suffix) after the one-time migration
- **`computeDutyPeriod` extracted to `calculations.ts`** — the 23-line multi-leg duty period aggregation in `FlightLog` is replaced by a call to the new exported `computeDutyPeriod(legs, all, tz)` function; `DutyComputed` interface exported alongside it

## 2026-06-22 (7)

### Changed
- **Simplification pass** — removed ~265 lines of duplication across the codebase with no behavior change:
  - `generateQuarterlyReport` and `generateMonthlyReport` now share a single `buildReport` core (~400 lines of duplication collapsed); `compute()` is now called once per leg in reports instead of up to 3×
  - `SectionLabel`, `DTField`, and `splitForEdit` extracted to `FormHelpers.tsx`; removed from `EditModal`, `DutyEditModal`, and `AddEntryForm`
  - Dead exports `parseDTPair` and `splitDT` removed from `calculations.ts`
  - `quarterFlightHours` and `annualFlightHours` share a `flightHoursInWindow` helper
  - Redundant `entries.sort()` in `FlightLog` removed (entries arrive pre-sorted from `updateEntries`)
  - Import confirmation and error dialogs in `App.tsx` converted from hand-rolled `fixed inset-0` divs to the `Dialog` component (gains focus trap and Escape key handling)

## 2026-06-22 (6)

### Changed
- **Tail Number, Entity, and Crew Configuration share an explicit 3-column row** — `grid-cols-[8rem_1fr_auto]` gives Tail Number a fixed `8rem` column, Entity the remaining `1fr`, and Crew Configuration only as wide as its content. Eliminates dead space between fields.
- **Tail Number label shortened to "Tail Number"** — removes wrapping on narrow columns; input is `w-full` to fill the column flush with the Entity field.

## 2026-06-22 (5)

### Changed
- **Tail Number field is now narrow** — input width set to `w-28`; Tail Number, Entity, and Crew Configuration remain as individual auto-fill grid items and flow side by side.

## 2026-06-22 (4)

### Fixed
- **Report dialog Entity dropdown no longer overflows the dialog** — switched to `position="popper"` on all three Select dropdowns in the Run Report dialog so the dropdown is anchored to and sized by its trigger; the Entity trigger also now fills its full container width.

## 2026-06-22 (3)

### Changed
- **Tail Number is now required** — validated on submit in both the Add Entry form and Edit modal for flight legs; `*` marker added to the label.

## 2026-06-22 (2)

### Changed
- **Required field markers** — all validated-required fields now show a red `*` next to their label for consistency across the Add Entry form, Edit modal, and Duty Period Edit modal.

## 2026-06-22

### Added
- **Aircraft tail number field** — free-form tail number input (e.g. N123AB) added to the Add Entry form above Crew Configuration and to the Edit modal under Identification. Stored per entry; displayed as a sub-line in the Route column. Included in CSV export/import as a "Tail Number" column.
- **Entity field** — required field for all Part 135 flight entries identifying the operating certificate holder. Shown next to Tail Number in the Add Entry form and Edit modal. Validated on submit (cannot be blank for flight legs). Included in CSV export/import as an "Entity" column.
- **Report entity filter** — the Run Report dialog now asks which entity to generate the report for. Only flight entries matching the selected entity are included; rest day entries are always included. The entity name appears in the report header.
- **Edit button on collapsed multi-leg duty period rows** — pencil icon on the summary row opens a Duty Period Edit dialog to update Show Time, Release Time, Hobbs Start (first leg Off Blocks), and Hobbs End (last leg On Blocks) for the entire duty period without expanding individual legs.

## 2026-06-20 (7)

### Fixed
- **Departure and Arrival ICAO are now required** — submitting a leg without Dep or Arr ICAO now shows a validation error in the Add Entry form and the Edit modal.
- **CSV importer skips invalid flight legs** — rows missing dep/arr or with invalid/inconsistent Hobbs readings are silently dropped rather than imported as malformed entries. Rest day rows are unaffected.

## 2026-06-20 (6)

### Fixed
- **XSS hardening in generated reports** — pilot name, route (dep/arr), Hobbs readings, and exceedance reason are now HTML-escaped before being interpolated into the quarterly and monthly report HTML strings. A malicious CSV with fields containing `<script>` or similar markup could previously execute JavaScript when the user opened a report; this is no longer possible.

## 2026-06-20 (5)

### Added
- **Import CSV** — a new "Import CSV" button (next to Export CSV) restores a flight log from a CSV file generated by the Export CSV function. Selecting a file shows a confirmation dialog with the entry and rest day counts and a warning before replacing all current data. Parse errors (wrong file format, missing required columns) surface as a clear error dialog.

### Changed
- **CSV export now includes raw timestamp fields** — `Release Time`, `Rest Start`, and `Rest End` are added as UTC ISO columns so a full restore is possible from the CSV alone. Previously these fields were only derivable from the computed output and could not be reimported.
- **Rest Day End column changed to plain YYYY-MM-DD** — the `Rest Day End` column now stores the inclusive end date (e.g. `2026-05-08`) rather than a UTC ISO exclusive-end timestamp. Simpler to read and unambiguous for import.

## 2026-06-20 (4)

### Changed
- **Removed Pilot Name / ID field** from the Add Flight Leg form — single-user app, field was unnecessary. Existing entries retain any previously stored pilot data.
- **Removed Pilot column** from the Flight Log table.
- **Part 91 badge moved to the Route column** across all row types (single-leg, multi-leg summary, and expanded leg rows). The badge now reads "Part 91" or "N Part 91" (no leading "+") to clarify it counts legs, not adds them.

## 2026-06-20 (3)

### Changed
- **Flight log now groups multi-leg duty periods into a single collapsed row** — a row with multiple legs shows a chevron toggle in the Show Time column and the actions column. The collapsed row displays the full route chain (BFI→SEA→PDX), the first Off Blocks and last On Blocks reading, total flight time for the duty period, and worst-case compliance values across all legs. Tap the chevron to expand and see each leg individually, with per-leg route, blocks, rolling 24-hr, and exceedance. Duty-period level columns (Duty Period, Duty OK, Rest After, Rest OK) show "—" on expanded leg rows since they are already visible on the summary row. Single-leg duty periods are unaffected.

## 2026-06-20 (2)

### Added
- **Monthly compliance reports** — "Run Report" button (below the Flight Log) opens a dialog to choose Monthly or Quarterly, then select the period and year. Monthly reports show all the same violation detail as quarterly reports (rolling 24-hr, duty, rest, exceedances, full flight log) with an informational scorecard row showing rest days and Part 135 hours for the month.

### Changed
- **Export CSV and Run Report moved below the Flight Log** — the action buttons now sit directly under the log table where they're contextually relevant.
- **"Clear All Data" moved to a Danger Zone section** at the bottom of the page, below Quick Reference, to reduce the risk of accidental deletion.

## 2026-06-11

### Changed
- **Theme toggle now shows both sun and moon icons** — active mode is highlighted (amber for light, cream-white for dark) so the current state is always visible at a glance.

## 2026-06-07

### Changed
- Gitignore `_reference/` directory (local iOS handoff spec, not part of the web app)

## 2026-06-03

### Fixed
- **CSV export now includes `Part 135` column** — flight legs under Part 135 export `True`; Part 91 legs and rest day rows export blank. Allows importers to distinguish regulation without ambiguity.
- **CSV export now includes rest day end date** — a new `Rest Day End` column (YYYY-MM-DD) is added to the exported CSV. For 24-hr rest day rows the column contains the end date (`restDayEnd`, or the same date as the start for single-day rests). Flight leg rows have a blank value. This makes rest periods importable by the Swift app.
- **Rest day timestamps in CSV now use consistent ISO 8601 UTC format** — `Show Time` is the local midnight UTC of the rest day start; `Rest Day End` is the local midnight UTC of the following day (exclusive interval end), e.g. a May 6 PDT rest exports as `2026-05-06T07:00Z` → `2026-05-07T07:00Z`. Eliminates apparent overlap with flights that crossed UTC midnight and makes rest entries importable by the Swift app.

## 2026-06-01

### Changed
- **Removed "Reason" column from flight log** — exceedance reasons are no longer shown inline. Tap a red exceedance badge to open a popover with the reason text instead.

### Fixed
- **Pilot column no longer wraps on rest-day rows** when an adjacent month group is collapsed.

## 2026-05-27

### Fixed
- **Multi-month rest periods now create a group for each spanned month** — a 24-hr rest entry whose end date (`restDayEnd`) falls in a later month now appears in every month group it covers, so months with no other entries are no longer invisible in the flight log.

## 2026-05-26

### Added
- **Month-grouped collapsible flight log** — entries are grouped by calendar month with a tappable header row showing the month name and a leg/rest-day count. Tap a header to collapse or expand that month. Previous months collapse automatically on first load; the current month stays expanded. Per-month preferences are persisted to `localStorage` (`far135_collapsed_months`) and correctly handle new historical months, timezone changes, and PWA cached bundles crossing a month boundary.
- **Example airport codes changed** — Dep/Arr example codes updated to KBOS/KDEN
- **Carry-forward on multi-leg days** — when tapping "+ Add Another Leg", the new leg's Dep ICAO is pre-filled with the preceding leg's Arr ICAO, and Off Blocks (Hobbs) is pre-filled with the preceding leg's On Blocks value.

## 2026-05-19

### Added
- **"How to Use This Tool" card** — moved from inside the quick reference to a standalone collapsible card near the top of the page (below the regulatory note); defaults to collapsed
- **Collapsible quick reference** — the §135.267 Quick Reference card at the bottom of the page can now be expanded/collapsed by tapping the header; defaults to collapsed and remembers the preference across sessions
- **Install banner** — users viewing the app in a browser (mobile or desktop) see a one-time dismissible prompt with platform-specific instructions for adding the app to their home screen; hidden automatically when already running as an installed PWA

### Fixed
- **Last Rolling 24-hr tile clears when window expires** — the tile now shows `—` with "Window cleared" once more than 24 hours have passed since the last release time, rather than showing a stale accumulated total that no longer has regulatory significance
- **Date/time field height mismatch** — time inputs now render at the same height as their paired date inputs

### Changed
- **Show Time date defaults to today** — the date field in the Add Entry form now pre-fills with today's local date instead of being blank
- **Native time picker on all time fields** — Show Time, Release Time, Rest Start, and Rest End now use `type="time"` in both the Add Entry form and Edit modal, bringing up the OS scroll-wheel/clock picker on mobile instead of the keyboard

## 2026-05-18

### Fixed
- **Part 91 row contrast in dark mode** — "Excluded (Part 91)" text, the Part 91 badge, row background, and N/A exceedance badge now use dark-mode-aware colors (`amber-400`, `amber-950`) so they're legible on the dark slate background
- **Dashboard tiles uniform height** — "Next Legal Duty" subtitle shortened so it fits on one line at 3-column width (iPad mini portrait); all six tiles in both rows now render at the same height
- **Quick Reference tile updated** — removed outdated "+ 0.2 taxi time" language from the "How to Use This Tool" section; flight time description now correctly reads `On Hobbs − Off Hobbs`



### Changed
- **Quarterly report stat boxes are now uniform** — all four boxes share identical fixed width and height; the Part 91 leg count moves to a dedicated sub-line with `line-height: 1` so filled and empty sub-lines render at the same pixel height

### Fixed
- **Next Legal Duty tile now auto-updates** — the tile previously froze at page-load time and would not flip to "Legal" until the browser was refreshed; it now recalculates every 60 seconds
- **Edit modal loads correct entry** — switched from a `useEffect`-based state reset to React's `key`-based remount pattern, eliminating a lint warning and ensuring the modal always reflects the selected entry

### Changed
- **Hobbs flight time is now exact** — removed the 0.2-hour taxi allowance from Hobbs calculations; flight time is now `onHobbs − offHobbs` with no addition
- **Quarterly report honors dark/light mode** — the generated report now matches the app's current theme
- **Quarterly report flight log defaults to daily summary** — shows total Part 135 and Part 91 hours per day (and rest day markers) instead of a full per-leg table; a "Show Full Log" button reveals the detailed view

## 2026-05-16

### Added
- **Simplified rest day entry** — checking "24-hour rest day" now collapses the duty period, flight legs, and rest period fields and shows a self-contained date picker. Rest days can be logged without entering any duty or flight data — just the date (and optional end date for multi-day ranges).

### Fixed
- Rest days are now stored as UTC (Zulu) to match flight leg timestamps. Previously, rest day dates were stored in browser local time, which could cause incorrect 10-hr lookback results when the browser timezone differed from the app's selected timezone.
- Flight log now displays rest days as a local calendar date (e.g. `05/15`) rather than a UTC timestamp, since rest days are all-day markers rather than point-in-time events.

## 2026-05-15

### Added
- **UTC time storage** — all timestamps are now stored as Zulu (UTC) internally. Times entered in the app are converted from your local timezone on save and stored with a `Z` suffix; all timestamps in the flight log display with a `Z` suffix to make the timezone unambiguous. This prevents calculation errors when crossing timezone boundaries between duty periods.
- **Timezone selector** — a timezone picker in the header (e.g. "AKDT") sets the timezone used for all time entry and display. Change it any time; stored entries are unaffected since they're already in UTC.
- **Local-time input with UTC preview** — Show Time, Release Time, and Rest period fields accept times in your selected local timezone. A live `→ 03:15Z on 05/15` preview appears as you type so you can sanity-check the UTC conversion before saving.
- **One-time migration dialog** — on first load after this update, existing users are prompted to confirm whether their previous entries were recorded in local time or already in UTC. Choosing local time presents a timezone picker; each entry is converted individually using the correct DST offset for that entry's date.
- **"Next Legal Duty Start" dashboard tile** — replaces "Last Rest Period". Shows the earliest time you can legally begin a new duty period (release time of your last leg + required rest based on §135.267 excess flight time rules). Displays in your local timezone with the Zulu equivalent in the subtitle. Green when already legal; amber when less than an hour away; red when still in the rest requirement window.

### Fixed
- Quarterly report page had no way to return to the app — added a Close button alongside the Print button
- "Last Rolling 24-hr" dashboard stat showed — when the most recent logged leg was Part 91 (e.g. a repositioning flight home); the accumulated Part 135 hours in the window are now shown correctly regardless of whether the last leg is Part 91

## 2026-05-14

### Added
- Form draft autosave: all fields (show time, release time, legs, rest period, pilot name, crew config) are continuously saved to localStorage as you type; the form is fully restored if the app is closed, refreshed, or the phone sleeps mid-duty
- "Clear form" link to discard the draft without submitting; draft is automatically cleared after a successful Add Entry

### Repository
- Git history reset: repository restructured so `far135-react/` is the repo root rather than a subdirectory of a shared parent. Full project history preserved in this changelog.

## 2026-05-06

### Added
- Multi-day rest day ranges: set an end date when logging consecutive rest days; each day in the range counts individually toward the quarterly 13-day requirement, including across quarter boundaries
- In-app update banner: a "Update available / Refresh" bar appears at the bottom of the screen when a new version is deployed, eliminating the need to manually kill and reload the app

### Fixed
- Date input height inconsistency on iPad mini — native iOS date control now respects the same height as adjacent time inputs
- Rest day row in the flight log now respects dark mode
- PWA home screen icon no longer shows a white border on iOS — transparent corners filled with the app background color
- Non-null assertions on `ms()` replaced with null-safe coalescing

## 2026-04-26

### Added
- Custom altimeter-style PWA icon with airplane silhouette
- GitHub Actions workflow to build and deploy the React app to GitHub Pages

## 2026-03-31

### Added
- React / Vite / Tailwind / shadcn rewrite of the tracker
- PWA support via vite-plugin-pwa with full offline caching
- Off/on blocks switched from clock times to Hobbs meter readings (0.2 hr taxi addition)

### Fixed
- Add Entry button visibility in dark mode

## 2026-03-30

### Added
- Initial release of FAR 135.267 duty & flight time tracker PWA
