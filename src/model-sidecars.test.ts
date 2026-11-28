import { afterEach, describe, expect, it, vi } from "vitest";
import { readModelSidecars } from "./model-sidecars";
import { makeContext } from "./test-context";

const grant = { grantId: "local", path: "C:/models", relativePath: "Pet/Pet.model3.json" };
const motionFile = "plugin-animation-map.json";
const spatialFile = "plugin-spatial-tap.json";

function serve(files: Record<string, unknown>) {
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    const path = url.replace("plugin://directory/local/", "");
    return Object.hasOwn(files, path) ? Response.json(files[path]) : new Response(null, { status: 404 });
  }));
}

afterEach(() => vi.unstubAllGlobals());

describe("model sidecar discovery", () => {
  it("reads only siblings of the selected entry and preserves explicit motion mappings", async () => {
    serve({
      [`Pet/${motionFile}`]: { thinking: ["Thinking"], head: ["Done"], arm: [], body: [" TapBody "] },
      [`Pet/${spatialFile}`]: { headMaxNy: 0.28, legMinNy: 0.7, armLeftMaxNx: 0.44 },
      [motionFile]: { head: ["WrongDirectory"] },
    });
    const result = await readModelSidecars(makeContext().ctx.assets, { ...grant, relativePath: "Pet\\ Pet.model3.json" });
    expect(result).toEqual({
      overrides: {
        animationMap: { thinking: ["Thinking"], head: ["Done"], arm: [], body: [" TapBody "] },
        spatialTap: { headMaxNy: 0.28, legMinNy: 0.7, armLeftMaxNx: 0.44 },
      },
      errors: [],
    });
  });

  it("accepts a root-level model and either sidecar independently", async () => {
    serve({ [spatialFile]: { headMinNx: 0, headMaxNx: 1 } });
    expect(await readModelSidecars(makeContext().ctx.assets, { ...grant, relativePath: " Pet.model.json" })).toEqual({
      overrides: { spatialTap: { headMinNx: 0, headMaxNx: 1 } }, errors: [],
    });
  });

  it("does not report missing optional files as errors", async () => {
    serve({});
    expect(await readModelSidecars(makeContext().ctx.assets, grant)).toEqual({ overrides: {}, errors: [] });
  });

  it.each([null, [], "Done", { head: "Done" }, { head: [3] }, { head: [""] }, { head: [" "] }, { working: ["Working"] }, JSON.parse('{"__proto__":[]}')])(
    "rejects malformed animation maps without discarding a valid spatial file: %j", async (invalid) => {
      serve({ [`Pet/${motionFile}`]: invalid, [`Pet/${spatialFile}`]: { legMinNy: 0.7 } });
      const result = await readModelSidecars(makeContext().ctx.assets, grant);
      expect(result.overrides).toEqual({ spatialTap: { legMinNy: 0.7 } });
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toContain(motionFile);
    },
  );

  it.each([null, [], { legMinNy: "0.7" }, { legMinNy: -0.1 }, { legMinNy: 1.1 }, { unknown: 0.5 }])(
    "rejects malformed spatial overrides: %j", async (invalid) => {
      serve({ [`Pet/${spatialFile}`]: invalid });
      const result = await readModelSidecars(makeContext().ctx.assets, grant);
      expect(result.overrides).toEqual({});
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toContain(spatialFile);
    },
  );

  it("reports invalid JSON and authorization failures separately from absent files", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: string) => url.endsWith(motionFile)
      ? new Response('{"head":')
      : new Response(null, { status: 403 })));
    const result = await readModelSidecars(makeContext().ctx.assets, grant);
    expect(result.overrides).toEqual({});
    expect(result.errors).toHaveLength(2);
    expect(result.errors[0]).toContain(motionFile);
    expect(result.errors[1]).toContain("403");
  });

  it("reports transport failures without preventing the other sidecar from importing", async () => {
    vi.stubGlobal("fetch", vi.fn(async (url: string) => {
      if (url.endsWith(motionFile)) throw new Error("asset-unavailable");
      return Response.json({ legMinNy: 0.7 });
    }));
    const result = await readModelSidecars(makeContext().ctx.assets, grant);
    expect(result.overrides).toEqual({ spatialTap: { legMinNy: 0.7 } });
    expect(result.errors[0]).toContain("asset-unavailable");
  });

  it("keeps an explicitly empty override object", async () => {
    serve({ [`Pet/${motionFile}`]: {}, [`Pet/${spatialFile}`]: {} });
    expect(await readModelSidecars(makeContext().ctx.assets, grant)).toEqual({
      overrides: { animationMap: {}, spatialTap: {} }, errors: [],
    });
  });
});
