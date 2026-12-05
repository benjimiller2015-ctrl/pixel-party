# Pixel Party

A static arcade with nine free games and two coin-unlocked bonus games, built with HTML, CSS, and JavaScript. No packages or build step.

Click any game card once to play the local version under games/. There are no external game destinations or backup links. Starforge retains the original copied game files.

## Coins and shop

All games award coins for new progress in the current run. The wallet is displayed on every page and links to `shop.html`, which lists reward rules and prices. Themes cost 40–80 coins; Color Echo costs 100 coins and Star Catch costs 150. Original games stay free. Unlocks are permanent within this browser's saved data, and themes can be switched freely after purchase. Game locks also apply when directly opening a bonus game's URL.

Wallet, purchases, and active theme use the `pixel-party-wallet-v1` localStorage key. They are specific to this browser and origin (including localhost port); clearing storage resets them. No account, server, or real money is involved. Blocked storage allows temporary use in the current tab and displays a saving warning. Theme colors apply to the arcade and game-page surroundings; game boards and Starforge retain their original readable colors.

Serve this folder with any static HTTP server. Relative links support static hosting and repository subpaths. Google Fonts and Material Symbols use online font services, with system fonts as fallbacks.
