import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveTimesheetPayroll {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvedBy: {
      displayName: 'ApprovedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grossPayAmount: {
      displayName: 'GrossPayAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    hoursWorked: {
      displayName: 'HoursWorked';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    payPeriodEnd: {
      displayName: 'PayPeriodEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    payPeriodStart: {
      displayName: 'PayPeriodStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves a timesheet record for payroll processing, validating the effective hourly rate against the jurisdiction wage floor.
   */
  export interface Params {
    readonly approvedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grossPayAmount: ActionParam.PrimitiveType<'double'>;

    readonly hoursWorked: ActionParam.PrimitiveType<'double'>;

    readonly payPeriodEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly payPeriodStart: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a timesheet record for payroll processing, validating the effective hourly rate against the jurisdiction wage floor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveTimesheetPayroll.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveTimesheetPayroll.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a timesheet record for payroll processing, validating the effective hourly rate against the jurisdiction wage floor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [approvedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} grossPayAmount
 * @param {ActionParam.PrimitiveType<"double">} hoursWorked
 * @param {ActionParam.PrimitiveType<"timestamp">} [payPeriodEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} payPeriodStart
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveTimesheetPayroll extends ActionDefinition<approveTimesheetPayroll.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveTimesheetPayroll';
    description: 'Approves a timesheet record for payroll processing, validating the effective hourly rate against the jurisdiction wage floor.';
    displayName: 'Approve Timesheet Payroll';
    modifiedEntities: {
      TimesheetRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: approveTimesheetPayroll.ParamsDefinition;
    rid: 'ri.action.approve-timesheet-payroll';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-timesheet-payroll';

    signatures: approveTimesheetPayroll.Signatures;
  };
  apiName: 'approveTimesheetPayroll';
  type: 'action';
  unsanitizedApiName: 'approve-timesheet-payroll';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveTimesheetPayroll: approveTimesheetPayroll = {
  apiName: 'approveTimesheetPayroll',
  type: 'action',
  unsanitizedApiName: 'approve-timesheet-payroll',
  osdkMetadata: $osdkMetadata,
};
