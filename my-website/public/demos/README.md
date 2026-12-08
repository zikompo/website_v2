# Project Demo Recordings

Place `.gif`, `.mp4`, or `.webm` screen recordings for your projects in this folder (for example, `sheettonotes.mp4` or `wordle.gif`), then wire them up in `app/projects/data.ts`:

```ts
demoMedia: {
  src: "/demos/sheettonotes.mp4",
  type: "video", // or "gif"
},
```

Setting `demoMedia` automatically displays the looping recording inside both the project grid tile and the detail modal, using `imageUrl` as its instant poster frame.
