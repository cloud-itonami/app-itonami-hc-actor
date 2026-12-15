import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateContractSuite {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allPassed: {
      displayName: 'AllPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    assertionCount: {
      displayName: 'AssertionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    suiteId: {
      displayName: 'SuiteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testCount: {
      displayName: 'TestCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Runs the kotoba.test suite against the current murakumo implementation and records pass/fail status.
   */
  export interface Params {
    readonly allPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly assertionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly suiteId: ActionParam.PrimitiveType<'string'>;

    readonly testCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the kotoba.test suite against the current murakumo implementation and records pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateContractSuite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateContractSuite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs the kotoba.test suite against the current murakumo implementation and records pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} allPassed
 * @param {ActionParam.PrimitiveType<"integer">} assertionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"string">} suiteId
 * @param {ActionParam.PrimitiveType<"integer">} testCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateContractSuite extends ActionDefinition<validateContractSuite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateContractSuite';
    description: 'Runs the kotoba.test suite against the current murakumo implementation and records pass/fail status.';
    displayName: 'Validate Contract Test Suite';
    modifiedEntities: {
      ContractTestSuite: {
        created: true;
        modified: false;
      };
    };
    parameters: validateContractSuite.ParamsDefinition;
    rid: 'ri.action.validate-contract-suite';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-contract-suite';

    signatures: validateContractSuite.Signatures;
  };
  apiName: 'validateContractSuite';
  type: 'action';
  unsanitizedApiName: 'validate-contract-suite';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateContractSuite: validateContractSuite = {
  apiName: 'validateContractSuite',
  type: 'action',
  unsanitizedApiName: 'validate-contract-suite',
  osdkMetadata: $osdkMetadata,
};
