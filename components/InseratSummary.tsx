import { formatInseratMeta } from "@/lib/format";
import type { Inserat } from "@/lib/types";

type InseratSummaryProps = {
  inserat: Inserat;
};

export function InseratSummary({ inserat }: InseratSummaryProps) {
  return (
    <div className="lp-card">
      <h2 className="mb-1 text-xl font-bold text-lp-text">{inserat.titel}</h2>
      <p className="mb-3 text-sm text-lp-muted">{inserat.adresse}</p>
      <p className="text-sm font-medium text-lp-primary">{formatInseratMeta(inserat)}</p>
    </div>
  );
}
