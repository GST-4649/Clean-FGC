# Clean-FGC

Clean-FGC is the **Clean Free Game Claimer**: a private, reporting-stripped
copy of [spin311/epic-free-games-claim](https://github.com/spin311/epic-free-games-claim)
at commit `0608d7393505831929d94db11e79ff458ad08ded` (version 4.2.0), kept
under our own GitHub so it never auto updates.

"Clean" means the reporting paths are removed from the code, not blocked:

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

## Build and load

```sh
cd wxt-dev-wxt
npm ci
npm run compile
npm test
npm run build
```

Load `wxt-dev-wxt/dist/chrome-mv3` as an unpacked extension:
`chrome://extensions`, enable Developer mode, "Load unpacked". Loaded this
way it never auto updates. Updating means reviewing the upstream diff,
merging it here by hand, rebuilding, and reloading.

## License

GPL-3.0, same as upstream. See `LICENSE`. Upstream credit: spin311 and the
epic-free-games-claim contributors. This copy is not affiliated with them
and sends them nothing.
