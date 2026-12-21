# garrit.xyz

This is the repository for my personal website, built with [Hugo](https://gohugo.io).

https://garrit.xyz

## Development

Install Hugo (the version used in CI is pinned in `.github/hugo/Dockerfile`,
and Dependabot opens a pull request for each new release) and run:

```
make serve    # dev server on http://localhost:1313
make build    # production build into public/
```

No Node.js, npm or Dart Sass is needed. CSS and JavaScript are bundled by Hugo.

> The site is published with `uglyURLs`, so pages are files like `posts/foo.html`.
> GitHub Pages serves them at `/posts/foo`, which is how all links are written.
> The dev server does the same through a rewrite rule in `hugo.toml`.

## Generating posts

```
make post title="My first post"
# -> content/posts/2026-12-21-my-first-post.md
```

Posts whose file name starts with `_` are unlisted: they are published, but
don't show up in lists, feeds or the sitemap. Files in `content/ideas/` are
never published.

## Structure

```
assets/
  css/              plain CSS, bundled by css.Build (foundation → elements → components)
  js/main.js        entry point, bundled by js.Build
  js/modules/       one file per feature (snow, share, ctf, ...)
content/            Markdown content; pages may omit the title and use a "# Heading"
layouts/
  baseof.html       base template
  home.html         home page (with snow in December)
  page.html         generic pages
  posts/            blog post and blog index
  taxonomy.html     tag overview, term.html: posts per tag
  home.rss.xml      /rss.xml and /feeds/<tag>.xml
  _partials/        reusable template parts
  _markup/          Markdown render hooks
  _shortcodes/      shortcodes, e.g. {{< audio >}}
static/             files copied as-is (images, talks, beats, CTF files, ...)
lib/jurassic/       small Go server, part of the CTF
hugo.toml           site configuration, menus and parameters
```

## Features

- **RSS**: `/rss.xml` with the 10 newest posts, and one feed per tag at `/feeds/<tag>.xml`.
- **Tags**: `/tags/`, and `/tags/<tag>` for every tag. Old `/posts?tags=<tag>` links redirect.
- **Related posts**: "Continue Reading" under each post, based on shared topic tags.
- **Callouts**: quotes starting with `**Note**:`, `**Tip**:`, `**Warning**:`, `**TL;DR**:`
  (and a few more, see `layouts/_markup/render-blockquote.html`) or GitHub-style
  `> [!NOTE]` alerts are highlighted.
- **Images**: standalone images become figures; the image title is the caption:
  `![Alt text](/image.jpg "Caption")`.
- **Syntax highlighting**: for code blocks with a language, colored by `assets/css/elements/syntax.css`.
- **Block classes**: add a class below a Markdown block, e.g. `{.project-list}`.
- **Edit on GitHub**: press `.` on any page, or append `/edit` to a URL.
- **Analytics**: cookie-free [Plausible](https://plausible.io), in production builds only.
- **Snow**: on the home page in December, unless the visitor prefers reduced motion.
- **Capture the Flag**: see [/ctf](https://garrit.xyz/ctf). No spoilers here. :)
