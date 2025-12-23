// typescript/utils/getPaymentRequiredHeader.ts

/**
 * Safely extracts the PAYMENT-REQUIRED header value
 * from a headers object with unknown casing.
 */
export function getPaymentRequiredHeader(
  headers: Record<string, string | string[] | undefined>
): string | undefined {
  const candidates = [
    "payment-required",
    "PAYMENT-REQUIRED",
    "Payment-Required",
  ];

  for (const key of candidates) {
    const value = headers[key];
    if (Array.isArray(value)) {
      return value[0];
    }
    if (typeof value === "string") {
      return value;
    }
  }

  return undefined;
}
