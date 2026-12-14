# Bugs fixed in `js/cart.js`

Each fix is its own `Fix:` commit, made one at a time.

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|----------|--------------------|-------------------|-----|----------------|
| 1 | `getCartTotal` | Red console error `TypeError`; the header never updates | Loop used `i <= cart.length`, reading one item past the end | `i < cart.length` | AI (Claude) pointed it out; a Node check of the total failed before the fix |
| 2 | `addToCart` | A second, different product is not added | `item.id = product.id` assigns instead of compares | `===` | AI pointed it out; a check adding two products failed before the fix |
| 3 | `addToCart` | Adding the same product again does not increase the quantity | `existing.qty + 1` result was thrown away | `existing.qty += 1` | AI pointed it out; a check adding a product twice failed before the fix |
| 4 | `renderCart` | Header says 1 item after adding the same product twice | Counted different products (`cart.length`) | Add up every item's `qty` | AI pointed it out; a check of the header count failed before the fix |
| 5 | `removeFromCart` | Removing one product also removes the ones after it; an unknown id removes the last item | `splice(index)` with no count, and no check for `-1` | `if (index !== -1) cart.splice(index, 1)` | AI pointed it out; a check with 3 items and an unknown id failed before the fix |
| 6 | `removeFromCart` | Header still shows the old total after removing | The header was never redrawn | Call `renderCart()` | AI pointed it out; a check of the header after removal failed before the fix |
