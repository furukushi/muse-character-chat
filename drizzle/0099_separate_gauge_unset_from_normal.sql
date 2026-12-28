-- 友好度・トーンの「未設定」と「3（ふつう）」を分離する。
-- DB上の 0 を未設定、1〜5 を明示的な設定値として扱い、
-- 従来「未指定」として保存されていた 3 を 0（未設定）へ移行する。
UPDATE groups SET friendliness_level = 0 WHERE friendliness_level = 3;
--> statement-breakpoint
UPDATE groups SET tone_level = 0 WHERE tone_level = 3;
--> statement-breakpoint
UPDATE schedules SET friendliness_level = 0 WHERE friendliness_level = 3;
--> statement-breakpoint
UPDATE schedules SET tone_level = 0 WHERE tone_level = 3;
