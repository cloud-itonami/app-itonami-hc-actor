import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateStorageProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isEncrypted: {
      displayName: 'IsEncrypted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    maxSizeBytes: {
      displayName: 'MaxSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retentionDays: {
      displayName: 'RetentionDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    storageBackend: {
      displayName: 'StorageBackend';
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
   * Modifies retention, encryption, or size constraints on the actor's storage profile.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEncrypted: ActionParam.PrimitiveType<'boolean'>;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly maxSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly retentionDays: ActionParam.PrimitiveType<'integer'>;

    readonly storageBackend: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modifies retention, encryption, or size constraints on the actor's storage profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateStorageProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateStorageProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modifies retention, encryption, or size constraints on the actor's storage profile.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isEncrypted
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"integer">} [maxSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"integer">} retentionDays
 * @param {ActionParam.PrimitiveType<"string">} storageBackend
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateStorageProfile extends ActionDefinition<updateStorageProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateStorageProfile';
    description: "Modifies retention, encryption, or size constraints on the actor's storage profile.";
    displayName: 'Update Storage Profile';
    modifiedEntities: {
      StorageProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: updateStorageProfile.ParamsDefinition;
    rid: 'ri.action.update-storage-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-storage-profile';

    signatures: updateStorageProfile.Signatures;
  };
  apiName: 'updateStorageProfile';
  type: 'action';
  unsanitizedApiName: 'update-storage-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateStorageProfile: updateStorageProfile = {
  apiName: 'updateStorageProfile',
  type: 'action',
  unsanitizedApiName: 'update-storage-profile',
  osdkMetadata: $osdkMetadata,
};
