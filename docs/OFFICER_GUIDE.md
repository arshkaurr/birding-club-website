# Officer guide: updating the website (draft)

The website reads a Google Sheet. **You never need to touch code.** Edit the sheet and the site
updates on its own.

> Draft: the Google Sheet owner (TBD) will fill in the sheet link and screenshots once the sheet is
> set up.

**Sheet link:** _TBD_

## Which tab controls what

| Tab            | What it shows on the website                                                             |
| -------------- | ---------------------------------------------------------------------------------------- |
| **Events**     | "Upcoming events" on the Home page, and the next event + event list on Events & Research |
| **Highlights** | "Past events" on the Home page and the "Event Highlights" grid on Events & Research      |
| **Stats**      | The four numbers in "Our Statistics" on the Home page                                    |
| **Sightings**  | The "Our Recent Sightings" chart on Meet the Team                                        |

Things that are **not** in the sheet (team members, FAQ, contact email, social links) are updated by
the website team. Message them to change those.

## Add an event

1. Open the **Events** tab and add a new row at the bottom.
2. Fill in:
   - **title**: e.g. `Sapsucker Woods Bird Walk`
   - **type**: pick from the dropdown (Workshop, Field Trip, Social, Meeting)
   - **date**: `YYYY-MM-DD`, e.g. `2026-11-21`
   - **start_time / end_time** (optional): e.g. `7:30 AM`
   - **location** (optional)
   - **description**: 1–3 sentences
   - **signup_url**: usually the CampusGroups event link
   - **published**: `TRUE` when it's ready to show
3. That's it. Past events drop off the "upcoming" lists automatically the day after.

## Add a highlight

1. Open the **Highlights** tab and add a row.
2. Fill in **title**, **date**, **kind** (Event recap, Research or Tips), **summary** (1–3 sentences).
3. **image_url** (optional): upload the photo to Google Drive, click _Share → Anyone with the link
   can view_, then _Copy link_ and paste it here.
4. **link_url** (optional): where "Read more" should go.
5. Set **published** to `TRUE`.

## Update stats or sightings

- **Stats**: change the number in the **value** column. Don't change the **key** column.
- **Sightings**: add one row per week with **week_start** (`YYYY-MM-DD`, the first day of the week)
  and **count**.

## Rules that keep the site working

- ✅ **`published` = `TRUE` to show a row.** Use `FALSE` to keep a draft or hide something
  without deleting it.
- ⏱ **Edits take a few minutes to appear** (Google caches the published sheet, usually up to
  5 minutes). Refresh the page after that.
- 🚫 **Don't rename, reorder, add or delete columns**, and don't edit row 1 (the headers). The
  site looks columns up by their exact names.
- 🚫 **Don't rename or delete the tabs.**
- Dates must be `YYYY-MM-DD`. If a row has a typo (bad date, missing title, a type that isn't in
  the dropdown), the site skips that row and keeps everything else working. If something you added
  doesn't show up after 5 minutes, check that row first.

## Who to contact

- Website / sheet problems: _TBD (website team contact)_
- Content that isn't in the sheet (team, FAQ, links): _TBD_
