const { expect } = require("chai");
const { verifierQuantite, calculerTotal } = require("../../src/panier");

describe("Panier – verifierQuantite", () => {
  const STOCK = 12;

  it("TC01 – refuse une quantité nulle (limite basse invalide)", () => {
    // Arrange
    const quantite = 0;
    // Act & Assert
    expect(() => verifierQuantite(quantite, STOCK)).to.throw(RangeError);
  });

  it("TC02 – accepte la quantité minimale 1 (limite basse valide)", () => {
    // Arrange
    const quantite = 1;
    // Act & Assert
    expect(() => verifierQuantite(quantite, STOCK)).to.not.throw();
  });

  it("TC03 – accepte la quantité maximale 12 égale au stock (limite haute valide)", () => {
    // Arrange
    const quantite = 12;
    // Act & Assert
    expect(() => verifierQuantite(quantite, STOCK)).to.not.throw();
  });

  it("TC04 – refuse une quantité de 13 supérieure au stock (limite haute invalide)", () => {
    // Arrange
    const quantite = 13;
    // Act & Assert
    expect(() => verifierQuantite(quantite, STOCK)).to.throw(RangeError, /Stock insuffisant/);
  });
});

describe("Panier – calculerTotal", () => {
  let tajine;

  beforeEach(() => {
    // Fixture commune : 2 tajines de Safi à 250 MAD
    tajine = { price: 250, quantity: 2 };
  });

  it("applique RAMADAN20 (−20 %)", () => {
    // Act
    const total = calculerTotal([tajine], { ville: "Rabat", codes: ["RAMADAN20"] });
    // Assert : 500 × 0,8 + 35
    expect(total).to.equal(435);
  });

  it("TC05 – applique la livraison payante sous 1 000 MAD", () => {
    // Act (2 tajines = 500 MAD + 35 MAD de livraison à Rabat)
    const total = calculerTotal([tajine], { ville: "Rabat" });
    // Assert
    expect(total).to.equal(535);
  });

  it("TC06 – offre la livraison dès 1 000 MAD", () => {
    // Arrange : 4 tajines à 250 MAD = 1 000 MAD
    const panier = [{ ...tajine, quantity: 4 }];
    // Act
    const total = calculerTotal(panier, { ville: "Rabat" });
    // Assert
    expect(total).to.equal(1000);
  });

  it("TC07 – n'applique RAMADAN20 qu'une seule fois", () => {
    // Act : 2 tajines (500 MAD), Rabat, RAMADAN20 saisi deux fois
    const total = calculerTotal([tajine], { ville: "Rabat", codes: ["RAMADAN20", "RAMADAN20"] });
    // Assert : 500 x 0,8 + 35 = 435 (et non 355)
    expect(total).to.equal(435);
  });
});
