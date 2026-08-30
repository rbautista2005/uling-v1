# Photos

Drop JPGs in here using these exact filenames. Any file that is missing
renders as a labelled charcoal placeholder instead — nothing breaks, so
you can add them one at a time.

| File | Where it appears | Shoot for | Suggested subject |
|---|---|---|---|
| `strip-01.jpg` | Hero strip, left (widest) | ~3:2 landscape | photo #1|
| `strip-02.jpg` | Hero strip, centre | ~3:4 portrait | photo #2 |
| `strip-03.jpg` | Hero strip, right | ~3:4 portrait | photo #3 |
| `grid-01.jpg` | Photo grid, tall left cell | ~3:4 portrait | interior photo |
| `grid-02.jpg` | Photo grid | ~4:3 landscape | drink photo |
| `grid-03.jpg` | Photo grid | ~4:3 landscape | drink photo |
| `grid-04.jpg` | Photo grid | ~4:3 landscape | drink photo |
| `grid-05.jpg` | Photo grid | ~4:3 landscape | drink photo |
| `grid-06.jpg` | Photo grid, wide bottom cell | ~16:9 landscape | drink photo |
| `og.jpg` | Link previews only | 1200×630 exactly |  |

Export at roughly 1600px on the long edge, quality 80. Everything is
`object-fit: cover`, so keep the subject near the centre — the crop
changes with the viewport.

When you swap a photo in, update its `alt` text in `index.html`. The
alt should describe what is in the frame for someone who cannot see it.
