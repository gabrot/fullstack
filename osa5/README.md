# Blogilista

Kirjaudu sisään, lisää blogeja ja tykkää muiden julkaisuista. Voit poistaa omat blogisi.

## Paikallinen käyttö

1. Käynnistä [osan 4 palvelin](../osa4/blogilista/README.md) portissa 3001.
2. Jos tarvitset tunnuksen, lähetä `POST /api/users` ja anna JSON-kentät `username` ja `password`. Kummassakin on oltava vähintään kolme merkkiä.
3. Aja [käyttöliittymän kansiossa](blogilista-frontend/) `npm ci` ja `npm run dev`. Avaa Viten näyttämä osoite.

## Testit

Aja komponenttitestit komennolla `npm test` käyttöliittymän kansiossa.

Kun palvelimen ja käyttöliittymän riippuvuudet on asennettu, aja [selaintestien kansiossa](bloglist-e2e/) seuraavat komennot.

```sh
npm ci
npx playwright install chromium
npm test
```

Playwright käynnistää palvelimen ja käyttöliittymän porteissa 3303 ja 5317. Testit käyttävät tilapäistä tietokantaa.
