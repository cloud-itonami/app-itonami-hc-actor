export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hc-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hcactorplanningboundary" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHcActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Human Computing Actor Planning Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the pure-function planning boundary of the hc.murakumo actor, which describes effects without executing them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hc-actor-planning-boundary-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MurakumoPlan": "planId",
  "EffectDescription": "effectId",
  "ActorManifest": "manifestId",
  "StorageProfile": "profileId",
  "ContractTestSuite": "suiteId",
  "DidDocument": "didId"
} as const;
export const ACTION_BINDINGS = {
  "generate-murakumo-plan": {
    "objectType": "MurakumoPlan",
    "primaryKey": "planId"
  },
  "validate-contract-suite": {
    "objectType": "ContractTestSuite",
    "primaryKey": "suiteId"
  },
  "publish-did-document": {
    "objectType": "DidDocument",
    "primaryKey": "didId"
  },
  "update-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "profileId"
  },
  "revise-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "manifestId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
