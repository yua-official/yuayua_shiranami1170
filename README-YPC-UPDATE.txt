YPC OFFICIAL — complete requested update

- ypc-shared/ypc-global.css : site-wide aqua / mint / pearl visual foundation, stock lamps, exclusive labels, back-to-top button.
- ypc-shared/ypc-global.js : shared UI and stock display.
- All HTML pages load the shared CSS/JS using relative paths.
- Product prices are simulation prices and remain non-chargeable; all products are marked online-only and limited to one unit.
- Demo stock state uses localStorage (ypcDemoInventoryV2). It is shared only within the same browser profile on the same device. Cross-user/device stock synchronization requires a server-side database.
- Demo checkout marks each purchased item SOLD OUT and disables further purchase.
- The original page/game/travel content is retained; shared visual styling is layered over existing page styles.
