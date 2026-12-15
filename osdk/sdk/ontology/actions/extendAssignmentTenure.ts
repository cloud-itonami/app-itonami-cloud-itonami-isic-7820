import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace extendAssignmentTenure {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cumulativeDurationDays: {
      displayName: 'CumulativeDurationDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    effectiveHourlyRate: {
      displayName: 'EffectiveHourlyRate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endDate: {
      displayName: 'EndDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    highRiskFlag: {
      displayName: 'HighRiskFlag';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    startDate: {
      displayName: 'StartDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Requests an extension of an active assignment, enforcing the jurisdiction's statutory cumulative-assignment-duration cap before approval.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cumulativeDurationDays: ActionParam.PrimitiveType<'integer'>;

    readonly effectiveHourlyRate?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly highRiskFlag?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly startDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Requests an extension of an active assignment, enforcing the jurisdiction's statutory cumulative-assignment-duration cap before approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: extendAssignmentTenure.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<extendAssignmentTenure.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Requests an extension of an active assignment, enforcing the jurisdiction's statutory cumulative-assignment-duration cap before approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} cumulativeDurationDays
 * @param {ActionParam.PrimitiveType<"double">} [effectiveHourlyRate]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} endDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [highRiskFlag]
 * @param {ActionParam.PrimitiveType<"timestamp">} startDate
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface extendAssignmentTenure extends ActionDefinition<extendAssignmentTenure.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'extendAssignmentTenure';
    description: "Requests an extension of an active assignment, enforcing the jurisdiction's statutory cumulative-assignment-duration cap before approval.";
    displayName: 'Extend Assignment Tenure';
    modifiedEntities: {
      Assignment: {
        created: true;
        modified: false;
      };
    };
    parameters: extendAssignmentTenure.ParamsDefinition;
    rid: 'ri.action.extend-assignment-tenure';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'extend-assignment-tenure';

    signatures: extendAssignmentTenure.Signatures;
  };
  apiName: 'extendAssignmentTenure';
  type: 'action';
  unsanitizedApiName: 'extend-assignment-tenure';
  osdkMetadata: typeof $osdkMetadata;
}

export const extendAssignmentTenure: extendAssignmentTenure = {
  apiName: 'extendAssignmentTenure',
  type: 'action',
  unsanitizedApiName: 'extend-assignment-tenure',
  osdkMetadata: $osdkMetadata,
};
