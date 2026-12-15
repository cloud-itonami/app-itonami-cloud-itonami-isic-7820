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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-7820 under ADR-2608130100 and ADR-0093.",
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

export const objStaffingAgency = defineObject({
  apiName: "StaffingAgency",
  displayName: "Staffing Agency",
  pluralDisplayName: "Staffing Agencys",
  description: "The employer-of-record entity that dispatches workers to actor companies under ISIC 7820 temporary employment agency activities.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    licenseNumber: str(),
    foundedAt: ts(),
    activeStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchWorker = defineObject({
  apiName: "DispatchWorker",
  displayName: "Dispatch Worker",
  pluralDisplayName: "Dispatch Workers",
  description: "An individual worker employed by the staffing agency and dispatched to actor companies for time-bounded assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    givenName: str(),
    familyName: str(),
    skillCategory: str(),
    registeredAt: ts(),
    eligibleForDispatch: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClientCompany = defineObject({
  apiName: "ClientCompany",
  displayName: "actor Company",
  pluralDisplayName: "actor Companys",
  description: "An external organization that requests temporary workers from the staffing agency for time-bounded assignments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    industryCode: str(),
    disclosureEntitlement: bool(),
    contractSignedAt: ts(),
    creditRating: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssignment = defineObject({
  apiName: "Assignment",
  displayName: "Assignment",
  pluralDisplayName: "Assignments",
  description: "A time-bounded work placement of a dispatch worker at a actor company, governed by statutory tenure caps and wage-floor compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    startDate: ts(),
    endDate: ts(),
    cumulativeDurationDays: int(),
    effectiveHourlyRate: dbl(),
    highRiskFlag: bool(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTimesheetRecord = defineObject({
  apiName: "TimesheetRecord",
  displayName: "Timesheet Record",
  pluralDisplayName: "Timesheet Records",
  description: "An approved payroll timesheet entry recording hours worked by a dispatch worker on a specific assignment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hoursWorked: dbl(),
    grossPayAmount: dbl(),
    payPeriodStart: ts(),
    payPeriodEnd: ts(),
    approvedBy: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only immutable record in the staffing audit ledger capturing governance decisions, compliance checks, and state transitions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventTimestamp: ts(),
    eventType: str(),
    actorId: str(),
    checkResult: str(),
    immutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgencyEmploysWorker = defineLink({
  apiName: "agencyEmploysWorker",
  one: {
    object: objStaffingAgency,
    metadata: {
      apiName: "dispatchedWorkers",
      displayName: "dispatchedWorkers",
      pluralDisplayName: "dispatchedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchWorker,
    metadata: {
      apiName: "employingAgency",
      displayName: "employingAgency",
      pluralDisplayName: "employingAgency",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkerAssignedToClient = defineLink({
  apiName: "workerAssignedToClient",
  one: {
    object: objDispatchWorker,
    metadata: {
      apiName: "clientAssignments",
      displayName: "clientAssignments",
      pluralDisplayName: "clientAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClientCompany,
    metadata: {
      apiName: "receivingClient",
      displayName: "receivingClient",
      pluralDisplayName: "receivingClient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentBindsWorker = defineLink({
  apiName: "assignmentBindsWorker",
  one: {
    object: objAssignment,
    metadata: {
      apiName: "assignedWorkers",
      displayName: "assignedWorkers",
      pluralDisplayName: "assignedWorkers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchWorker,
    metadata: {
      apiName: "governingAssignment",
      displayName: "governingAssignment",
      pluralDisplayName: "governingAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssignmentAtClient = defineLink({
  apiName: "assignmentAtClient",
  one: {
    object: objAssignment,
    metadata: {
      apiName: "clientAssignments",
      displayName: "clientAssignments",
      pluralDisplayName: "clientAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClientCompany,
    metadata: {
      apiName: "hostClient",
      displayName: "hostClient",
      pluralDisplayName: "hostClient",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTimesheetForAssignment = defineLink({
  apiName: "timesheetForAssignment",
  one: {
    object: objTimesheetRecord,
    metadata: {
      apiName: "timesheetRecords",
      displayName: "timesheetRecords",
      pluralDisplayName: "timesheetRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssignment,
    metadata: {
      apiName: "coveredAssignment",
      displayName: "coveredAssignment",
      pluralDisplayName: "coveredAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeDispatchPlacement = defineCreateObjectAction({
  objectType: objAssignment,
  apiName: "propose-dispatch-placement",
  displayName: "Propose Dispatch Placement",
  description: "Creates a proposed assignment linking a dispatch worker to a actor company, triggering eligibility-gate, tenure-limit-gate, and wage-compliance-gate checks before activation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    cumulativeDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExtendAssignmentTenure = defineCreateObjectAction({
  objectType: objAssignment,
  apiName: "extend-assignment-tenure",
  displayName: "Extend Assignment Tenure",
  description: "Requests an extension of an active assignment, enforcing the jurisdiction's statutory cumulative-assignment-duration cap before approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    cumulativeDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveTimesheetPayroll = defineCreateObjectAction({
  objectType: objTimesheetRecord,
  apiName: "approve-timesheet-payroll",
  displayName: "Approve Timesheet Payroll",
  description: "Approves a timesheet record for payroll processing, validating the effective hourly rate against the jurisdiction wage floor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hoursWorked: reqDbl(),
    grossPayAmount: reqDbl(),
    payPeriodStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseDisputeRequest = defineCreateObjectAction({
  objectType: objAssignment,
  apiName: "raise-dispute-request",
  displayName: "Raise Dispute Request",
  description: "Flags an active assignment for dispute review; dispute requests are never auto-resolved and require human governance intervention.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    startDate: reqTs(),
    endDate: reqTs(),
    cumulativeDurationDays: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing any subsequent modification to the governance record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventTimestamp: reqTs(),
    eventType: reqStr(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
