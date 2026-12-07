const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande - paiement simule (stub)", () => {
  let lignes;

  beforeEach(() => {
    // Fixture : 2 tajines de Safi a 250 MAD (500 MAD + 35 MAD Rabat = 535 MAD)
    lignes = [{ price: 250, quantity: 2 }];
  });

  it("passe la commande si le paiement est accepte", async () => {
    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({ ok: true, id: "TX-42" }),
    };

    // Act
    const cmd = await passerCommande(lignes, { ville: "Rabat" }, paiement);

    // Assert
    expect(cmd.statut).to.equal("PAYEE");
    expect(cmd.transaction).to.equal("TX-42");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });

  it("refuse la commande si le paiement est refuse", async () => {
    // Arrange
    const paiement = {
      debiter: sinon.stub().resolves({ ok: false }),
    };

    // Act
    const cmd = await passerCommande(lignes, { ville: "Rabat" }, paiement);

    // Assert
    expect(cmd.statut).to.equal("REFUSEE");
    expect(paiement.debiter.calledOnceWith(535)).to.be.true;
  });
});