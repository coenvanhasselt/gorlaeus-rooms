# Gorlaeus Rooms

Installable web app showing free rooms and room agendas in the Gorlaeus Building.
Data comes from a Google Apps Script web app (JSON route `?format=json`).

- `config.js`: set `window.ROOMS_API` to the Apps Script `/exec` URL.
- `service-worker.js`: offline support. Bump `VERSION` after changing any file.
