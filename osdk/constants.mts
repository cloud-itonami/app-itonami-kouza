export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kouza" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kouza-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kouzaaccountaggregation" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKouza" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kouza Read-Only Account Aggregation Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governance ontology for kouza, the read-only financial account aggregation facade that surfaces external account balances, transactions, and statement documents without ever moving funds." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kouza-account-aggregation-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KouzaAccount": "accountId",
  "KouzaTransaction": "transactionId",
  "KouzaStatementDocument": "documentId",
  "KouzaInstitution": "institutionId",
  "KouzaGuardrailPolicy": "policyId",
  "KouzaAppview": "appviewId"
} as const;
export const ACTION_BINDINGS = {
  "sync-account-balance": {
    "objectType": "KouzaAccount",
    "primaryKey": "accountId"
  },
  "register-guardrail-policy": {
    "objectType": "KouzaGuardrailPolicy",
    "primaryKey": "policyId"
  },
  "ingest-statement-document": {
    "objectType": "KouzaStatementDocument",
    "primaryKey": "documentId"
  },
  "deactivate-institution-connection": {
    "objectType": "KouzaInstitution",
    "primaryKey": "institutionId"
  },
  "flag-transaction-for-review": {
    "objectType": "KouzaTransaction",
    "primaryKey": "transactionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
