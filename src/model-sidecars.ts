import { ANIMATION_SLOTS, DEFAULT_SPATIAL_TAP, type CustomModelEntry, type MotionMap, type SpatialTapOverride } from "./models";
import type { AssetFileGrant, PluginContext } from "./sdk";

export type ModelSidecarOverrides = Pick<CustomModelEntry, "animationMap" | "spatialTap">;
export interface ModelSidecarResult { overrides: ModelSidecarOverrides; errors: string[] }

function objectFields(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) throw new Error("内容必须是 JSON 对象");
  return value as Record<string, unknown>;
}

function parseMotionMap(value: unknown): MotionMap {
  const fields = objectFields(value);
  for (const [key, groups] of Object.entries(fields)) {
    if (!ANIMATION_SLOTS.some((slot) => slot === key)) throw new Error(`未知动画槽位：${key}`);
    if (!Array.isArray(groups) || groups.some((group) => typeof group !== "string" || !group.trim())) {
      throw new Error(`${key} 必须是动作组名称数组，名称不能为空`);
    }
  }
  return fields as MotionMap;
}

function parseSpatialTap(value: unknown): SpatialTapOverride {
  const fields = objectFields(value);
  for (const [key, coordinate] of Object.entries(fields)) {
    if (!Object.hasOwn(DEFAULT_SPATIAL_TAP, key) && key !== "armLeftMaxNx" && key !== "armRightMinNx") {
      throw new Error(`未知点击分区字段：${key}`);
    }
    if (typeof coordinate !== "number" || !Number.isFinite(coordinate) || coordinate < 0 || coordinate > 1) {
      throw new Error(`${key} 必须是 0–1 之间的有限数值`);
    }
  }
  return fields as SpatialTapOverride;
}

export async function readModelSidecars(
  assets: Pick<PluginContext["assets"], "directoryUrl">,
  grant: AssetFileGrant,
  signal?: AbortSignal,
): Promise<ModelSidecarResult> {
  const relative = grant.relativePath.replaceAll("\\", "/").replace(/^\/+/, "");
  const parent = relative.slice(0, relative.lastIndexOf("/") + 1);
  async function read<T>(name: string, parse: (value: unknown) => T): Promise<{ value?: T; error?: string }> {
    try {
      const response = await fetch(assets.directoryUrl(grant.grantId, parent + name), { signal });
      if (response.status === 404) return {};
      if (!response.ok) throw new Error(`读取失败（HTTP ${response.status}）`);
      return { value: parse(await response.json()) };
    } catch (error) {
      if (signal?.aborted) throw error;
      return { error: `${name}：${error instanceof Error ? error.message : String(error)}` };
    }
  }
  const [animation, spatial] = await Promise.all([
    read("plugin-animation-map.json", parseMotionMap),
    read("plugin-spatial-tap.json", parseSpatialTap),
  ]);
  const overrides: ModelSidecarOverrides = {};
  if (animation.value !== undefined) overrides.animationMap = animation.value;
  if (spatial.value !== undefined) overrides.spatialTap = spatial.value;
  return { overrides, errors: [animation.error, spatial.error].filter((error): error is string => error !== undefined) };
}
