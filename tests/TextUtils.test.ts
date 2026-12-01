import assert from "node:assert/strict";
import test from "node:test";

import { TextUtils } from "../src/utils/TextUtils.js";

test("parseHttpHeadersJson returns undefined for empty input", () => {
    assert.equal(TextUtils.parseHttpHeadersJson(undefined), undefined);
    assert.equal(TextUtils.parseHttpHeadersJson("   "), undefined);
});

test("parseHttpHeadersJson parses string header values", () => {
    assert.deepEqual(
        TextUtils.parseHttpHeadersJson(
            '{"Authorization":"Bearer test-token","X-Audit-Mode":"preview"}',
        ),
        {
            Authorization: "Bearer test-token",
            "X-Audit-Mode": "preview",
        },
    );
});

test("parseHttpHeadersJson rejects invalid JSON", () => {
    assert.throws(
        () => TextUtils.parseHttpHeadersJson("Authorization: Bearer test-token"),
        /Invalid PLAYWRIGHT_EXTRA_HTTP_HEADERS JSON/,
    );
});

test("parseHttpHeadersJson rejects non-object values", () => {
    assert.throws(
        () => TextUtils.parseHttpHeadersJson('["Authorization"]'),
        /must be a JSON object/,
    );
});

test("parseHttpHeadersJson rejects non-string header values", () => {
    assert.throws(
        () => TextUtils.parseHttpHeadersJson('{"X-Retry":3}'),
        /value for "X-Retry" must be a string/,
    );
});

test("parseSitemapSeedUrls defaults to /sitemap.xml on the start origin", () => {
    assert.deepEqual(TextUtils.parseSitemapSeedUrls(undefined, "https://example.com/fr/home"), [
        "https://example.com/sitemap.xml",
    ]);
});

test("parseSitemapSeedUrls resolves, trims and deduplicates entries", () => {
    assert.deepEqual(
        TextUtils.parseSitemapSeedUrls(
            " /sitemap-pages.xml , https://example.com/sitemap-pages.xml,https://cdn.example.com/s.xml.gz",
            "https://example.com/",
        ),
        ["https://example.com/sitemap-pages.xml", "https://cdn.example.com/s.xml.gz"],
    );
});

test("parseSitemapSeedUrls rejects non-http entries", () => {
    assert.throws(
        () =>
            TextUtils.parseSitemapSeedUrls("ftp://example.com/sitemap.xml", "https://example.com/"),
        /Invalid SITEMAP_URLS entry/,
    );
});
