```mermaid
sequenceDiagram
    participant browser as Selain
    participant server as Palvelin

    Note over browser: Käyttäjä kirjoittaa muistiinpanon ja painaa Tallenna
    Note over browser: Selain estää lomakkeen oletuslähetyksen
    Note over browser: Selain lisää tekstin ja aikaleiman taulukkoon,<br/>tyhjentää kentän ja piirtää listan uudelleen
    browser->>server: POST /exampleapp/new_note_spa (JSON)
    Note over server: Palvelin tallentaa muistiinpanon
    server-->>browser: 201 Created
    Note over browser: Selain kirjaa vastauksen konsoliin lataamatta sivua uudelleen
```
