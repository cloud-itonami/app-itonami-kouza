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
  description: "Common governed interface for cloud-itonami/app-itonami-kouza under ADR-2608130100 and ADR-0093.",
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

export const objKouzaAccount = defineObject({
  apiName: "KouzaAccount",
  displayName: "Aggregated Account",
  pluralDisplayName: "Aggregated Accounts",
  description: "A read-only representation of an external financial account (bank, securities, card, or custody) surfaced through the kouza facade.",
  primaryKeyPropertyApiName: "accountId",
  titlePropertyApiName: "accountId",
  implementsInterfaces: interfaceMapping,
  properties: {
    accountId: str(),
    institutionName: str(),
    accountType: str(),
    currencyCode: str(),
    currentBalance: dbl(),
    lastSyncedAt: ts(),
    isActive: bool(),
    transactionId: str(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouzaTransaction = defineObject({
  apiName: "KouzaTransaction",
  displayName: "Account Transaction",
  pluralDisplayName: "Account Transactions",
  description: "A single read-only transaction record pulled from an external account, never modified by kouza.",
  primaryKeyPropertyApiName: "transactionId",
  titlePropertyApiName: "transactionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transactionId: str(),
    accountId: str(),
    amount: dbl(),
    transactionDate: ts(),
    counterpartyName: str(),
    isPending: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouzaStatementDocument = defineObject({
  apiName: "KouzaStatementDocument",
  displayName: "Statement Document",
  pluralDisplayName: "Statement Documents",
  description: "A statement or document issued by a financial institution and stored as a read-only artifact within the kouza facade.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    accountId: str(),
    documentType: str(),
    periodStart: ts(),
    periodEnd: ts(),
    storageUri: str(),
    institutionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouzaInstitution = defineObject({
  apiName: "KouzaInstitution",
  displayName: "Financial Institution",
  pluralDisplayName: "Financial Institutions",
  description: "An external financial institution (bank, broker, card issuer, custodian) that kouza aggregates data from.",
  primaryKeyPropertyApiName: "institutionId",
  titlePropertyApiName: "institutionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    institutionId: str(),
    institutionName: str(),
    countryCode: str(),
    supportedAccountTypes: str(),
    apiEndpoint: str(),
    isActive: bool(),
    accountId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouzaGuardrailPolicy = defineObject({
  apiName: "KouzaGuardrailPolicy",
  displayName: "Guardrail Policy",
  pluralDisplayName: "Guardrail Policys",
  description: "A policy record that enforces the read-only constraint and lexicon prefix forwarding rules declared in src/app.ts, kotodama.jsonld, and blueprint.edn.",
  primaryKeyPropertyApiName: "policyId",
  titlePropertyApiName: "policyId",
  implementsInterfaces: interfaceMapping,
  properties: {
    policyId: str(),
    allowedPrefix: str(),
    blockedOperations: str(),
    enforcedBy: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKouzaAppview = defineObject({
  apiName: "KouzaAppview",
  displayName: "Appview Frontend",
  pluralDisplayName: "Appview Frontends",
  description: "The ClojureScript (reagent + re-frame + jp-go-dds) application view that renders the read-only aggregation UI.",
  primaryKeyPropertyApiName: "appviewId",
  titlePropertyApiName: "appviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    appviewId: str(),
    buildTool: str(),
    entryPoint: str(),
    hasTests: bool(),
    lastDeployedAt: ts(),
    policyId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAccountBelongsToInstitution = defineLink({
  apiName: "accountBelongsToInstitution",
  one: {
    object: objKouzaAccount,
    metadata: {
      apiName: "accounts",
      displayName: "accounts",
      pluralDisplayName: "accounts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaInstitution,
    metadata: {
      apiName: "institution",
      displayName: "institution",
      pluralDisplayName: "institution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "accountId",
});

export const linkTransactionBelongsToAccount = defineLink({
  apiName: "transactionBelongsToAccount",
  one: {
    object: objKouzaTransaction,
    metadata: {
      apiName: "transactions",
      displayName: "transactions",
      pluralDisplayName: "transactions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAccount,
    metadata: {
      apiName: "account",
      displayName: "account",
      pluralDisplayName: "account",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transactionId",
});

export const linkStatementDocumentBelongsToAccount = defineLink({
  apiName: "statementDocumentBelongsToAccount",
  one: {
    object: objKouzaStatementDocument,
    metadata: {
      apiName: "documents",
      displayName: "documents",
      pluralDisplayName: "documents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAccount,
    metadata: {
      apiName: "accountRef3",
      displayName: "accountRef3",
      pluralDisplayName: "accountRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkGuardrailPolicyGovernsAppview = defineLink({
  apiName: "guardrailPolicyGovernsAppview",
  one: {
    object: objKouzaGuardrailPolicy,
    metadata: {
      apiName: "governedAppviews",
      displayName: "governedAppviews",
      pluralDisplayName: "governedAppviews",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaAppview,
    metadata: {
      apiName: "governingPolicy",
      displayName: "governingPolicy",
      pluralDisplayName: "governingPolicy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "policyId",
});

export const linkInstitutionProvidesStatement = defineLink({
  apiName: "institutionProvidesStatement",
  one: {
    object: objKouzaInstitution,
    metadata: {
      apiName: "issuedDocuments",
      displayName: "issuedDocuments",
      pluralDisplayName: "issuedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKouzaStatementDocument,
    metadata: {
      apiName: "issuingInstitution",
      displayName: "issuingInstitution",
      pluralDisplayName: "issuingInstitution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "institutionId",
});

export const actionSyncAccountBalance = defineCreateObjectAction({
  objectType: objKouzaAccount,
  apiName: "sync-account-balance",
  displayName: "Sync Account Balance",
  description: "Trigger a read-only refresh of the account balance from the source institution. Does not modify any funds.",
  status: "active",
  parameterConfiguration: {
    accountId: reqStr(),
    institutionName: reqStr(),
    accountType: reqStr(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterGuardrailPolicy = defineCreateObjectAction({
  objectType: objKouzaGuardrailPolicy,
  apiName: "register-guardrail-policy",
  displayName: "Register Guardrail Policy",
  description: "Create or update a guardrail policy record that must agree with src/app.ts, kotodama.jsonld, and blueprint.edn declarations.",
  status: "active",
  parameterConfiguration: {
    policyId: reqStr(),
    allowedPrefix: reqStr(),
    blockedOperations: reqStr(),
    enforcedBy: reqStr(),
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
  description: "Record a new statement document received from an institution into the read-only document store.",
  status: "active",
  parameterConfiguration: {
    documentId: reqStr(),
    accountId: reqStr(),
    documentType: reqStr(),
    periodStart: reqTs(),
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
  description: "Mark an institution connection as inactive, halting further data pulls from that source.",
  status: "active",
  parameterConfiguration: {
    institutionId: reqStr(),
    institutionName: reqStr(),
    countryCode: reqStr(),
    supportedAccountTypes: reqStr(),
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
  displayName: "Flag Transaction for Review",
  description: "Flag a transaction record for human review without altering its value or status.",
  status: "active",
  parameterConfiguration: {
    transactionId: reqStr(),
    accountId: reqStr(),
    amount: reqDbl(),
    transactionDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
