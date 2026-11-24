# Blogilista

Asenna riippuvuudet komennolla `npm ci`. Kopioi `.env.example` tiedostoksi `.env` ja aseta MongoDB-yhteysosoite `MONGODB_URI` sekä kirjautumisen salainen avain `SECRET`. Käynnistä kehityspalvelin komennolla `npm run dev`. Oletusportti on 3001.

Aja `npm test` ja `npm run lint`. Testit käynnistävät oman tilapäisen tietokannan. Ensimmäinen ajokerta voi ladata MongoDB-palvelimen.
