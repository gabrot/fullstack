```mermaid
sequenceDiagram
    participant browser as Selain
    participant server as Palvelin

    browser->>server: GET /exampleapp/spa
    server-->>browser: 200 OK (HTML)
    browser->>server: GET /exampleapp/main.css
    server-->>browser: 200 OK (CSS)
    browser->>server: GET /exampleapp/spa.js
    server-->>browser: 200 OK (JavaScript)

    Note over browser: Selain suorittaa spa.js-tiedoston
    browser->>server: GET /exampleapp/data.json
    server-->>browser: 200 OK (muistiinpanot JSON-muodossa)
    Note over browser: Selain tallentaa muistiinpanot taulukkoon ja piirtää listan
```
