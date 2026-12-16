<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kouza — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kouza-v1`
- **Display Name**: Kouza Read-Only Account Aggregation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kouzaAccountAggregationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kouzaAccountAggregationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `KouzaAccount` (PK: `entityId`) — A read-only aggregation face for an external financial account (bank, securities, card, custody) linked to an institution.
- `KouzaInstitution` (PK: `entityId`) — An external financial institution (bank, securities firm, card issuer, custodian) that issues accounts and statements.
- `KouzaStatementDocument` (PK: `entityId`) — A statement document issued by a financial institution, ingested for read-only aggregation and review.
- `KouzaTransaction` (PK: `entityId`) — A read-only financial transaction record extracted from statement documents or institution feeds.
- `KouzaGuardrailPolicy` (PK: `entityId`) — A governance policy enforcing read-only constraints and egress rules for the kouza facade.
- `KouzaAppview` (PK: `entityId`) — The Cloudflare Worker and ClojureScript appview deployment artifact that serves as the thin edge facade.
