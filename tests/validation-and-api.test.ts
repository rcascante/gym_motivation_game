import { describe, expect, it, vi } from "vitest";
import { parseContribution, validateIdeaText } from "@/lib/validation";
import { handleContribution, type SubmitFn } from "@/lib/server/handle-contribution";

const TOKEN = "3f2b8c1e-6a4d-4f7e-9b1a-2c3d4e5f6a7b";
const valid = {
  cardId: "gi-02",
  ideaText: "  A spotter who only appears when you ask for one.  ",
  viewedCardIds: ["gi-05", "gi-02"],
  language: "en",
  submissionToken: TOKEN,
  website: "",
};

describe("validateIdeaText", () => {
  it("accepts short but meaningful ideas", () => expect(validateIdeaText("Gym buddies by mail")).toBeNull());
  it("rejects empty and whitespace", () => expect(validateIdeaText("   \n ")).toBe("empty"));
  it("rejects too little content", () => expect(validateIdeaText("?!")).toBe("too_short"));
  it("rejects @ anywhere", () => expect(validateIdeaText("reach me at me@x.com")).toBe("at_sign"));
  it("rejects over 2000 characters", () => expect(validateIdeaText("a".repeat(2001))).toBe("too_long"));
  it("accepts exactly 2000", () => expect(validateIdeaText("a".repeat(2000))).toBeNull());
});

describe("parseContribution", () => {
  it("accepts a valid body and trims the text", () => {
    const r = parseContribution(valid);
    expect(r.ok && r.value.ideaText).toBe("A spotter who only appears when you ask for one.");
  });
  it("derives the HMW from the card and always records the answered card", () => {
    const r = parseContribution({ ...valid, cardId: "gi-03", viewedCardIds: [] });
    expect(r.ok && r.value.hmwId).toBe(3); // gi-03 is autonomy
    expect(r.ok && r.value.activePromptId).toBe("gi-03");
    expect(r.ok && r.value.viewedPromptIds).toEqual(["gi-03"]);
  });
  it("ignores any HMW the client tries to send", () => {
    const r = parseContribution({ ...valid, hmwId: 3 });
    expect(r.ok && r.value.hmwId).toBe(2); // gi-02 is knowledge
  });
  it.each([
    ["unknown card", { cardId: "gi-11" }],
    ["a historical workshop card", { cardId: "card-05" }],
    ["missing card", { cardId: undefined }],
    ["unknown viewed card", { viewedCardIds: ["gi-02", "card-31"] }],
    ["viewed list not an array", { viewedCardIds: "gi-02" }],
    ["too many viewed cards", { viewedCardIds: Array(31).fill("gi-01") }],
    ["bad language", { language: "fr" }],
    ["bad token", { submissionToken: "not-a-uuid" }],
    ["text not a string", { ideaText: 42 }],
  ])("rejects %s", (_n, patch) => {
    expect(parseContribution({ ...valid, ...patch }).ok).toBe(false);
  });
  it("flags the honeypot", () => {
    const r = parseContribution({ ...valid, website: "http://spam" });
    expect(r.ok && r.honeypot).toBe(true);
  });
});

function request(body: unknown, headers: Record<string, string> = {}) {
  const raw = typeof body === "string" ? body : JSON.stringify(body);
  return {
    headers: new Headers({ host: "bc.example", origin: "https://bc.example", "content-type": "application/json", ...headers }),
    text: async () => raw,
  };
}

describe("handleContribution", () => {
  const ok: SubmitFn = async () => "created";

  it("stores a valid idea", async () => {
    const submit = vi.fn(ok);
    const res = await handleContribution(request(valid), { enabled: true, submit });
    expect(res.status).toBe(201);
    expect(submit).toHaveBeenCalledOnce();
  });

  it("is closed until enabled", async () => {
    expect((await handleContribution(request(valid), { enabled: false, submit: ok })).status).toBe(503);
  });

  it("rejects other origins and missing origin", async () => {
    expect((await handleContribution(request(valid, { origin: "https://evil.example" }), { enabled: true, submit: ok })).status).toBe(403);
    const noOrigin = request(valid);
    noOrigin.headers.delete("origin");
    expect((await handleContribution(noOrigin, { enabled: true, submit: ok })).status).toBe(403);
  });

  it("rejects non-JSON and malformed JSON", async () => {
    expect((await handleContribution(request(valid, { "content-type": "text/plain" }), { enabled: true, submit: ok })).status).toBe(415);
    expect((await handleContribution(request("{nope"), { enabled: true, submit: ok })).status).toBe(400);
  });

  it("rejects oversized bodies", async () => {
    const big = { ...valid, ideaText: "x".repeat(20000) };
    expect((await handleContribution(request(big), { enabled: true, submit: ok })).status).toBe(413);
  });

  it("rejects @ on the server with a specific error", async () => {
    const submit = vi.fn(ok);
    const res = await handleContribution(request({ ...valid, ideaText: "ping @rita" }), { enabled: true, submit });
    expect(res).toEqual({ status: 400, body: { error: "at_sign" } });
    expect(submit).not.toHaveBeenCalled();
  });

  it("stores script-like text as plain text (it is rendered inertly by React)", async () => {
    const submit = vi.fn(ok);
    await handleContribution(request({ ...valid, ideaText: "<script>alert(1)</script> nice idea" }), { enabled: true, submit });
    expect(submit.mock.calls[0][0].ideaText).toBe("<script>alert(1)</script> nice idea");
  });

  it("silently drops honeypot submissions", async () => {
    const submit = vi.fn(ok);
    const res = await handleContribution(request({ ...valid, website: "spam" }), { enabled: true, submit });
    expect(res.status).toBe(201);
    expect(submit).not.toHaveBeenCalled();
  });

  it("maps database outcomes to status codes", async () => {
    const run = (r: Awaited<ReturnType<SubmitFn>>) => handleContribution(request(valid), { enabled: true, submit: async () => r });
    expect((await run("duplicate")).status).toBe(200);
    expect((await run("conflict")).status).toBe(409);
    expect((await run("rate_limited")).status).toBe(429);
  });

  it("returns a generic error and never logs the idea when storage fails", async () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await handleContribution(request(valid), {
      enabled: true,
      submit: async () => {
        throw new Error("boom");
      },
    });
    expect(res).toEqual({ status: 500, body: { error: "server" } });
    expect(JSON.stringify(spy.mock.calls)).not.toContain("spotter");
    spy.mockRestore();
  });
});
