# Clean-FGC

Clean-FGC is the **Clean Free Game Claimer**: a reporting-stripped
copy of [spin311/epic-free-games-claim](https://github.com/spin311/epic-free-games-claim)
at commit `0608d7393505831929d94db11e79ff458ad08ded` (version 4.2.0), kept
under our own GitHub so it never auto updates.

"Clean" means the reporting paths are removed from the code, better than
blocked: the code is gone, so there is nothing left that could phone home.

- No welcome tab on install
- No uninstall page or uninstall reporting
- No donate, contact, setup, or What's New links
- No GitHub problem reporting, so no diagnostics leave the browser
- No review or sponsor prompts
- No image preloading, and card images load only from the stores' own
  image hosts

All platforms are kept: Epic Games, Steam, GOG, IndieGala, and Prime Gaming,
plus Microsoft and Legacy Games redemption for codes those platforms hand
out. The extension polls each enabled store on a schedule and claims free
games using the sessions already signed in to this browser profile. It talks
to those stores and nobody else, apart from resources the store pages load
themselves. Settings, claim history, and diagnostics stay in local browser
storage.

## Sign in first

Sign in to each platform in the same browser profile, then enable it in the
popup. GOG, IndieGala, Prime Gaming, Microsoft, and Legacy Games ask for
host access the first time they are enabled.

- Epic Games: https://www.epicgames.com/id/login?redirectUrl=https%3A%2F%2Fstore.epicgames.com%2Fen-US%2F
- Steam: https://store.steampowered.com/login/
- GOG: https://www.gog.com/en (sign in from the top right)
- IndieGala: https://www.indiegala.com/login
- Prime Gaming: https://gaming.amazon.com/home
- Amazon Luna claims: https://luna.amazon.com/claims/home
- Microsoft redeem: https://account.microsoft.com/billing/redeem
- Legacy Games: https://legacygames.com/ (sign in from the account menu)

Microsoft and Legacy Games are not claim platforms. Prime Gaming sometimes
gives a code for one of them instead of a direct claim, and Clean-FGC redeems
that code for you. No Prime Gaming, no Microsoft or Legacy Games contact.

## Install on Chrome

1. Go to the [Releases page](https://github.com/GST-4649/Clean-FGC/releases)
   and download `Clean-FGC-chrome.zip` from the Download section of the latest
   release.
2. Extract the zip into a folder you will keep, for example
   `Documents\Clean-FGC`. Chrome runs the extension from that folder, it does
   not copy it in, so do not delete, move, or rename the folder afterwards.
3. Open Chrome and go to `chrome://extensions`.
4. Turn on **Developer mode** with the toggle at the top right.
5. Click **Load unpacked** at the top left.
6. Pick the folder you extracted in step 2, the folder that contains
   `manifest.json`. Pick the folder itself, not the zip file and not a file
   inside the folder.
7. Clean-FGC shows up in the extensions list. Click the puzzle piece icon in
   the toolbar and pin it.
8. Sign in to each platform in the same Chrome profile, links above. Steam
   and Epic are on by default. Enable GOG, IndieGala, and Prime Gaming in the
   popup if you want them; each asks for site access once. First automatic
   claim runs 30 minutes after install.

Prefer a full tab over the tiny popup? Click **Open full page** next to the
Clean-FGC name in the popup header. Same content, same settings, tab sized.

Chrome may warn about developer mode extensions on startup. That is normal
for unpacked installs. Loaded this way, Clean-FGC never auto updates.

Optional check: `SHA256SUMS.txt` in the release Download section holds the SHA256
fingerprint of the zip. If you hash your download and it matches, the file
arrived exactly as published, nothing swapped or corrupted.

## Other browsers

- **Edge, Brave, Opera, Vivaldi, Arc:** same `Clean-FGC-chrome.zip`, same
  steps. Open the extensions page (`edge://extensions`, `brave://extensions`,
  `opera://extensions`), turn on Developer mode, Load unpacked, pick the
  extracted folder.
- **Firefox:** use `Clean-FGC-firefox.zip`. Extract it, open
  `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**,
  and pick `manifest.json` inside the extracted folder. Temporary means
  Firefox removes it when the browser closes. A permanent Firefox install
  needs Mozilla signing, which Clean-FGC does not have yet. Firefox for
  Android 120+ is supported by the same build once signed.

## Build from source

```sh
cd wxt-dev-wxt
npm ci
npm run compile
npm test
npm run build
```

Then load `wxt-dev-wxt/dist/chrome-mv3` with the same Load unpacked steps
above. Updating means reviewing the upstream diff, merging it here by hand,
rebuilding, and reloading.

## License

GPL-3.0, same as upstream. See `LICENSE`. Upstream credit: spin311 and the
epic-free-games-claim contributors. This copy is not affiliated with them
and sends them nothing.
