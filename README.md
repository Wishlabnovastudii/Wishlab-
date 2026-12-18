# WishLab

> If anything were possible, what would you wish for?

WishLab is a single-page demo for writing down a wish and saving it in your browser. No account or build step is required.

## Make a wish

1. Choose English, Russian, Spanish, or Chinese.
2. Pick Nova, Atlas, Luna, or Echo to change the symbol above the prompt.
3. Enter a wish and select **Make a wish**. A confirmation appears when the browser saves it.

## Run locally

With Git and Python 3 installed, run the following commands.

```sh
git clone https://github.com/Wishlabnovastudii/Wishlab-.git
cd Wishlab-
python3 -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in your browser. Press Ctrl+C in the terminal to stop the server.

## Storage and privacy

WishLab saves each wish in a JSON array under the `wishes` key in localStorage. Wishes stay in the current browser profile for that site and never go to a server.

The demo has no history screen. To inspect saved wishes, open the browser developer tools and find the current site under Local Storage.

**Clearing site data deletes saved wishes.** Keep a separate copy of anything you want to preserve.

## Development

All HTML, CSS, and JavaScript live in index.html. Edit the `t` object for translations, `update()` for language switching, and `save()` for browser storage.
How to add it to GitHub
1. Open your WishLab repository.
2. Click Add file → Create new file.
3. Enter README.md as the filename.
4. Paste the content above.
5. Click Commit changes.
6. Select Commit directly to the main branch and confirm.
GitHub will automatically display your README on the repository homepage.
