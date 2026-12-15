import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace reviseActorManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorDid: {
      displayName: 'ActorDid';
      multiplicity: false;
      nullable: false;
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceLevel: {
      displayName: 'GovernanceLevel';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    pipelineStages: {
      displayName: 'PipelineStages';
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
   * Updates pipeline stages or governance level in the actor-manifest.jsonld declaration.
   */
  export interface Params {
    readonly actorDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly pipelineStages: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates pipeline stages or governance level in the actor-manifest.jsonld declaration.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: reviseActorManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<reviseActorManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates pipeline stages or governance level in the actor-manifest.jsonld declaration.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceLevel
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"string">} pipelineStages
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface reviseActorManifest extends ActionDefinition<reviseActorManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'reviseActorManifest';
    description: 'Updates pipeline stages or governance level in the actor-manifest.jsonld declaration.';
    displayName: 'Revise Actor Manifest';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: reviseActorManifest.ParamsDefinition;
    rid: 'ri.action.revise-actor-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revise-actor-manifest';

    signatures: reviseActorManifest.Signatures;
  };
  apiName: 'reviseActorManifest';
  type: 'action';
  unsanitizedApiName: 'revise-actor-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const reviseActorManifest: reviseActorManifest = {
  apiName: 'reviseActorManifest',
  type: 'action',
  unsanitizedApiName: 'revise-actor-manifest',
  osdkMetadata: $osdkMetadata,
};
