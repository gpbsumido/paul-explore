import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { FlagsApiError, FlagsContractError, FlagsWriteTimeoutError } from "@/lib/flags-client";
import { getFlag } from "@/lib/flags-data";
import type { Flag } from "@/types/flags";
import { forgiveUnexpectedOutput } from "@/test/unexpectedOutput";

vi.mock("@/lib/flags-client", async () => {
  const actual =
    await vi.importActual<typeof import("@/lib/flags-client")>(
      "@/lib/flags-client",
    );
  return {
    ...actual,
    fetchFlagsFromApi: vi.fn(),
    fetchAuditFromApi: vi.fn(),
    patchFlagOnApi: vi.fn(),
  };
});

vi.mock("@/lib/auth0", () => ({
  auth0: { getSession: vi.fn(), getAccessToken: vi.fn() },
}));

import {
  fetchFlagsFromApi,
  fetchAuditFromApi,
  patchFlagOnApi,
} from "@/lib/flags-client";
import { auth0 } from "@/lib/auth0";

type Session = Awaited<ReturnType<typeof auth0.getSession>>;

/** An admin: on the allowlist set below, with a provider-verified address. */
const signedIn = {
  user: {
    sub: "auth0|123",
    email: "admin@example.com",
    email_verified: true,
  },
} as Session;

/** Signed in, verified, but not on the allowlist. */
const nonAdmin = {
  user: {
    sub: "auth0|456",
    email: "someone-else@example.com",
    email_verified: true,
  },
} as Session;

function patchRequest(body: unknown, headers?: Record<string, string>) {
  return new NextRequest("http://localhost:3000/api/flags/new-checkout", {
    method: "PATCH",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
  });
}

const params = (flagKey: string) => ({ params: Promise.resolve({ flagKey }) });

beforeEach(() => {
  vi.stubEnv("FLAG_ADMIN_ALLOWED_EMAILS", "admin@example.com");
});

/** A copy of a seeded flag, so a test can bend it without touching the shared store. */
function seedFlagCopy(flagKey: string): Flag {
  const seeded = getFlag(flagKey);
  if (!seeded) throw new Error(`${flagKey} is not in the seed`);
  return structuredClone(seeded);
}

afterEach(() => {
  // reset, not just clear, so a mocked rejection from one test cannot leak into the next
  vi.resetAllMocks();
  vi.unstubAllEnvs();
});

describe("GET /api/flags", () => {
  it("falls back to the seeded fleet when the API is down", async () => {
    vi.mocked(fetchFlagsFromApi).mockRejectedValue(new Error("down"));
    const { GET } = await import("@/app/api/flags/route");

    const res = await GET();
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.flags.length).toBeGreaterThan(0);
    expect(body.environments).toContain("production");
    expect(body.source).toBe("seed");
    expect(forgiveUnexpectedOutput()).toEqual(["[flags] loadFleet fell back to the seed: down"]);
  });

  it("says the fleet is live when the API answers", async () => {
    vi.mocked(fetchFlagsFromApi).mockResolvedValue({
      flags: [],
      environments: ["production"],
    });
    const { GET } = await import("@/app/api/flags/route");

    const body = await (await GET()).json();

    expect(body.source).toBe("api");
  });
});

