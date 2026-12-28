import assert from "node:assert/strict";
import test from "node:test";
import { readAutoInputDraft } from "../server/src/character-input-draft";
import {
  emptyCharacterInputDraft,
  parseCharacterInputDraft,
  serializeCharacterInputDraft,
} from "../client/src/character-input-draft";

const draft = emptyCharacterInputDraft();
draft.auto = {
  name: " テスト ",
  description: "説明文\n",
  image: { image_base64: "abc", image_mime: "image/jpeg" },
  imageUrl: "",
};
draft.manual = { ...draft.manual, name: "手動の入力" };
draft.importJson = "{}";
const raw = serializeCharacterInputDraft(draft);

test("自動作成の照合では前後の空白を除き、復帰時は元の入力と画像を保つ", () => {
  assert.deepEqual(readAutoInputDraft(raw), {
    name: "テスト", description: "説明文", imageBase64: "abc",
  });
  assert.deepEqual(parseCharacterInputDraft(raw).auto, draft.auto);
});

test("受付確認後に自動作成だけを空にしても、手動と取り込みの控えは残る", () => {
  const next = { ...parseCharacterInputDraft(raw), auto: emptyCharacterInputDraft().auto };
  const restored = parseCharacterInputDraft(serializeCharacterInputDraft(next));
  assert.deepEqual(restored.auto, emptyCharacterInputDraft().auto);
  assert.equal(restored.manual.name, "手動の入力");
  assert.equal(restored.importJson, "{}");
});

test("空または破損した控えは照合しない", () => {
  for (const value of ["", "{壊れた", "[]", "{}"]) assert.equal(readAutoInputDraft(value), null);
});
