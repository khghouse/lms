// Package api는 API 계약(docs/specs/lms/contracts/)에서 생성한 서버 코드다.
// 생성된 *.gen.go는 고치지 않는다. 계약을 고치고 go generate ./...로 다시 만든다.
package api

// 계약 진입 파일에서 서버 인터페이스를 만든다.
//go:generate go tool -modfile=../../tools.mod oapi-codegen -config server.cfg.yaml ../../../docs/specs/lms/contracts/openapi.yaml

// 모델은 리소스 파일마다 같은 패키지에 만든다. 진입 파일에서는 다른 파일의 스키마 타입이 생성되지 않는다.
// 리소스 파일을 더할 때 아래 형태로 한 줄을 더하고, server.cfg.yaml의 import-mapping에도 더한다.
// //go:generate go tool -modfile=../../tools.mod oapi-codegen -config models.cfg.yaml -o <resource>.gen.go ../../../docs/specs/lms/contracts/<resource>.yaml

// 경로가 없는 공통 스키마 파일(common.yaml)은 output-options에 skip-prune: true를 둔 설정 파일로 따로 생성한다.
// 경로가 없으면 기본 설정은 쓰이지 않는 스키마로 보고 지운다.
