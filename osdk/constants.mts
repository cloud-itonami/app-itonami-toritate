export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toritate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toritate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toritateaccountingaudit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToritate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toritate Accounting & Audit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B non-profit accounting and audit ontology covering on-chain ledger entries, imputed income, securities donations, external auditor engagements, financial attestations, and audit observations for" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "toritateAccountingAuditToRepositoryAnchor",
    "fromObject": "LedgerEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "toritateAccountingAuditToCanonicalParent",
    "fromObject": "LedgerEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/toritate-accounting-audit-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LedgerEntry": "entityId",
  "ImputedIncomeRecord": "entityId",
  "SecuritiesDonation": "entityId",
  "ExternalAuditorEngagement": "entityId",
  "FinancialAttestation": "entityId",
  "AuditObservation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "post-ledger-entry": {
    "objectType": "LedgerEntry",
    "primaryKey": "entityId"
  },
  "compute-imputed-income": {
    "objectType": "ImputedIncomeRecord",
    "primaryKey": "entityId"
  },
  "record-securities-donation": {
    "objectType": "SecuritiesDonation",
    "primaryKey": "entityId"
  },
  "sign-financial-attestation": {
    "objectType": "FinancialAttestation",
    "primaryKey": "entityId"
  },
  "file-audit-observation": {
    "objectType": "AuditObservation",
    "primaryKey": "entityId"
  },
  "validate-charter-gates": {
    "objectType": "SecuritiesDonation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
