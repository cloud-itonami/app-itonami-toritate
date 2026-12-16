import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLedgerEntry = defineObject({
  apiName: "LedgerEntry",
  displayName: "Ledger Entry",
  pluralDisplayName: "Ledger Entrys",
  description: "An immutable on-chain financial ledger entry recording a monetary movement within the toritate accounting system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entrySequence: int(),
    amountYen: dbl(),
    currencyCode: str(),
    postingDate: ts(),
    isReversed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objImputedIncomeRecord = defineObject({
  apiName: "ImputedIncomeRecord",
  displayName: "Imputed Income Record",
  pluralDisplayName: "Imputed Income Records",
  description: "A record of imputed (non-cash) income computed from securities donations and other in-kind contributions under toritate valuation methodology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    donationId: str(),
    imputedAmountYen: dbl(),
    valuationMethod: str(),
    computationTimestamp: ts(),
    isFinalized: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSecuritiesDonation = defineObject({
  apiName: "SecuritiesDonation",
  displayName: "Securities Donation",
  pluralDisplayName: "Securities Donations",
  description: "An on-chain record of a securities (stock) donation to the toritate non-profit entity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tickerSymbol: str(),
    shareCount: int(),
    donationDate: ts(),
    donorDid: str(),
    isCharterCompliant: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExternalAuditorEngagement = defineObject({
  apiName: "ExternalAuditorEngagement",
  displayName: "External Auditor Engagement",
  pluralDisplayName: "External Auditor Engagements",
  description: "An engagement record for an external auditor performing independent audit projections over toritate financial records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditorFirmName: str(),
    engagementStart: ts(),
    engagementEnd: ts(),
    auditScope: str(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFinancialAttestation = defineObject({
  apiName: "FinancialAttestation",
  displayName: "Financial Attestation",
  pluralDisplayName: "Financial Attestations",
  description: "A signed attestation of financial accuracy for a given reporting period, produced by an authorized actor within the toritate system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    reportingPeriod: str(),
    signedAt: ts(),
    signerDid: str(),
    attestationDigest: str(),
    isRevoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditObservation = defineObject({
  apiName: "AuditObservation",
  displayName: "Audit Observation",
  pluralDisplayName: "Audit Observations",
  description: "An individual observation or finding recorded during an external audit engagement, linked to specific ledger entries or financial attestations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observationText: str(),
    severityLevel: str(),
    observedAt: ts(),
    isResolved: bool(),
    relatedLedgerEntryId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDonationToImputedIncome = defineLink({
  apiName: "donationToImputedIncome",
  one: {
    object: objSecuritiesDonation,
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
      apiName: "sourceDonation",
      displayName: "sourceDonation",
      pluralDisplayName: "sourceDonation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementToAuditObservation = defineLink({
  apiName: "engagementToAuditObservation",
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
      apiName: "parentEngagement",
      displayName: "parentEngagement",
      pluralDisplayName: "parentEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLedgerEntryToAuditObservation = defineLink({
  apiName: "ledgerEntryToAuditObservation",
  one: {
    object: objLedgerEntry,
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
      apiName: "sourceLedgerEntry",
      displayName: "sourceLedgerEntry",
      pluralDisplayName: "sourceLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementToFinancialAttestation = defineLink({
  apiName: "engagementToFinancialAttestation",
  one: {
    object: objExternalAuditorEngagement,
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
      apiName: "parentEngagement",
      displayName: "parentEngagement",
      pluralDisplayName: "parentEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDonationToLedgerEntry = defineLink({
  apiName: "donationToLedgerEntry",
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
      apiName: "sourceDonation",
      displayName: "sourceDonation",
      pluralDisplayName: "sourceDonation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "toritateAccountingAuditToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "toritateAccountingAuditGovernedRecords",
      displayName: "toritateAccountingAuditGovernedRecords",
      pluralDisplayName: "toritateAccountingAuditGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "toritateAccountingAuditToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "toritateAccountingAuditDomainItems",
      displayName: "toritateAccountingAuditDomainItems",
      pluralDisplayName: "toritateAccountingAuditDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLedgerEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPostLedgerEntry = defineCreateObjectAction({
  objectType: objLedgerEntry,
  apiName: "post-ledger-entry",
  displayName: "Post Ledger Entry",
  description: "Creates a new immutable ledger entry with validation digest binding and egress-permitted check.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entrySequence: reqInt(),
    amountYen: reqDbl(),
    currencyCode: reqStr(),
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
  description: "Computes imputed income from a securities donation using the retail-equivalent valuation method.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    donationId: reqStr(),
    imputedAmountYen: reqDbl(),
    valuationMethod: reqStr(),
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
  description: "Records an incoming securities donation and validates charter gate compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tickerSymbol: reqStr(),
    shareCount: reqInt(),
    donationDate: reqTs(),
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
  description: "Creates a signed financial attestation for a reporting period with DID-based signer verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    reportingPeriod: reqStr(),
    signedAt: reqTs(),
    signerDid: reqStr(),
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
  description: "Files a new audit observation against an active external auditor engagement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    observationText: reqStr(),
    severityLevel: reqStr(),
    observedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateCharterGates = defineCreateObjectAction({
  objectType: objSecuritiesDonation,
  apiName: "validate-charter-gates",
  displayName: "Validate Charter Gates",
  description: "Runs charter gate validation on a securities donation to confirm compliance with toritate governance rules.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tickerSymbol: reqStr(),
    shareCount: reqInt(),
    donationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
