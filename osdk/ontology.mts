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

export const objKouzaAccount = defineObject({
  apiName: "KouzaAccount",
  displayName: "Kouza Account",
  pluralDisplayName: "Kouza Accounts",
  description: "A read-only aggregation face for an external financial account (bank, securities, card, custody) linked to an institution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    accountLabel: str(),
    institutionType: str(),
    balanceSnapshot: dbl(),
    syncedAt: ts(),
    readOnlyEnforced: bool(),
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

export const objKouzaInstitution = defineObject({
  apiName: "KouzaInstitution",
  displayName: "Kouza Institution",
  pluralDisplayName: "Kouza Institutions",
  description: "An external financial institution (bank, securities firm, card issuer, custodian) that issues accounts and statements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    institutionName: str(),
    institutionType: str(),
    connectionActive: bool(),
    lastConnectionCheck: ts(),
    guardrailPolicyRef: str(),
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

export const objKouzaStatementDocument = defineObject({
  apiName: "KouzaStatementDocument",
  displayName: "Kouza Statement Document",
  pluralDisplayName: "Kouza Statement Documents",
  description: "A statement document issued by a financial institution, ingested for read-only aggregation and review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    documentDigest: str(),
    statementPeriodStart: ts(),
    statementPeriodEnd: ts(),
    ingestedAt: ts(),
    reviewStatus: str(),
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

export const objKouzaTransaction = defineObject({
  apiName: "KouzaTransaction",
  displayName: "Kouza Transaction",
  pluralDisplayName: "Kouza Transactions",
  description: "A read-only financial transaction record extracted from statement documents or institution feeds.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    transactionAmount: dbl(),
    transactionTimestamp: ts(),
    transactionCategory: str(),
    flaggedForReview: bool(),
    sourceDocumentRef: str(),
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

export const objKouzaGuardrailPolicy = defineObject({
  apiName: "KouzaGuardrailPolicy",
  displayName: "Kouza Guardrail Policy",
  pluralDisplayName: "Kouza Guardrail Policys",
  description: "A governance policy enforcing read-only constraints and egress rules for the kouza facade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    policyName: str(),
    registeredAt: ts(),
    statusLabel: str(),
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

export const objKouzaAppview = defineObject({
  apiName: "KouzaAppview",
  displayName: "Kouza Appview",
  pluralDisplayName: "Kouza Appviews",
  description: "The Cloudflare Worker and ClojureScript appview deployment artifact that serves as the thin edge facade.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    deploymentName: str(),
    healthEndpointActive: bool(),
    lexiconPrefix: str(),
    lastDeployedAt: ts(),
    complianceFrameworks: str(),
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

export const linkInstitutionProvidesAccount = defineLink({
  apiName: "institutionProvidesAccount",
  one: {
    object: objKouzaInstitution,
    metadata: {
      apiName: "accounts",
      displayName: "accounts",
      pluralDisplayName: "accounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAccount,
    metadata: {
      apiName: "institution",
      displayName: "institution",
      pluralDisplayName: "institution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccountHasStatementDocument = defineLink({
  apiName: "accountHasStatementDocument",
  one: {
    object: objKouzaAccount,
    metadata: {
      apiName: "statementDocuments",
      displayName: "statementDocuments",
      pluralDisplayName: "statementDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaStatementDocument,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatementDocumentContainsTransaction = defineLink({
  apiName: "statementDocumentContainsTransaction",
  one: {
    object: objKouzaStatementDocument,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaTransaction,
    metadata: {
      apiName: "statementDocument",
      displayName: "statementDocument",
      pluralDisplayName: "statementDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInstitutionGovernedByPolicy = defineLink({
  apiName: "institutionGovernedByPolicy",
  one: {
    object: objKouzaInstitution,
    metadata: {
      apiName: "governingPolicies",
      displayName: "governingPolicies",
      pluralDisplayName: "governingPolicies",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaGuardrailPolicy,
    metadata: {
      apiName: "institution",
      displayName: "institution",
      pluralDisplayName: "institution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAppviewServesInstitution = defineLink({
  apiName: "appviewServesInstitution",
  one: {
    object: objKouzaAppview,
    metadata: {
      apiName: "servedInstitutions",
      displayName: "servedInstitutions",
      pluralDisplayName: "servedInstitutions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaInstitution,
    metadata: {
      apiName: "appview",
      displayName: "appview",
      pluralDisplayName: "appview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kouzaAccountAggregationToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kouzaAccountAggregationGovernedRecords",
      displayName: "kouzaAccountAggregationGovernedRecords",
      pluralDisplayName: "kouzaAccountAggregationGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAccount,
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
  apiName: "kouzaAccountAggregationToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kouzaAccountAggregationDomainItems",
      displayName: "kouzaAccountAggregationDomainItems",
      pluralDisplayName: "kouzaAccountAggregationDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAccount,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterGuardrailPolicy = defineCreateObjectAction({
  objectType: objKouzaGuardrailPolicy,
  apiName: "register-guardrail-policy",
  displayName: "Register Guardrail Policy",
  description: "Registers a new guardrail policy with execution mode, egress posture, and validation digest binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    policyName: reqStr(),
    registeredAt: reqTs(),
    statusLabel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestStatementDocument = defineCreateObjectAction({
  objectType: objKouzaStatementDocument,
  apiName: "ingest-statement-document",
  displayName: "Ingest Statement Document",
  description: "Ingests a statement document from an institution, computing its SHA-256 digest and setting initial review status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    documentDigest: reqStr(),
    statementPeriodStart: reqTs(),
    statementPeriodEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncAccountBalance = defineCreateObjectAction({
  objectType: objKouzaAccount,
  apiName: "sync-account-balance",
  displayName: "Sync Account Balance",
  description: "Performs a read-only balance synchronization for an account, updating the snapshot and syncedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    accountLabel: reqStr(),
    institutionType: reqStr(),
    balanceSnapshot: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagTransactionForReview = defineCreateObjectAction({
  objectType: objKouzaTransaction,
  apiName: "flag-transaction-for-review",
  displayName: "Flag Transaction For Review",
  description: "Flags a transaction for manual review by setting the flaggedForReview property to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    transactionAmount: reqDbl(),
    transactionTimestamp: reqTs(),
    transactionCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateInstitutionConnection = defineCreateObjectAction({
  objectType: objKouzaInstitution,
  apiName: "deactivate-institution-connection",
  displayName: "Deactivate Institution Connection",
  description: "Deactivates an institution connection by setting connectionActive to false and recording the check timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    institutionName: reqStr(),
    institutionType: reqStr(),
    connectionActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
