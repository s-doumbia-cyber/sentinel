import { z } from "zod";

/** ISO 8601 date and time with a zone. Seconds are optional: DHCP and VPN exports often omit them, and zod 4 alone would reject those rows. */
export const isoDateTimeSchema = z.union([z.iso.datetime({ offset: true }), z.iso.datetime({ offset: true, precision: -1 })], { error: "Invalid datetime" });
