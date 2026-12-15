import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeDispatchPlacement {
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
   * Creates a proposed assignment linking a dispatch worker to a actor company, triggering eligibility-gate, tenure-limit-gate, and wage-compliance-gate checks before activation.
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
     * Creates a proposed assignment linking a dispatch worker to a actor company, triggering eligibility-gate, tenure-limit-gate, and wage-compliance-gate checks before activation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeDispatchPlacement.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeDispatchPlacement.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a proposed assignment linking a dispatch worker to a actor company, triggering eligibility-gate, tenure-limit-gate, and wage-compliance-gate checks before activation.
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
export interface proposeDispatchPlacement extends ActionDefinition<proposeDispatchPlacement.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeDispatchPlacement';
    description: 'Creates a proposed assignment linking a dispatch worker to a actor company, triggering eligibility-gate, tenure-limit-gate, and wage-compliance-gate checks before activation.';
    displayName: 'Propose Dispatch Placement';
    modifiedEntities: {
      Assignment: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeDispatchPlacement.ParamsDefinition;
    rid: 'ri.action.propose-dispatch-placement';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-dispatch-placement';

    signatures: proposeDispatchPlacement.Signatures;
  };
  apiName: 'proposeDispatchPlacement';
  type: 'action';
  unsanitizedApiName: 'propose-dispatch-placement';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeDispatchPlacement: proposeDispatchPlacement = {
  apiName: 'proposeDispatchPlacement',
  type: 'action',
  unsanitizedApiName: 'propose-dispatch-placement',
  osdkMetadata: $osdkMetadata,
};
