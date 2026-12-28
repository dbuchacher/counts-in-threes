# A book that counts in threes

An old Chinese tree and an old Chinese wheel, drawn again in plain English. 19 pages to flip through.

![the first page](cover.jpg)

**Read it here: https://dbuchacher.github.io/counts-in-threes/**

Turn the pages with the arrow keys, space, a click or a swipe. It is one file, `index.html`, and works offline too.

## What it is

About 2 BC Yang Xiong wrote a book, the *Tai Xuan Jing*. It counts with three kinds of line: one whole, one with a gap, one
with two gaps. They are 1, 2 and 3, and there is no zero. Four lines make a sign, so there are 81 signs, and each of them is
four and a half days of the year.

A print of 1626 shows it as a tree and as a wheel: one dark seed in the middle, then 3, then 9, then 27, then 81. Here you can

- watch the tree grow, and bend it until it is the wheel
- set the four lines yourself and see which sign comes out
- let a full wheel push the next one, from 1 to 81
- find today on the wheel of the year

## Where it comes from

- The old pictures: Harvard, by [Wikimedia Commons](https://commons.wikimedia.org/w/index.php?search=%22Harvard+drs+53162696%22), printed in 1626, public domain.
- The old text: [Chinese Wikisource](https://zh.wikisource.org/wiki/太玄經).
- The short English names of the 81 signs are the ones of the Unicode standard, three of them made shorter.
- The English of the old sentences was made by an AI, Claude, straight from the Chinese. It is a reading and not a scholar's
  translation. Where a sentence can be read in another way, the book says so.

## If you want to change it

Everything is in `parts`. This puts it together again:

```
python3 parts/build.py
```

The fonts are Noto, under the SIL Open Font License, see `parts/fonts/OFL.txt`.