describe("GET /api/flags/audit", () => {
  it("falls back to the seeded audit when the API is down", async () => {
    vi.mocked(fetchAuditFromApi).mockRejectedValue(new Error("down"));
    const { GET } = await import("@/app/api/flags/audit/route");

    const res = await GET();
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.audit.length).toBeGreaterThan(0);
    expect(body.source).toBe("seed");
    expect(forgiveUnexpectedOutput()).toEqual(["[flags] loadAuditLog fell back to the seed: down"]);
  });

  it("never publishes an actor's email address", async () => {
    vi.mocked(fetchAuditFromApi).mockResolvedValue({
      audit: [
        {
          id: "audit-1",
          flagKey: "dark-mode",
          environment: "production",
          action: "disabled",
          summary: "Disabled in production",
          actor: "admin@example.com",
          timestamp: "2026-01-08T10:05:00.000Z",
        },
        {
          id: "audit-2",
          flagKey: "dark-mode",
          environment: "production",
          action: "enabled",
          summary: "Enabled in production",
          actor: "flags-service",
          timestamp: "2026-01-08T10:06:00.000Z",
        },
      ],
    });
    const { GET } = await import("@/app/api/flags/audit/route");

    const body = await (await GET()).json();

    expect(body.source).toBe("api");
    expect(body.audit[0].actor).toMatch(/^user-[0-9a-f]{8}$/);
    expect(JSON.stringify(body)).not.toContain("admin@example.com");
    // a non-address actor is a service name, nothing to hide
    expect(body.audit[1].actor).toBe("flags-service");
  });

  it("masks the seeded actors too", async () => {
    vi.mocked(fetchAuditFromApi).mockRejectedValue(new Error("down"));
    const { GET } = await import("@/app/api/flags/audit/route");

    const body = await (await GET()).json();

    expect(JSON.stringify(body)).not.toContain("@");
    expect(forgiveUnexpectedOutput()).toEqual(["[flags] loadAuditLog fell back to the seed: down"]);
  });
});

describe("POST /api/flags/evaluate", () => {
  it("evaluates the seeded fleet when the API is down", async () => {
    vi.mocked(fetchFlagsFromApi).mockRejectedValue(new Error("down"));
    const { POST } = await import("@/app/api/flags/evaluate/route");

    const req = new NextRequest("http://localhost:3000/api/flags/evaluate", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        environment: "production",
        context: { key: "user-1", attributes: {} },
      }),
    });
    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.results.length).toBeGreaterThan(0);
    expect(forgiveUnexpectedOutput()).toEqual(["[flags] loadFleet fell back to the seed: down"]);
  });

  it("evaluates the API's fleet in the environment the request names", async () => {
    const killedInProduction = seedFlagCopy("dark-mode");
    killedInProduction.environments.production.enabled = false;
    vi.mocked(fetchFlagsFromApi).mockResolvedValue({
      flags: [killedInProduction],
      environments: ["development", "staging", "production"],
    });
    const { POST } = await import("@/app/api/flags/evaluate/route");
    const evaluateIn = async (environment: string) => {
      const res = await POST(
        new NextRequest("http://localhost:3000/api/flags/evaluate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            environment,
            context: { key: "user-1", attributes: {} },
          }),
        }),
      );
      return (await res.json()).results;
    };

    expect(await evaluateIn("production")).toEqual([
      expect.objectContaining({ flagKey: "dark-mode", reason: "OFF", value: false }),
    ]);
    expect(await evaluateIn("staging")).toEqual([
      expect.objectContaining({
        flagKey: "dark-mode",
        reason: "FALLTHROUGH",
        value: true,
      }),
    ]);
  });

  it("rejects a body with no evaluation context with 400", async () => {
    const { POST } = await import("@/app/api/flags/evaluate/route");

    const res = await POST(
      new NextRequest("http://localhost:3000/api/flags/evaluate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ environment: "production" }),
      }),
    );

    expect(res.status).toBe(400);
    expect(fetchFlagsFromApi).not.toHaveBeenCalled();
  });
});

