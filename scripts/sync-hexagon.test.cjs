const test = require("node:test");
const assert = require("node:assert/strict");
const { merge, publicWorks } = require("./sync-hexagon.cjs");

const work = {
  identifier: "2501.00001", title: "A fixed-step method",
  links: { record: "https://hexagonmath.org/abs/2501.00001v1" },
  authors: [{ orcid: "0009-0000-6586-3171" }], publishedAt: "2025-01-01T00:00:00Z"
};
const project = slug => ({ slug, result: { paper: "A fixed–step method" } });

test("a later version replaces the original without duplicates or downgrades", () => {
  const p = project("one");
  merge([p], [work, work, { ...work, publishedAt: "2025-02-01T00:00:00Z",
    links: { record: work.links.record.slice(0,-1)+"2" } }, work]);
  merge([p], []);
  assert.deepEqual(p.hexagon, [{ id: "2501.00001v2", title: work.title, publishedAt: "2025-01-01T00:00:00.000Z" }]);
});

test("reject unpublished, unrelated and invalid links", () => {
  const p = project("one");
  for (const change of [{publishedAt:null}, {authors:[]}, {links:{record:"https://example.org"}}, {identifier:"2501.00002"}])
    merge([p], [{...work, ...change}]);
  assert.equal(p.hexagon, undefined);
});

test("ambiguous titles require a reviewed match", () => {
  const projects = [project("one"), project("two")];
  assert.deepEqual(merge(projects, [work]), [work.identifier]);
  assert.ok(projects.every(p => !p.hexagon));
  merge(projects, [work], new Map([[work.identifier, "two"]]));
  assert.equal(projects[1].hexagon.length, 1);
});

test("follow the public catalog cursor", async () => {
  const works = await publicWorks(async url => {
    const more = !new URL(url).searchParams.has("cursor");
    return {ok:true, json:async () => ({works:more ? [] : [work], page:{has_more:more,next_cursor:"next"}})};
  });
  assert.deepEqual(works, [work]);
});
