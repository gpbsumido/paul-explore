import { describe, it, expect } from "vitest";
import {
  estimatePrintCost,
  formatCad,
  PRINT_PRICES_CAD,
  taxOn,
  taxRateFor,
  withTax,
} from "./pricing";
import { FRAME_SIZES } from "./frames";

describe("estimatePrintCost", () => {
  it("costs nothing for an empty wall", () => {
    expect(estimatePrintCost([])).toEqual({
      total: 0,
      priced: 0,
      unpriced: [],
    });
  });

  it("adds up the listed price of every photo", () => {
    const estimate = estimatePrintCost(["8x10", "11x14"]);
    expect(estimate.total).toBeCloseTo(5.49 + 11.69, 2);
    expect(estimate.priced).toBe(2);
  });

  it("charges per copy when the same size appears more than once", () => {
    expect(estimatePrintCost(["8x10", "8x10", "8x10"]).total).toBeCloseTo(
      16.47,
      2,
    );
  });

  it("keeps the total to whole cents instead of carrying float drift", () => {
    // 0.14 three times is 0.42000000000000004 in plain float addition.
    expect(estimatePrintCost(["4x6", "4x6", "4x6"]).total).toBe(0.42);
  });

  it("reports sizes it has no price for instead of guessing", () => {
    const estimate = estimatePrintCost(["8x10", "99x99"]);
    expect(estimate.total).toBeCloseTo(5.49, 2);
    expect(estimate.priced).toBe(1);
    expect(estimate.unpriced).toEqual(["99x99"]);
  });

  it("lists an unknown size once even if it repeats", () => {
    expect(estimatePrintCost(["99x99", "99x99"]).unpriced).toEqual(["99x99"]);
  });

  it("has a price for every frame size the app offers", () => {
    for (const size of FRAME_SIZES) {
      expect(PRINT_PRICES_CAD[size.id]).toBeTypeOf("number");
    }
  });
});

describe("formatCad", () => {
  it("always shows cents", () => {
    expect(formatCad(5)).toBe("$5.00");
    expect(formatCad(17.183)).toBe("$17.18");
  });
});

describe("taxRateFor", () => {
  it("knows the combined rate for a Canadian province", () => {
    expect(
      taxRateFor({ country: "Canada", regionName: "Ontario" }).rate,
    ).toBeCloseTo(0.13, 5);
    expect(
      taxRateFor({ country: "Canada", regionName: "Alberta" }).rate,
    ).toBeCloseTo(0.05, 5);
    expect(
      taxRateFor({ country: "Canada", regionName: "Quebec" }).rate,
    ).toBeCloseTo(0.14975, 5);
  });

  it("is case and whitespace tolerant", () => {
    expect(
      taxRateFor({ country: "canada", regionName: "  british columbia " }).rate,
    ).toBeCloseTo(0.12, 5);
  });

  it("accepts the two-letter country code and the accented Québec", () => {
    expect(taxRateFor({ country: "CA", regionName: "Ontario" }).rate).toBe(
      0.13,
    );
    expect(taxRateFor({ country: "Canada", regionName: "Québec" }).rate).toBe(
      0.14975,
    );
  });

  it("has no rate outside Canada, since the vendor is Canadian", () => {
    expect(
      taxRateFor({ country: "United States", regionName: "New York" }).rate,
    ).toBeNull();
  });

  it("has no rate when the location is unknown", () => {
    expect(taxRateFor(null).rate).toBeNull();
    expect(taxRateFor({ country: "Canada", regionName: null }).rate).toBeNull();
  });

  it("keeps the region name even when it has no known rate", () => {
    expect(taxRateFor({ country: "Canada", regionName: "Atlantis" })).toEqual({
      rate: null,
      region: "Atlantis",
    });
  });
});

describe("withTax", () => {
  it("adds the rate and rounds to cents", () => {
    expect(withTax(100, 0.13)).toBe(113);
    expect(withTax(17.18, 0.13)).toBe(19.41);
  });

  it("is the subtotal plus the tax line, so the receipt adds up", () => {
    // $1.50 in Ontario: 19.5 cents of tax rounds up to $0.20, so $1.70.
    expect(taxOn(1.5, 0.13)).toBe(0.2);
    expect(withTax(1.5, 0.13)).toBe(1.7);

    const rates = [0.05, 0.11, 0.12, 0.13, 0.14, 0.14975, 0.15];
    for (let c = 1; c <= 20_000; c++) {
      const subtotal = c / 100;
      for (const rate of rates) {
        const tax = taxOn(subtotal, rate);
        expect(Math.round(withTax(subtotal, rate) * 100)).toBe(
          c + Math.round(tax * 100),
        );
      }
    }
  });
});
