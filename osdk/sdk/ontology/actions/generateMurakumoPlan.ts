import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateMurakumoPlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    isDeterministic: {
      displayName: 'IsDeterministic';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    planVersion: {
      displayName: 'PlanVersion';
      multiplicity: false;
      nullable: false;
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
   * Invokes the pure murakumo planning function to produce a new effect-description plan from input parameters.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeterministic: ActionParam.PrimitiveType<'boolean'>;

    readonly planId: ActionParam.PrimitiveType<'string'>;

    readonly planVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the pure murakumo planning function to produce a new effect-description plan from input parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateMurakumoPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateMurakumoPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the pure murakumo planning function to produce a new effect-description plan from input parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} effectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDeterministic
 * @param {ActionParam.PrimitiveType<"string">} planId
 * @param {ActionParam.PrimitiveType<"string">} planVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateMurakumoPlan extends ActionDefinition<generateMurakumoPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateMurakumoPlan';
    description: 'Invokes the pure murakumo planning function to produce a new effect-description plan from input parameters.';
    displayName: 'Generate Murakumo Plan';
    modifiedEntities: {
      MurakumoPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: generateMurakumoPlan.ParamsDefinition;
    rid: 'ri.action.generate-murakumo-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-murakumo-plan';

    signatures: generateMurakumoPlan.Signatures;
  };
  apiName: 'generateMurakumoPlan';
  type: 'action';
  unsanitizedApiName: 'generate-murakumo-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateMurakumoPlan: generateMurakumoPlan = {
  apiName: 'generateMurakumoPlan',
  type: 'action',
  unsanitizedApiName: 'generate-murakumo-plan',
  osdkMetadata: $osdkMetadata,
};
