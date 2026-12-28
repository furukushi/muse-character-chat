// キャラクターを追加ページの入力途中の控え（meta、全体で1件）。
// 中身の組み立てと検証は画面側（client/src/character-input-draft.ts）が
// 行い、サーバでは JSON 文字列のまま保持する。
export const CHARACTER_INPUT_DRAFT_META_KEY = "character_input_draft";

function parseDraftRecord(raw: string): Record<string, unknown> | null {
  if (!raw) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  return parsed as Record<string, unknown>;
}

function autoRecord(
  draft: Record<string, unknown>,
): Record<string, unknown> | null {
  return draft.auto && typeof draft.auto === "object" && !Array.isArray(draft.auto)
    ? (draft.auto as Record<string, unknown>)
    : null;
}

/** 控えの自動作成分（名前・説明・画像）。読めない場合は null。 */
export function readAutoInputDraft(raw: string): {
  name: string;
  description: string;
  imageBase64: string;
} | null {
  const draft = parseDraftRecord(raw);
  if (!draft) return null;
  const auto = autoRecord(draft);
  if (!auto) return null;
  const image =
    auto.image && typeof auto.image === "object" && !Array.isArray(auto.image)
      ? (auto.image as Record<string, unknown>)
      : null;
  return {
    name: typeof auto.name === "string" ? auto.name.trim() : "",
    description:
      typeof auto.description === "string" ? auto.description.trim() : "",
    imageBase64:
      image && typeof image.image_base64 === "string" ? image.image_base64 : "",
  };
}
