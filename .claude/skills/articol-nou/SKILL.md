---
name: articol-nou
description: Publică un articol nou pe pagina Gânduri (blog) a site-ului, dintr-un fișier Word din C:\Personal\ganduri și o poză din images/. Folosește-l când utilizatorul cere să adaugi / urci / postezi un articol nou.
---

# Adăugarea unui articol nou pe pagina Gânduri

Procedura stabilită la publicarea articolului „Salvatorul obosit” (04.12.2026).
Utilizatorul scrie în română; răspunde în română, scurt și clar.

## Ce îți trebuie de la utilizator

1. **Fișierul Word**: articolele sunt în `C:\Personal\ganduri\*.docx`.
   Dacă nu spune care, propune următorul nepublicat (vezi „Articole” mai jos) și cere confirmare.
2. **Poza**: în `images/`. Dacă lipsește, cere-o; nu publica fără poză.
3. **Data**: implicit data de azi, format `ZZ.LL.AAAA`.
4. **Citatul evidențiat**: alege tu o propoziție-cheie (de obicei spre final) și cere confirmare.

## Pași

1. **Citește textul din Word** (nu există Python/Node; folosește unzip + sed):
   ```bash
   D="<scratchpad>/docx"; rm -rf "$D"; mkdir -p "$D"
   cp "/c/Personal/ganduri/<nume>.docx" "$D/s.docx" && cd "$D" && unzip -o -q s.docx -d x
   sed -e 's/<\/w:p>/\n\n/g' -e 's/<w:br[^>]*>/\n/g' -e 's/<[^>]*>//g' x/word/document.xml
   ```
   Prima linie e titlul. Fiecare paragraf devine un `<p>`.
2. **Corecturi**: corectează doar greșelile evidente de tastare (ex. „spoi” → „apoi”, spațiu înainte de „?”).
   Nu schimba stilul. Semnalează utilizatorului tot ce e îndoielnic (propoziții repetate, virgule) și
   spune-i ce ai corectat, ca să corecteze și în Word.
3. **id-ul articolului**: titlul fără diacritice, cu litere mici și cratime (ex. `salvatorul-obosit`).
   Redenumește poza în `images/<id>.png` (fără spații).
4. **Timpul de citire**: numărul de cuvinte / 200, rotunjit în sus (ex. 446 cuvinte → 3 min).
5. **Pagina articolului**: copiază `articole/salvatorul-obosit.html` în `articole/<id>.html` și înlocuiește:
   `<title>`, `canonical` (`https://siminapopescu.ro/articole/<id>.html`), `meta description`
   (o frază despre ce e articolul), `data-current="<id>"`, iar în blocul `.article`: `id`, titlul,
   data + „· N min de citit”, poza (`../images/<id>.png`), paragrafele și `<div class="article-quote">`.
6. **Pagina Gânduri (`blog.html`)**: adaugă SUS (sub comentariul „Articolele: cel mai nou primul”) un bloc
   la fel ca cele existente: titlu și poză cu link spre `articole/<id>.html`, data + timp de citire,
   `<p class="article-excerpt">` cu primul paragraf (se taie singur la 3 rânduri) și
   „Citește mai departe &rarr;”. Petala dintre articole apare automat.
7. **Librărie**: adaugă un rând SUS în lista `ARTICOLE` din `js/librarie.js`.
   Apoi crește versiunea `librarie.js?v=N` în `blog.html` și în TOATE `articole/*.html`
   (altfel browserele păstrează lista veche).
8. **Sitemap**: adaugă `<url>` pentru `articole/<id>.html` (priority 0.70) și actualizează `lastmod` la `blog.html`.
9. **Verificare vizuală** cu Edge headless (singurul browser instalat):
   `"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --hide-scrollbars --user-data-dir="<scratchpad>/edge-profile" --window-size=1400,1500 --virtual-time-budget=3000 --screenshot="<scratchpad>/x.png" "file:///C:/Users/simin/work/site-mina/blog.html"`.
   Pentru telefon, Edge nu face ferestre atât de înguste: pune pagina într-un `<iframe>` de 390px într-o
   pagină din scratchpad și rulează cu `--disable-web-security --allow-file-access-from-files`.
   Uită-te la capturi (calculator + telefon, Gânduri + pagina articolului) înainte să spui că e gata.
10. **Arată-i utilizatorului** (deschide pagina cu `Start-Process`), apoi așteaptă confirmarea.
11. **Commit și push** doar când cere. Mesaj de commit în engleză, ca în istoric.
12. **Amintește-i**: push-ul NU publică site-ul. Trebuie urcate pe hosting: `blog.html`,
    `articole/<id>.html` (și celelalte `articole/*.html`, pentru lista actualizată), `js/librarie.js`,
    `images/<id>.png`, `sitemap.xml`.

## Reguli de design stabilite (nu le schimba fără să întrebi)

- „Librărie” în stânga; linia ei portocalie e la aceeași înălțime cu linia de sub introducere
  (o aliniază `js/librarie.js`). Pe telefon e pliată: „Librărie ▾”.
- Între articole: petala (`images/petala.svg`) cu câte o linie subțire de fiecare parte.
- Butonul „↑”: pe telefon e mic, transparent, apare doar la derulare în sus și stă într-o fâșie
  liberă din dreapta. **Nu trebuie să acopere textul.**
- Titlul articolului e negru, data portocalie, apoi valul portocaliu.

## Articole

Publicate (cel mai nou primul):
- `salvatorul-obosit` — Salvatorul obosit — 04.12.2026 — `salvatorul obosit.docx`
- `invizibilitate-sociala` — Invizibilitate socială — 27.11.2026 — `invizibilitate.docx`

Nepublicate încă, în `C:\Personal\ganduri`:
așteptarea în a fi ales, despre curiozitate, neputința înțeleaptă, nu vreau dar știu că am nevoie,
oameni care nu au voie să obosească, perseverența în zădărnicie, povara insuficienței, rușine,
sala de așteptare, singurătate, sunt așa cum sunt.

**După fiecare articol publicat, mută-l din „Nepublicate” în „Publicate” în acest fișier.**
