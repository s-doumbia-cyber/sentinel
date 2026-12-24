import { describe, expect, it } from "vitest";
import { isoDateTimeSchema } from "../src/datetime.js";

describe("isoDateTimeSchema", () => {
  it("accepts a zone with or without seconds, as DHCP and VPN exports write them", () => {
    for (const v of ["2026-07-17T10:00:00Z", "2026-07-17T10:00Z", "2026-07-17T10:00+05:30", "2026-07-17T10:00:00.123Z"]) expect(isoDateTimeSchema.safeParse(v).success, v).toBe(true);
  });

  it("rejects a missing zone, a bare date and impossible dates", () => {
    for (const v of ["2026-07-17T10:00:00", "2026-07-17", "2026-02-30T10:00:00Z", ""]) expect(isoDateTimeSchema.safeParse(v).success, v).toBe(false);
  });
});
