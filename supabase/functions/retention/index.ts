// retention: deletes closed-case chats and old evidence files. Run once a day by pg_cron (see README).
import { createClient } from "npm:@supabase/supabase-js@2";

const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

Deno.serve(async (req) => {
  // Only the scheduled job knows this secret.
  if (req.headers.get("x-cron-secret") !== Deno.env.get("CRON_SECRET")) return new Response("Forbidden", { status: 403 });
  const chatDays = Number(Deno.env.get("CHAT_RETENTION_DAYS") ?? 90);
  const evidenceDays = Number(Deno.env.get("EVIDENCE_RETENTION_DAYS") ?? 30);
  const { data, error } = await db.rpc("retention_due", { chat_days: chatDays, evidence_days: evidenceDays });
  if (error) return new Response(error.message, { status: 500 });
  const chats = (data ?? []).filter((r: { kind: string }) => r.kind === "chat").map((r: { ref: string }) => r.ref);
  const files = (data ?? []).filter((r: { kind: string }) => r.kind === "evidence").map((r: { ref: string }) => r.ref);
  if (chats.length) await db.from("case_messages").delete().in("case_id", chats);
  if (files.length) {
    const { error: rmErr } = await db.storage.from("evidence").remove(files);
    if (rmErr) return new Response(rmErr.message, { status: 500 });
    await db.from("evidence").delete().in("storage_path", files);
  }
  return new Response(JSON.stringify({ chats: chats.length, files: files.length }), { headers: { "Content-Type": "application/json" } });
});
