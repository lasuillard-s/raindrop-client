import type { SnapshotSerializer } from "vitest";

const NUMERIC_ID_KEYS = new Set([
  "_id",
  "id",
  "$id",
  "oid",
  "collectionId",
  "raindropRef",
  "for",
  "creatorRef",
]);

const ISO_TIMESTAMP_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

const OBJECT_ID_RE = /^[0-9a-f]{24}$/;

const YEAR_MONTH_RE = /^\d{4}-\d{2}$/;

const SHARE_LINK_UUID_RE =
  /^(https:\/\/app\.raindrop\.io\/join\/)[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const THUMBS_URL_RE =
  /^(https:\/\/up\.raindrop\.io\/(?:collection|raindrop)\/thumbs\/)(?:\d+\/)+\d+(\.[a-z0-9]+)$/i;

const FILE_LINK_URL_RE =
  /^(https:\/\/api\.raindrop\.io\/v2\/raindrop\/)\d+(\/file(?:\?.*)?)$/i;

const RENDER_FILE_URL_RE =
  /^(https:\/\/rdl\.ink\/render\/https%3A%2F%2Fup\.raindrop\.io%2Fraindrop%2Ffiles%2F)(?:\d+%2F)+([^%/?#]+)$/i;

const processedObjects = new WeakSet<object>();

function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

function isUserLikeObject(
  obj: Record<string, unknown>,
  parentKey?: string,
): boolean {
  return (
    parentKey === "creatorRef" ||
    parentKey === "user" ||
    ("fullName" in obj && "email" in obj)
  );
}

function normalizeString(
  value: string,
  key?: string,
  inUserObject = false,
): string {
  if (inUserObject && value.length > 0) {
    if (key === "email") return "<EMAIL>";
    if (key === "name" || key === "fullName") return "<NAME>";
  }

  if (ISO_TIMESTAMP_RE.test(value)) {
    return "<TIMESTAMP>";
  }

  if (key === "_id") {
    if (OBJECT_ID_RE.test(value)) return "<OBJECT_ID>";
    if (YEAR_MONTH_RE.test(value)) return "<YEAR_MONTH>";
  }

  if (SHARE_LINK_UUID_RE.test(value)) {
    return value.replace(SHARE_LINK_UUID_RE, "$1<UUID>");
  }

  if (THUMBS_URL_RE.test(value)) {
    return value.replace(THUMBS_URL_RE, "$1<ID>/<TIMESTAMP>$2");
  }

  if (FILE_LINK_URL_RE.test(value)) {
    return value.replace(FILE_LINK_URL_RE, "$1<ID>$2");
  }

  if (RENDER_FILE_URL_RE.test(value)) {
    return value.replace(RENDER_FILE_URL_RE, "$1<ID>%2F$2");
  }

  return value;
}

function normalizeNumber(
  value: number,
  key?: string,
  parent?: Record<string, unknown>,
): number | string {
  if (value <= 0) {
    return value;
  }

  if (key && NUMERIC_ID_KEYS.has(key)) {
    return "<ID>";
  }

  // Raindrop `sort` defaults to the raindrop's `_id`; collection/group `sort` is 0.
  if (key === "sort" && parent && parent._id === value) {
    return "<ID>";
  }

  return value;
}

function normalizeRecursive(
  value: unknown,
  key?: string,
  parent?: Record<string, unknown>,
  inUserObject = false,
): unknown {
  if (typeof value === "string") {
    return normalizeString(value, key, inUserObject);
  }

  if (typeof value === "number") {
    return normalizeNumber(value, key, parent);
  }

  if (Array.isArray(value)) {
    const normalized = value.map((item) => {
      if (key === "ids" && typeof item === "number" && item > 0) {
        return "<ID>";
      }
      return normalizeRecursive(item, undefined, undefined, false);
    });
    processedObjects.add(normalized);
    return normalized;
  }

  if (isPlainObject(value)) {
    const isUser = isUserLikeObject(value, key);
    const normalized: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      normalized[k] = normalizeRecursive(v, k, value, isUser);
    }
    processedObjects.add(normalized);
    return normalized;
  }

  return value;
}

export function normalizeSnapshotValue<T>(value: T): unknown {
  return normalizeRecursive(value);
}

const snapshotSerializer: SnapshotSerializer = {
  test(val) {
    return (
      (isPlainObject(val) || Array.isArray(val)) && !processedObjects.has(val)
    );
  },
  serialize(val, config, indentation, depth, refs, printer) {
    const normalized = normalizeRecursive(val);
    return printer(normalized, config, indentation, depth, refs);
  },
};

export default snapshotSerializer;
