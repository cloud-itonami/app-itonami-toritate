import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-toritate under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "A single immutable financial record on the on-chain ledger, representing a debit or credit posting within the toritate accounting system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entryId: str(),
    postedAt: ts(),
    amountYen: dbl(),
    debitAccount: str(),
    creditAccount: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImputedIncomeRecord = defineObject({
  apiName: "ImputedIncomeRecord",
  displayName: "Imputed Income Record",
  pluralDisplayName: "Imputed Income Records",
  description: "A calculated imputed income entry derived from non-cash benefits or in-kind contributions, computed via the toritate imputed-income method.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    computedAt: ts(),
    estimatedValueYen: dbl(),
    sourceMethod: str(),
    requiresAttestation: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecuritiesDonation = defineObject({
  apiName: "SecuritiesDonation",
  displayName: "Securities Donation",
  pluralDisplayName: "Securities Donations",
  description: "A record of a donated securities gift processed through the toritate securities-donation method, tracking valuation and ledger linkage.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    donationId: str(),
    receivedAt: ts(),
    fairMarketValueYen: dbl(),
    retailEquivValueYen: dbl(),
    donorAnonymized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditObservation = defineObject({
  apiName: "AuditObservation",
  displayName: "Audit Observation",
  pluralDisplayName: "Audit Observations",
  description: "A finding or observation recorded during an audit engagement, conforming to the toritate audit-observation wire contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationId: str(),
    observedAt: ts(),
    severityLevel: int(),
    findingDescription: str(),
    remediationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalAuditorEngagement = defineObject({
  apiName: "ExternalAuditorEngagement",
  displayName: "External Auditor Engagement",
  pluralDisplayName: "External Auditor Engagements",
  description: "A formal engagement record for an external auditor conducting a Tier-B audit of the toritate accounting system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementId: str(),
    startedAt: ts(),
    endedAt: ts(),
    engagementScope: str(),
    charterGatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialAttestation = defineObject({
  apiName: "FinancialAttestation",
  displayName: "Financial Attestation",
  pluralDisplayName: "Financial Attestations",
  description: "A signed attestation confirming the accuracy of financial records for a given reporting period, conforming to the toritate financial-attestation contract.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationId: str(),
    signedAt: ts(),
    reportingPeriodStart: ts(),
    reportingPeriodEnd: ts(),
    attestationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLedgerEntryHasImputedIncome = defineLink({
  apiName: "ledgerEntryHasImputedIncome",
  one: {
    object: objLedgerEntry,
    metadata: {
      apiName: "imputedIncomeRecords",
      displayName: "imputedIncomeRecords",
      pluralDisplayName: "imputedIncomeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objImputedIncomeRecord,
    metadata: {
      apiName: "sourceLedgerEntry",
      displayName: "sourceLedgerEntry",
      pluralDisplayName: "sourceLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSecuritiesDonationPostsToLedger = defineLink({
  apiName: "securitiesDonationPostsToLedger",
  one: {
    object: objSecuritiesDonation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "donatingSecurities",
      displayName: "donatingSecurities",
      pluralDisplayName: "donatingSecurities",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditEngagementProducesObservation = defineLink({
  apiName: "auditEngagementProducesObservation",
  one: {
    object: objExternalAuditorEngagement,
    metadata: {
      apiName: "auditObservations",
      displayName: "auditObservations",
      pluralDisplayName: "auditObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditObservation,
    metadata: {
      apiName: "engagingEngagement",
      displayName: "engagingEngagement",
      pluralDisplayName: "engagingEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditObservationTriggersAttestation = defineLink({
  apiName: "auditObservationTriggersAttestation",
  one: {
    object: objAuditObservation,
    metadata: {
      apiName: "financialAttestations",
      displayName: "financialAttestations",
      pluralDisplayName: "financialAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialAttestation,
    metadata: {
      apiName: "triggeringObservation",
      displayName: "triggeringObservation",
      pluralDisplayName: "triggeringObservation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkImputedIncomeRequiresAttestation = defineLink({
  apiName: "imputedIncomeRequiresAttestation",
  one: {
    object: objImputedIncomeRecord,
    metadata: {
      apiName: "financialAttestations",
      displayName: "financialAttestations",
      pluralDisplayName: "financialAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFinancialAttestation,
    metadata: {
      apiName: "requiringRecord",
      displayName: "requiringRecord",
      pluralDisplayName: "requiringRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionPostLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "post-ledger-entry",
  displayName: "Post Ledger Entry",
  description: "Posts a new immutable debit/credit entry to the on-chain ledger, validating that the entry conforms to the toritate ledger-entry wire contract.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entryId: reqStr(),
    postedAt: reqTs(),
    amountYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeImputedIncome = defineCreateObjectAction({
  objectType: objImputedIncomeRecord,
  apiName: "compute-imputed-income",
  displayName: "Compute Imputed Income",
  description: "Runs the toritate imputed-income method to calculate an estimated non-cash benefit value and flags whether attestation is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    computedAt: reqTs(),
    estimatedValueYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSecuritiesDonation = defineCreateObjectAction({
  objectType: objSecuritiesDonation,
  apiName: "record-securities-donation",
  displayName: "Record Securities Donation",
  description: "Registers a donated securities gift, computes fair market and retail-equivalent valuations, and ensures donor PII is excluded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    donationId: reqStr(),
    receivedAt: reqTs(),
    fairMarketValueYen: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileAuditObservation = defineCreateObjectAction({
  objectType: objAuditObservation,
  apiName: "file-audit-observation",
  displayName: "File Audit Observation",
  description: "Records a new audit finding with severity classification and determines whether remediation is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationId: reqStr(),
    observedAt: reqTs(),
    severityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSignFinancialAttestation = defineCreateObjectAction({
  objectType: objFinancialAttestation,
  apiName: "sign-financial-attestation",
  displayName: "Sign Financial Attestation",
  description: "Signs a financial attestation for a reporting period, transitioning its status from draft to signed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationId: reqStr(),
    signedAt: reqTs(),
    reportingPeriodStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCharterGates = defineCreateObjectAction({
  objectType: objExternalAuditorEngagement,
  apiName: "validate-charter-gates",
  displayName: "Validate Charter Gates",
  description: "Runs the toritate charter gate tests to verify that an auditor engagement meets Tier-B governance requirements before proceeding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementId: reqStr(),
    startedAt: reqTs(),
    endedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
