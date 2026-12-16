<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-toritate — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-toritate-v1`
- **Display Name**: Toritate Accounting & Audit Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `toritateAccountingAuditToRepositoryAnchor` -> `gov.RepositoryAnchor`, `toritateAccountingAuditToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `LedgerEntry` (PK: `entityId`) — An immutable on-chain financial ledger entry recording a monetary movement within the toritate accounting system.
- `ImputedIncomeRecord` (PK: `entityId`) — A record of imputed (non-cash) income computed from securities donations and other in-kind contributions under toritate valuation methodology.
- `SecuritiesDonation` (PK: `entityId`) — An on-chain record of a securities (stock) donation to the toritate non-profit entity.
- `ExternalAuditorEngagement` (PK: `entityId`) — An engagement record for an external auditor performing independent audit projections over toritate financial records.
- `FinancialAttestation` (PK: `entityId`) — A signed attestation of financial accuracy for a given reporting period, produced by an authorized actor within the toritate system.
- `AuditObservation` (PK: `entityId`) — An individual observation or finding recorded during an external audit engagement, linked to specific ledger entries or financial attestations.
