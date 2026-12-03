import test from "node:test";
import assert from "node:assert/strict";
import { isAssetPathExcluded } from "../src/plugins/ArchivePlugin.js";

const exclude = ["sites/default/files"];
const include = ["sites/default/files/css", "sites/default/files/js"];

test("isAssetPathExcluded excludes matching paths when no include paths", () => {
    assert.equal(isAssetPathExcluded("sites/default/files/image.jpg", exclude), true);
    assert.equal(isAssetPathExcluded("sites/default/files/css/a.css", exclude), true);
    assert.equal(isAssetPathExcluded("themes/custom/x.css", exclude), false);
});

test("isAssetPathExcluded lets include paths override exclusions", () => {
    assert.equal(isAssetPathExcluded("sites/default/files/css/a.css", exclude, include), false);
    assert.equal(isAssetPathExcluded("sites/default/files/js/b.js", exclude, include), false);
    assert.equal(isAssetPathExcluded("sites/default/files/styles/x.jpg", exclude, include), true);
    assert.equal(isAssetPathExcluded("sites/default/files/doc.pdf", exclude, include), true);
});

test("isAssetPathExcluded ignores leading slashes in patterns", () => {
    assert.equal(isAssetPathExcluded("sites/default/files/a.png", ["/sites/default/files"]), true);
    assert.equal(
        isAssetPathExcluded("sites/default/files/css/a.css", exclude, ["/sites/default/files/css"]),
        false,
    );
});

test("isAssetPathExcluded returns false with empty lists", () => {
    assert.equal(isAssetPathExcluded("sites/default/files/a.png", []), false);
});