describe("PATCH /api/flags/:flagKey", () => {
  it("ignores a caller-supplied bearer token on a demo flag", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new FlagsApiError(404));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    await PATCH(
      patchRequest(
        { environment: "production", enabled: false },
        { authorization: "Bearer tok-abc" },
      ),
      params("new-checkout"),
    );

    // The forwarded token comes from the session, never from the header the
    // caller sent -- otherwise the audit trail's actor is whoever they named.
    expect(patchFlagOnApi).toHaveBeenCalledWith(
      "new-checkout",
      { environment: "production", enabled: false },
      { bearer: "server-token" },
    );
  });

  it("falls back to the seed store when the API is unreachable", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.flag.key).toBe("new-checkout");
  });

  it("says a write that ran out of time may have saved, instead of answering from the seed", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new FlagsWriteTimeoutError());
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(504);
    expect((await res.json()).error).toMatch(/may have been saved/i);
  });

  it("rejects an invalid body with 400", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(patchRequest({}), params("new-checkout"));

    expect(res.status).toBe(400);
  });

  it("blocks changing the real flag when signed out", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );
    const body = await res.json();

    expect(res.status).toBe(401);
    expect(body.error).toMatch(/sign in/i);
    // The real flag is gated before any backend write is attempted.
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("lets an admin change the real flag", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.flag.key).toBe("pocket-tcg");
  });

  it("blocks a signed-in non-admin from changing the real flag", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );
    const body = await res.json();

    expect(res.status).toBe(403);
    expect(body.error).toMatch(/site owner/i);
    // Rejected before any write is attempted.
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("blocks an admin address the provider has not verified", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue({
      user: {
        sub: "auth0|789",
        email: "admin@example.com",
        email_verified: false,
      },
    } as Session);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );

    expect(res.status).toBe(403);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("sends the server-resolved token, never a caller-supplied Authorization header", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    await PATCH(
      patchRequest(
        { environment: "production", enabled: false },
        { authorization: "Bearer forged-token" },
      ),
      params("pocket-tcg"),
    );

    // Whoever the write is attributed to must come from the verified session,
    // not from a header the caller controls.
    expect(patchFlagOnApi).toHaveBeenCalledWith(
      "pocket-tcg",
      expect.anything(),
      { bearer: "server-token" },
    );
  });

  it("locks everyone out of the real flag when no allowlist is configured", async () => {
    vi.stubEnv("FLAG_ADMIN_ALLOWED_EMAILS", "");
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );

    // Misconfiguration fails closed: unset means nobody, not everybody.
    expect(res.status).toBe(403);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("lets any signed-in user change a signed-in-tier demo flag", async () => {
    // The authed tier is the middle rung: an account, nothing more.
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(200);
  });

  it("asks a signed-in visitor whose token can't be refreshed to sign in again, instead of a 500", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockRejectedValue(new Error("refresh token expired"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(401);
    expect((await res.json()).error).toMatch(/sign in/i);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
    expect(forgiveUnexpectedOutput()).toEqual([
      "[flags PATCH] could not get an access token: Error: refresh token expired",
    ]);
  });

  it("blocks a signed-in-tier flag from someone signed out", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );
    const body = await res.json();

    expect(res.status).toBe(401);
    expect(body.error).toMatch(/sign in/i);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("uses the signed-in user's own token on an open flag, not the service token", async () => {
    // The service token exists for visitors who have no session to borrow
    // from. Preferring it over a real one would attribute the change to the
    // server in the audit log, and needlessly depend on the API accepting a
    // credential when a perfectly good user token was already in hand.
    vi.stubEnv("FLAGS_SERVICE_TOKEN", "svc-token");
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "user-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("dark-mode"),
    );

    expect(patchFlagOnApi).toHaveBeenCalledWith(
      "dark-mode",
      expect.anything(),
      { bearer: "user-token" },
    );
  });

  it("writes an open flag with the service token, so an anonymous change persists", async () => {
    // The API authorizes every write on a token, so without one an anonymous
    // change reaches only the in-memory store and springs back on the next
    // read -- the exact revert this console already got caught by once. The
    // server holds a token of its own for this tier.
    vi.stubEnv("FLAGS_SERVICE_TOKEN", "svc-token");
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("dark-mode"),
    );

    expect(res.status).toBe(200);
    expect(patchFlagOnApi).toHaveBeenCalledWith(
      "dark-mode",
      { environment: "production", enabled: false },
      { serviceToken: "svc-token" },
    );
    // Never the visitor's session -- there isn't one.
    expect(auth0.getAccessToken).not.toHaveBeenCalled();
  });

  it("still lets an open flag be changed when no service token is configured", async () => {
    // Local dev and CI have no token. The tier must not break there, so it
    // falls back to the in-memory store rather than failing the write.
    vi.stubEnv("FLAGS_SERVICE_TOKEN", "");
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("dark-mode"),
    );

    expect(res.status).toBe(200);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("never sends the service token for a flag that needs a real identity", async () => {
    // Using it above the open tier would attribute every write to the server
    // and make the allowlist pointless.
    vi.stubEnv("FLAGS_SERVICE_TOKEN", "svc-token");
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "user-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );

    expect(patchFlagOnApi).toHaveBeenCalledWith(
      "pocket-tcg",
      expect.anything(),
      { bearer: "user-token" },
    );
  });

  it("keys the tier on the flag key even when the flag is not in the local seed", async () => {
    // getFlag() only knows the seeded flags and the API serves a larger set.
    // Dropping the key here sent every API-only flag down the wrong tier --
    // priority-support is an authed flag, so a signed-out write must be
    // refused rather than treated as open.
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("priority-support"),
    );

    expect(res.status).toBe(401);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("reports an upstream rejection as a gateway error, not as 'sign in'", async () => {
    // The gate already let this caller through, so repeating "sign in" would
    // send them somewhere that cannot help.
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "user-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new FlagsApiError(401));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );
    const body = await res.json();

    expect(res.status).toBe(502);
    expect(body.error).not.toMatch(/sign in/i);
    expect(body.error).toMatch(/not accepted|rejected/i);
  });

  it("tells a signed-in non-admin they lack permission rather than sending them to a login", async () => {
    // 401 here would bounce someone who is already signed in to a login screen
    // that cannot help them.
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("pocket-tcg"),
    );
    const body = await res.json();

    expect(res.status).toBe(403);
    expect(body.error).not.toMatch(/sign in/i);
  });

  it("rejects a flag key that can't be a single path segment with 400, before any write", async () => {
    // An encoded slash decodes to `a/../b`, which would move the PATCH -- token
    // and all -- to a different upstream path. The guard runs before the
    // session read, so it never reaches patchFlagOnApi.
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("a%2F..%2Fb"),
    );
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.error).toMatch(/invalid flag key/i);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("reads the session before the body, so auth0 never sees a consumed request", async () => {
    // Reversing these throws "Response body object should not be disturbed or
    // locked" and the write 500s, which from the console is indistinguishable
    // from being rejected.
    vi.mocked(auth0.getSession).mockResolvedValue(signedIn);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const request = patchRequest({ environment: "production", enabled: false });
    vi.mocked(auth0.getSession).mockImplementation(async (req) => {
      // Whatever auth0 is handed, its body must still be readable.
      expect((req as Request).bodyUsed).toBe(false);
      return signedIn;
    });

    const res = await PATCH(request, params("pocket-tcg"));

    expect(res.status).toBe(200);
  });

  it("returns the flag the API wrote when the API answers", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    const written = seedFlagCopy("new-checkout");
    written.environments.production.enabled = false;
    vi.mocked(patchFlagOnApi).mockResolvedValue({ flag: written });
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(200);
    expect((await res.json()).flag).toEqual(written);
  });

  it("applies the change to the seed store when the API is unreachable", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new Error("ECONNREFUSED"));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "staging", enabled: false }),
      params("new-checkout"),
    );

    expect((await res.json()).flag.environments.staging.enabled).toBe(false);
  });

  it("answers 404 when the API says the flag does not exist", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(new FlagsApiError(404));
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(404);
    expect((await res.json()).error).toBe("Flag not found");
  });

  it("answers 502 instead of faking success when the API's reply is unreadable", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    vi.mocked(auth0.getAccessToken).mockResolvedValue({
      token: "server-token",
      expiresAt: Date.now() / 1000 + 3600,
      scope: "openid profile email",
    });
    vi.mocked(patchFlagOnApi).mockRejectedValue(
      new FlagsContractError(new Error("bad shape")),
    );
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("new-checkout"),
    );

    expect(res.status).toBe(502);
  });

  it("says why when a signed-out visitor changes an open flag only the API knows about", async () => {
    vi.stubEnv("FLAGS_SERVICE_TOKEN", "");
    vi.mocked(auth0.getSession).mockResolvedValue(null);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    // open by the tier map, but absent from the seed, so there is nothing to write to
    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("ai-search"),
    );

    expect(res.status).toBe(503);
    expect((await res.json()).error).toMatch(/FLAGS_SERVICE_TOKEN/);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });

  it("treats a flag nobody has classified as admin-only, not open", async () => {
    vi.mocked(auth0.getSession).mockResolvedValue(nonAdmin);
    const { PATCH } = await import("@/app/api/flags/[flagKey]/route");

    const res = await PATCH(
      patchRequest({ environment: "production", enabled: false }),
      params("brand-new-api-flag"),
    );

    expect(res.status).toBe(403);
    expect(patchFlagOnApi).not.toHaveBeenCalled();
  });
});
