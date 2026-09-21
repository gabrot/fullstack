```mermaid
sequenceDiagram
    participant browser as Selain
    participant server as Palvelin

    Note over browser: Käyttäjä kirjoittaa muistiinpanon ja painaa Tallenna
    browser->>server: POST /exampleapp/new_note (lomakkeen tiedot)
    Note over server: Palvelin tallentaa muistiinpanon
    server-->>browser: 302 Found, Location /exampleapp/notes

    browser->>server: GET /exampleapp/notes
    server-->>browser: 200 OK (HTML)
    browser->>server: GET /exampleapp/main.css
    server-->>browser: 200 OK (CSS)
    browser->>server: GET /exampleapp/main.js
    server-->>browser: 200 OK (JavaScript)

    Note over browser: Selain suorittaa main.js-tiedoston
    browser->>server: GET /exampleapp/data.json
    server-->>browser: 200 OK (muistiinpanot JSON-muodossa)
    Note over browser: Selain piirtää päivitetyn listan
```
