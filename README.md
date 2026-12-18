# Fuad Endris Portfolio

A responsive personal portfolio built with HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` in a browser, or serve this folder with a local static server. For example, from this folder run:

```powershell
py -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalize placeholders

- Add a LinkedIn URL to the links marked as LinkedIn placeholders.
- Put your CV at `assets/cv/Fuad-Endris-CV.pdf`; the Download CV button automatically enables when the file is available over a local or hosted web server. Browsers block the availability check when opening the page directly as a `file://` URL.
- Add project and certification details when they are ready.

The form validates entries in the browser and opens a prefilled email using the visitor's default mail application. It does not submit data to a server.