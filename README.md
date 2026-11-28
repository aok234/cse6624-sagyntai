# Movie Night Website

A small, static movie-night website for the Satbayev University club. It includes a movie schedule, movie selections, contact form, saved messages page, and a film quiz page.
Name: Sagyntai Aziza Student ID: 090123 Course: CSE6624 Seed / niche number: 22  
Niche: a university film club that runs movie nights, with a schedule, a contact form and a film quiz. Watermark: CSE6624 | Sagyntai Aziza | 090123 | 22 is on every page (bottom right).

## Run the website

No package installation or build step is required.

1. Open `final.html` directly in a browser, or open the project folder in Visual Studio Code and use the Live Server extension.
2. With the included Live Server setting, the site is served on port `5501`.
3. Use the header links and side menu to move between pages.

The site uses browser `localStorage` for submitted contact messages. Messages are stored only in the current browser and are not sent to a server.

## Pages and features

- **Home (`final.html`)** — Displays the movie-night schedule and two rounds of movie options. Select one title per round; selecting it again clears the selection.
- **Contact (`contact.html`)** — Shows contact details and a form that saves submitted messages locally.
- **Messages (`messagess.html`)** — Lists saved messages and allows individual messages or all messages to be deleted.
- **Quiz (`quiz.html`)** — Contains the film quiz page layout and controls.

All pages share the same header, side navigation, movie-night imagery, and footer-style student information.

## Project files

| File | Purpose |
| --- | --- |
| `final.html` | Home page markup and movie-selection interaction |
| `contact.html` | Contact page markup and message form |
| `messagess.html` | Saved messages page markup |
| `quiz.html` | Film quiz page markup |
| `final.js` | Shared JavaScript for the side menu, spotlight effect, and local message storage/rendering |
| `final.css` | Shared colors, typography, layout, and component styles |
| `mobile.css` | Responsive layout adjustments for small screens |
| `spidey_new_bg.png` | Decorative corner image used by the pages |
| `snoopy_new_bg.png` | Decorative image shown in the side menu |
| `ticket.jpg` | Movie-night photo displayed on the pages |
| `.vscode/settings.json` | Sets the Live Server port to `5501` |
| `.vscode/tasks.json` | VS Code-generated Clang build task; not required to run the website |
| `output/` | Generated binaries and debug-symbol files; not required by the website |

## Notes

- The quiz page references `quiz.js`, but that file is not currently in the project. The quiz markup is present, but its interactive quiz behavior needs that script.
- The contact form's confirmation link points to `messages.html`, while the messages page in this project is named `messagess.html`.
- Movie-night photos include an externally hosted image, so that image requires an internet connection.
