---
title: Links, privacy and help
description: How to link to pages of the Wurda web app, what happens to your data, and what to do when something does not work.
---

## Link to a page

Everything you see has an address. Copy it from the browser to share it, or build it yourself:

| Address | Opens |
| --- | --- |
| `app.wurda.net/?q=wolf` | A search |
| `app.wurda.net/?lang=non&q=ulfr` | A search in another language: `non` Old Norse, `ang` Old English, `ofs` Old Frisian, `got` Gothic |
| `app.wurda.net/?q=wolf&mode=gloss` | A search in English meanings only |
| `app.wurda.net/entry/gem-pro/gastiz-1` | A word |
| `app.wurda.net/entry?letter=w` | The list for one letter |
| `app.wurda.net/inscription/dr-12` | An inscription |
| `app.wurda.net/compare?words=dagaz,hundaz` | A comparison |
| `app.wurda.net/name?first=hlewaz&second=gastiz` | A name |
| `app.wurda.net/runes?write=hundaz` | A word in runes |
| `app.wurda.net/metre?inscription=dr-12` | A metre check of an inscription |

A draft can't be shared by its address, because it exists only in your browser. Copy its runes, or export it.

## Your privacy

- All searches run in your browser. What you type is not sent anywhere.
- There are no cookies, no analytics and no account.
- Saved words, drafts and tabs are kept by your browser.
- The site is hosted by GitHub, which sees your IP address, as with every website.

## Is the data genuine?

When the app starts, it checks the signature of the dictionary and of the inscriptions. The page **About** shows the result, the versions and the checksums.

## When something does not work

**The app does not start.** It needs a current browser with WebAssembly. Some company networks and strict blockers stop it. Press **Try again**, or try another browser.

**It says that the data could not be verified.** The download was probably damaged. Reload the page. If it happens again, please tell us.

**It is slow at the start.** The first visit loads about 5 MB and checks it. Each further language is another download of 1 to 7 MB, once. Later visits are faster, because the browser keeps the files.

**Runes look like boxes in another program.** That program lacks a font with runes, for example Noto Sans Runic.

**A word has a wrong meaning or form.** The dictionary comes from English Wiktionary. You can correct the page there, and the change arrives with a later release.

**Something else is wrong.** [Report it on GitHub](https://github.com/wurdanet/wurda-web/issues). Please add the address of the page.

## Use it in a text

You may quote results. The dictionary has the licence CC BY-SA 4.0, and the inscriptions have their own. [Licences and credits](/docs/about/licences/) has the lines to copy.
