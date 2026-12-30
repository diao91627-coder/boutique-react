import type { LignePanier } from "../types.ts";
import { formatPrix } from "../outils.ts";

type PanierProps = {
  lignes: LignePanier[];
  onRetirer: (idProduit: number) => void;
};

export function Panier({ lignes, onRetirer }: PanierProps) {
  const total = lignes.reduce(
    (somme, l) => somme + l.produit.prix * l.quantite,
    0
  );

  return (
    <aside className="panier">
      <h2>Mon panier</h2>
      {lignes.length === 0 && <p>Votre panier est vide.</p>}
      <ul>
        {lignes.map((l) => (
          <li key={l.produit.id}>
            {l.quantite} x {l.produit.nom} : {formatPrix(l.produit.prix * l.quantite)}
            <button type="button" onClick={() => onRetirer(l.produit.id)}>
              Retirer
            </button>
          </li>
        ))}
      </ul>
      <p className="total">
        Total : <strong>{formatPrix(total)}</strong>
      </p>
    </aside>
  );
}