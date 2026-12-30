---
name: new-parser
description: Add or fix support for an online shop in PriceWatch — a parser class in scraping/parsers/, a trimmed HTML fixture, tests and a live check. Use when the user asks to support, add or fix a shop, marketplace or site parser, or when a product URL from an unsupported shop parses badly with the generic schema.org parser.
---

# Adding a shop parser

Parsers live in `scraping/`, a framework-free package (no Django imports). Each shop is one
class registered for its domains; unknown shops fall back to `SchemaOrgParser`.

## 1. Look before writing

1. `uv run python -c "import scraping; print(scraping.registered_domains())"`: the shop may already
   be supported. Subdomains resolve to their parent (`m.prom.ua` uses the `prom.ua` parser).
2. Check robots.txt for the product path:
   `uv run python -c "from scraping import HttpFetcher; print(HttpFetcher().robots_allows('<url>'))"`.
   If it is disallowed, stop and tell the user: PriceWatch does not scrape disallowed pages.
3. Try the generic parser: `uv run python manage.py add_product <url> --check`. `SchemaOrgParser`
   already reads JSON-LD (`Product`, `ProductGroup` variants matched by URL, offer lists,
   `AggregateOffer`, `StrikethroughPrice`) and microdata. If that is enough, a thin subclass that
   sets the shop name is all you need (see `rozetka.py`).
4. Save one page to the scratchpad and find each field, in this order of preference:
   1. JSON-LD `Product` in `<script type="application/ld+json">`
   2. schema.org microdata (`itemprop="price"`, `link[itemprop="availability"]`)
   3. stable attributes: `data-*`, `data-testid`, `data-qaid`
   4. semantic tags (`h1`, `meta[property="og:image"]`)

   Never select by generated class names (`_Al-5uY1o`, `css-1x2y3z`): they change with every
   frontend release.
5. Compare the raw HTML (`requests`) with the rendered page (`PlaywrightFetcher`). If the data is
   in the raw HTML, use HTTP: it is faster and lighter. Use the browser only when the content is
   built by JavaScript for everyone. If the shop answers plain requests with 401, 403 or a
   challenge page, that is a block: stop and tell the user. Never use the browser to get around it.

## Category listings

To scan a shop's category pages, register a `ListingSpec` next to the parser
(`register_listing(domain, ListingSpec(...))` in the shop's module): CSS selectors for the card,
its link and price, plus `page_url` for server-side pagination (HTTP) or `load_more` for a
JavaScript "load more" button (browser). Check that every URL the scanner will open, including
the ones a button navigates to, is allowed by robots.txt (Rozetka's "show more" is not). Test
`parse_listing` on a trimmed fixture, and the click loop in `tests/test_browser.py`.

## 2. Write the parser

Create `scraping/parsers/<shop>.py` and import the module in `scraping/parsers/__init__.py`.
Model it on `prom.py` (JSON-LD plus one attribute) or `epicentr.py` (microdata and data-attributes).

```python
@register
class ShopParser(BaseParser):  # or SchemaOrgParser when the shop has JSON-LD
    shop_name = "Shop"
    domains = ("shop.ua",)  # without www; subdomains match automatically

    def parse_html(self, html: str, *, url: str = "") -> ParseResult:
        soup = self.make_soup(html)  # parse_only=SoupStrainer(...) for a small part of a big page
        ...
        return ParseResult(title=..., price=parse_price(...), is_available=parse_availability(...))
```

- Use the helpers in `scraping/extract.py` (`parse_price`, `parse_availability`, `clean_text`,
  `first_image`, `find_json_ld_product`) instead of new regexes.
- Raise `ParseError` when the product is not on the page (category page, removed product).
  Never return a result with an empty title.
- `price=None` is valid ("price on request"). `old_price` is dropped automatically unless it is
  higher than `price`.
- No network calls and no Django imports inside parsers: fetching is the fetcher's job.

## 3. Fixtures and tests

1. Save a trimmed copy of the real page as `tests/fixtures/html/<shop>_product.html`: only the
   elements the parser reads, with their real nesting and real class names, and a top comment
   naming the source and month. Never commit a full page.
2. Add an out-of-stock variant, and a no-discount variant when its markup differs.
3. `tests/test_parsers.py`: one test comparing the whole `ParseResult`, one for out-of-stock, and
   add the class to `test_page_without_product_raises_parse_error`.
4. `tests/test_registry.py`: a `resolve()` case for the domain.
5. `tests/test_live.py`: add the real product URL.

## 4. Verify

```
uv run pytest
uv run pytest -m live -k <domain>
uv run ruff check . && uv run ruff format --check .
uv run python manage.py add_product <url> --check
```

Report the title, price, old price and stock status from the live run.
