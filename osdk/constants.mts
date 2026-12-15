export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-7820" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-782-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.temporarystaffingdispatch" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic7820" as const;
export const ONTOLOGY_DISPLAY_NAME = "Temporary Employment Agency Dispatch Ontology" as const;
export const ONTOLOGY_SUMMARY = "Statutory-compliant dispatch staffing ontology for ISIC Rev.4 7820 temporary employment agencies, governing worker placement, tenure caps, wage-floor compliance, and audit-ledger accountability." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/temporary-staffing-dispatch-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "StaffingAgency": "entityId",
  "DispatchWorker": "entityId",
  "ClientCompany": "entityId",
  "Assignment": "entityId",
  "TimesheetRecord": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-dispatch-placement": {
    "objectType": "Assignment",
    "primaryKey": "entityId"
  },
  "extend-assignment-tenure": {
    "objectType": "Assignment",
    "primaryKey": "entityId"
  },
  "approve-timesheet-payroll": {
    "objectType": "TimesheetRecord",
    "primaryKey": "entityId"
  },
  "raise-dispute-request": {
    "objectType": "Assignment",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
