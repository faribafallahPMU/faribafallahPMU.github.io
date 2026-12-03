# Carousel photos · Photos des carrousels

One folder per service. Inside, the photos are named **1.jpg, 2.jpg, 3.jpg …** and the website shows them in that
order, from 1 up. That is the whole rule.

- **Add a photo**: upload it into the right folder with the next number (if 7.jpg is the last one, name it 8.jpg).
- **Replace a photo**: upload a new file with the same name; it replaces the old one.
- **Remove a photo**: delete the file. Missing numbers are fine (1, 2, 4 still shows three photos); the page only
  stops looking after four empty numbers in a row.
- **Change the order**: rename the files so the numbers follow the order you want.
- Only `.jpg` files, lowercase, numbers only, no spaces. A folder with no photos simply shows no carousel.
- **Format**: every photo is shown in the same 4:5 portrait frame (like an Instagram portrait post), cropped from the
  centre, so portrait, square and landscape photos all work. Best result: a 4:5 portrait photo with no text on it.
- From an iPhone, share the photo as JPEG (a `.HEIC` file is not shown).
- `list.json` is written by Claude when photos are published; never edit it. If you add a photo yourself on GitHub, keep the
  numbering going (the next number) and it appears anyway.
- Photos appear on the site a minute or two after the upload.

| Folder | Service |
|---|---|
| `lip-blush` | Lip blush |
| `microblading` | Microblading |
| `nanoblading` | Nanoblading |
| `cover-up` | Brow cover-up (before on top, after below) |
| `powder-brows` | Powder brows |
| `lamination` | Brow lamination & shaping |
| `lash-line-upper` | Lash line, upper (its photos show the label "Upper lash line") |
| `lash-line-lower` | Lash line, lower (label "Lower lash line") |
| `lash-line-both` | Lash line, upper and lower on the same eye (label "Upper & lower") |
| `lash-lift` | Lash lift |
| `beauty-spot` | Beauty spot |

---

Un dossier par service. Dedans, les photos s'appellent **1.jpg, 2.jpg, 3.jpg …** et le site les affiche dans cet ordre.
Pour ajouter une photo : mets-la dans le bon dossier avec le numéro suivant. Pour la remplacer : même nom.
Pour la retirer : supprime le fichier. Seulement des `.jpg`, en minuscules, sans espaces. Toutes les photos sont
affichées dans le même cadre portrait 4:5 (recadrage au centre) : l'idéal est une photo portrait 4:5 sans texte dessus. Les changements sont en
ligne une ou deux minutes après.
