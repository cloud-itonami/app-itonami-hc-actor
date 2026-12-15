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
  description: "Common governed interface for cloud-itonami/app-itonami-hc-actor under ADR-2608130100 and ADR-0093.",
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

export const objMurakumoPlan = defineObject({
  apiName: "MurakumoPlan",
  displayName: "Murakumo Plan",
  pluralDisplayName: "Murakumo Plans",
  description: "A pure plan record describing a sequence of effects to be executed by an external runtime.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    planVersion: str(),
    effectCount: int(),
    isDeterministic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectDescription = defineObject({
  apiName: "EffectDescription",
  displayName: "Effect Description",
  pluralDisplayName: "Effect Descriptions",
  description: "A declarative description of a single effect that the murakumo planner emits.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectKind: str(),
    payloadHash: str(),
    isReversible: bool(),
    estimatedLatencyMs: int(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The JSON-LD manifest declaring actor identity, pipeline stages, and governance constraints.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorDid: str(),
    pipelineStages: str(),
    governanceLevel: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "EDN-declared storage profile governing persistence characteristics for the actor.",
  primaryKeyPropertyApiName: "profileId",
  titlePropertyApiName: "profileId",
  implementsInterfaces: interfaceMapping,
  properties: {
    profileId: str(),
    storageBackend: str(),
    retentionDays: int(),
    isEncrypted: bool(),
    maxSizeBytes: int(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractTestSuite = defineObject({
  apiName: "ContractTestSuite",
  displayName: "Contract Test Suite",
  pluralDisplayName: "Contract Test Suites",
  description: "A kotoba.test-based test suite validating the murakumo planning boundary contracts.",
  primaryKeyPropertyApiName: "suiteId",
  titlePropertyApiName: "suiteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    suiteId: str(),
    testCount: int(),
    assertionCount: int(),
    allPassed: bool(),
    lastRunAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocument = defineObject({
  apiName: "DidDocument",
  displayName: "DID Document",
  pluralDisplayName: "DID Documents",
  description: "The published W3C Decentralized Identifier document for actor identity resolution.",
  primaryKeyPropertyApiName: "didId",
  titlePropertyApiName: "didId",
  implementsInterfaces: interfaceMapping,
  properties: {
    didId: str(),
    verificationMethodCount: int(),
    isRevoked: bool(),
    publishedAt: ts(),
    keyRotationCount: int(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanContainsEffect = defineLink({
  apiName: "planContainsEffect",
  one: {
    object: objMurakumoPlan,
    metadata: {
      apiName: "effects",
      displayName: "effects",
      pluralDisplayName: "effects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkManifestDeclaresActor = defineLink({
  apiName: "manifestDeclaresActor",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "didDocuments",
      displayName: "didDocuments",
      pluralDisplayName: "didDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidDocument,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkManifestGovernsStorage = defineLink({
  apiName: "manifestGovernsStorage",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "storageProfiles",
      displayName: "storageProfiles",
      pluralDisplayName: "storageProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkManifestValidatedBySuite = defineLink({
  apiName: "manifestValidatedBySuite",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "testSuites",
      displayName: "testSuites",
      pluralDisplayName: "testSuites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractTestSuite,
    metadata: {
      apiName: "validatedManifest",
      displayName: "validatedManifest",
      pluralDisplayName: "validatedManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkPlanEmitsEffect = defineLink({
  apiName: "planEmitsEffect",
  one: {
    object: objMurakumoPlan,
    metadata: {
      apiName: "emittedEffects",
      displayName: "emittedEffects",
      pluralDisplayName: "emittedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "emittingPlan",
      displayName: "emittingPlan",
      pluralDisplayName: "emittingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const actionGenerateMurakumoPlan = defineCreateObjectAction({
  objectType: objMurakumoPlan,
  apiName: "generate-murakumo-plan",
  displayName: "Generate Murakumo Plan",
  description: "Invokes the pure murakumo planning function to produce a new effect-description plan from input parameters.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    planVersion: reqStr(),
    effectCount: reqInt(),
    isDeterministic: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateContractSuite = defineCreateObjectAction({
  objectType: objContractTestSuite,
  apiName: "validate-contract-suite",
  displayName: "Validate Contract Test Suite",
  description: "Runs the kotoba.test suite against the current murakumo implementation and records pass/fail status.",
  status: "active",
  parameterConfiguration: {
    suiteId: reqStr(),
    testCount: reqInt(),
    assertionCount: reqInt(),
    allPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishDidDocument = defineCreateObjectAction({
  objectType: objDidDocument,
  apiName: "publish-did-document",
  displayName: "Publish DID Document",
  description: "Publishes or updates the W3C DID document in the well-known DID endpoint.",
  status: "active",
  parameterConfiguration: {
    didId: reqStr(),
    verificationMethodCount: reqInt(),
    isRevoked: reqBool(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateStorageProfile = defineCreateObjectAction({
  objectType: objStorageProfile,
  apiName: "update-storage-profile",
  displayName: "Update Storage Profile",
  description: "Modifies retention, encryption, or size constraints on the actor's storage profile.",
  status: "active",
  parameterConfiguration: {
    profileId: reqStr(),
    storageBackend: reqStr(),
    retentionDays: reqInt(),
    isEncrypted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionReviseActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "revise-actor-manifest",
  displayName: "Revise Actor Manifest",
  description: "Updates pipeline stages or governance level in the actor-manifest.jsonld declaration.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    actorDid: reqStr(),
    pipelineStages: reqStr(),
    governanceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
