<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hc-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hc-actor-v1`
- **Display Name**: Murakumo Actor Planning Boundary
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hcActorMurakumoToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hcActorMurakumoToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — Declarative identity, pipeline, and governance manifest for the hc.murakumo actor boundary.
- `DidDocument` (PK: `entityId`) — Published Decentralized Identifier document establishing actor identity for the murakumo boundary.
- `EffectDescription` (PK: `entityId`) — Pure-functional description of an effect that hc.murakumo returns; never executed within this boundary.
- `ContractTestSuite` (PK: `entityId`) — Collection of contract tests validating the murakumo planning boundary (9 tests / 239 assertions).
- `MurakumoPlan` (PK: `entityId`) — Generated planning artifact from the hc.murakumo pure-function boundary, describing intended effects.
- `StorageProfile` (PK: `entityId`) — Declared storage profile for the actor boundary, governing persistence characteristics.
