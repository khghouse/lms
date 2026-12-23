# 기술 스택

- 최종 갱신: 2026-12-22
- 정확한 버전의 원본: `backend/go.mod`(Go와 런타임 의존성), `backend/tools.mod`(Go 개발 도구), `frontend/package.json`과 `frontend/package-lock.json`(프론트엔드), `compose.yaml`(PostgreSQL 이미지)
- Node.js 버전의 원본: `.node-version`
- 스택 킷 `go-nextjs-template`이 만든 문서입니다. 근거 열은 킷이 이 기술을 고른 이유입니다. 프로젝트에서 더하거나 바꾼 행은 ADR을 링크합니다.

## 구성

Go API 서버(`backend/`)와 Next.js 웹 앱(`frontend/`)을 한 저장소에 둡니다. 데이터는 PostgreSQL에 저장합니다. 브라우저는 Next.js를 거쳐 같은 출처로 API를 호출합니다.

## 스택

| 영역 | 기술 | 버전 | 용도 | 근거 |
|---|---|---|---|---|
| 백엔드 언어 | Go | 1.27 | API 서버 | 킷의 전제 |
| HTTP 라우터 | `net/http` ServeMux | Go 표준 | 라우팅 | 메서드와 경로 파라미터를 지원해 외부 라우터가 필요 없음 |
| 프론트엔드 프레임워크 | Next.js (App Router) | 16.4 | 웹 앱 | 킷의 전제. `create-next-app` 권장 구성 |
| UI 라이브러리 | React | 19.3 | 화면 컴포넌트 | Next.js와 함께 씀 |
| 프론트엔드 언어 | TypeScript | 5.9 | 타입 검사 | `create-next-app` 권장 구성 |
| 스타일 | Tailwind CSS | 4.3 | 화면 스타일 | `create-next-app` 권장 구성 |
| JavaScript 런타임 | Node.js | 26 (LTS) | 프론트엔드 실행과 빌드 | LTS 버전 |
| 데이터베이스 | PostgreSQL | 18 | 데이터 저장, 세션 저장 | 킷의 전제 |
| DB 드라이버 | pgx | 5.13 | PostgreSQL 연결 | PostgreSQL 전용이고 sqlc와 함께 쓰임 |
| 쿼리 코드 생성 | sqlc | 1.31 | SQL에서 Go 코드 생성 | 실행되는 SQL을 리뷰할 수 있고 타입 오류를 실행 전에 잡음 |
| 마이그레이션 | goose | 3.30 | 스키마 변경 | SQL 파일 방식이고 Go 마이그레이션도 지원 |
| API 계약 | OpenAPI | 3.1 | 백엔드와 프론트엔드의 계약 | 구현 전에 계약을 리뷰하고 양쪽 코드를 생성 |
| API 호출 | openapi-fetch | 0.17 | 타입이 안전한 API 호출 | 계약과 어긋나면 컴파일에서 드러남 |
| 생성 코드 런타임 | `github.com/oapi-codegen/runtime` | 첫 사용 때 확정 | oapi-codegen 생성 코드의 파라미터 바인딩. 생성 코드에서만 씁니다 | 경로, 쿼리 파라미터가 있는 계약의 생성 코드가 import함 |

## 개발 도구

| 영역 | 도구 | 버전 | 근거 |
|---|---|---|---|
| Go 서버 코드 생성 | oapi-codegen | 2.9 | OpenAPI 3.1과 표준 `net/http`를 지원 |
| TypeScript 타입 생성 | openapi-typescript | 7.13 | openapi-fetch와 함께 쓰임 |
| 백엔드 테스트 | `go test` | Go 표준 | 표준 도구 |
| 프론트엔드 단위 테스트 | Vitest + React Testing Library | Vitest 5.1, React Testing Library 16.3 | Next.js 공식 테스트 가이드 |
| E2E 테스트 | Playwright | 1.65 | Next.js 공식 테스트 가이드. async Server Component는 E2E로 검증 |
| 백엔드 포맷과 정적 분석 | `gofmt`, `go vet` | Go 표준 | 표준 도구 |
| 백엔드 린트 | golangci-lint | 2.15 | 기본 린터 묶음 |
| 프론트엔드 린트 | ESLint | 9.39 | `create-next-app` 기본값 |
| E2E 린트 | eslint-plugin-playwright | 2.12 | `networkidle` 대기와 빠진 `await`를 린트로 막음 |
| Tailwind 클래스 린트 | eslint-plugin-better-tailwindcss | 4.12 | 임의 값 클래스를 린트로 막음 |
| 로컬 DB 실행 | Docker Compose | — | 실제 PostgreSQL로 개발하고 테스트 |
| Node.js 버전 관리 | fnm | — | `.node-version`을 읽음 |

## 기술 제약

- 생성된 코드(oapi-codegen, openapi-typescript, sqlc의 결과)는 직접 고치지 않습니다. 원본(계약, SQL)을 고치고 다시 생성합니다.
- 애플리케이션 코드의 DB 접근은 sqlc가 생성한 코드로만 합니다. 테스트 데이터 준비와 정리, 수동 확인은 SQL을 직접 실행해도 됩니다. ORM은 어디서도 쓰지 않습니다.
- 로그인이 있으면 서버 세션과 쿠키를 씁니다. 인증 정보는 `HttpOnly` 쿠키로만 주고받고, 브라우저 저장소(`localStorage` 등)에 두지 않습니다. 상태를 바꾸는 요청은 `Origin`을 확인합니다.
- DB가 관련된 테스트는 실제 PostgreSQL에서 돌립니다. 목으로 대신하지 않습니다.
- 이 표에 없는 런타임 의존성을 추가하려면 먼저 ADR을 씁니다.
