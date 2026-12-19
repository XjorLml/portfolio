# Fonts for the share image

`src/app/opengraph-image.tsx` draws the picture a pasted link shows. The engine
that draws it needs font files it can read from disk (TrueType, not WOFF2), so
the two faces the site uses are kept here. The pages themselves do not use
these files: they load the same faces through `next/font`.

| File | Face | Used for |
|---|---|---|
| `Nunito-ExtraBoldItalic.latin.ttf` | Nunito, weight 800, italic | the name and the headline |
| `Inter-SemiBold.latin.ttf` | Inter, weight 600 | the line under the headline |

Both are subsets. They hold printable ASCII and these characters:
`é É ñ Ñ ü ö · – — ‘ ’ “ ” … •`. A character outside that set draws as an empty
box, so if the name, the headline or the title gains one, fetch the fonts again
with it added.

## Where they came from

Google Fonts, 11 Dec 2026, from its CSS API. The request names the face, the
weight and the characters wanted, and the answer links to a TrueType file when
the request comes from a client that only reads TrueType:

```
https://fonts.googleapis.com/css2?family=Nunito:ital,wght@1,800&text=<characters>
https://fonts.googleapis.com/css2?family=Inter:wght@600&text=<characters>
```

## Licence

Both faces are under the SIL Open Font License 1.1, which allows them to be
used, subset and redistributed with the licence text. The texts are
`OFL-Nunito.txt` and `OFL-Inter.txt` in this folder.
