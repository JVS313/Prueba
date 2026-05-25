import { describe, it, expect } from "vitest";
import { toCsv } from "../lib/utils/csv";
describe("csv", ()=>{ it("serializes rows", ()=>{ expect(toCsv([{a:1,b:"x"}])).toContain("a,b"); }); });
