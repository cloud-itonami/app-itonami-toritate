export const REPO_FULL_NAME = "cloud-itonami/app-itonami-toritate" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-toritate-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.toritateaccountingaudit" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiToritate" as const;
export const ONTOLOGY_DISPLAY_NAME = "Toritate Accounting & Audit Ontology" as const;
export const ONTOLOGY_SUMMARY = "Tier-B non-profit accounting and audit projection ontology over on-chain financial records, covering ledger entries, imputed income, securities donations, audit observations, and external auditor enga" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "AuditObservation": "entityId",
  "ExternalAuditorEngagement": "entityId",
  "FinancialAttestation": "entityId"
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
  "file-audit-observation": {
    "objectType": "AuditObservation",
    "primaryKey": "entityId"
  },
  "sign-financial-attestation": {
    "objectType": "FinancialAttestation",
    "primaryKey": "entityId"
  },
  "validate-charter-gates": {
    "objectType": "ExternalAuditorEngagement",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
