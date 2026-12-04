import { splitFamilyName } from "./person-name";

describe("splitFamilyName", () => {
  it("separates the given names from the family name, the last word", () => {
    expect(splitFamilyName("Ansovielo Christopher SOMDA")).toEqual({ givenNames: "Ansovielo Christopher", familyName: "SOMDA" });
  });

  it("treats a single word as the family name", () => {
    expect(splitFamilyName("Plato")).toEqual({ givenNames: "", familyName: "Plato" });
  });
});
