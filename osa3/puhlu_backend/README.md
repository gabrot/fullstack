# Puhelinluettelo

Aja komennot kansiossa `osa3/puhlu_backend`. Asenna paketit komennolla `npm ci` ja käyttöliittymän paketit komennolla `npm --prefix ../../osa2/puhelinluettelo ci`.

## Paikallinen käyttö

Kopioi `.env.example` tiedostoksi `.env` ja aseta `MONGODB_URI`. Paikallisesti käynnissä olevalle MongoDB:lle sopii esimerkiksi `mongodb://127.0.0.1:27017/puhelinluettelo`. Pidä yhteysosoite ja tunnukset pois versionhallinnasta.

Aja `npm run build:ui` ja sitten `npm start`. Avaa [puhelinluettelo](http://localhost:3001/) tai [tietosivu](http://localhost:3001/info). Kooste syntyy palvelimen dist-kansioon. Tee uusi kooste käyttöliittymämuutosten jälkeen.

Kehitystilassa voit ajaa palvelimen komennolla `npm run dev` ja toisessa terminaalissa käyttöliittymän komennolla `npm --prefix ../../osa2/puhelinluettelo run dev`. Kehitystilan loki näyttää lisättyjen henkilöiden nimet ja numerot, joten käytä siinä harjoitusdataa.

## Komentorivi

Tehtävän 3.12 komento `node mongo.js salasana` listaa henkilöt ja `node mongo.js salasana Anna 040-1234556` lisää henkilön. Käytä yhteysosoitteen salasanan kohdalla merkkijonoa `<password>`, jos haluat antaa salasanan komentoriviltä. Paikallinen tunnukseton osoite ei käytä salasanaa. Käytä silloin ensimmäisenä parametrina esimerkiksi sanaa `local`. Komentoriviparametrit voivat jäädä komentohistoriaan.

## Testaus

`npm test` käynnistää erillisen tilapäisen MongoDB:n. Ensimmäinen ajo voi ladata tietokantapalvelimen. `npm run lint` tarkistaa lähdekoodin.

Rajapinta tukee listan hakua ja lisäystä polussa `/api/persons`. Yksittäistä henkilöä voi hakea ja poistaa sekä päivittää tämän numeron polussa `/api/persons/:id`. Nimen vähimmäispituus on kolme merkkiä. Numerossa on oltava vähintään kahdeksan merkkiä ja yksi väliviiva kahden tai kolmen ensimmäisen numeron jälkeen.
