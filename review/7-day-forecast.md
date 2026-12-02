# Review: previsão de 7 dias

## Achados

- **P2 — `plans/weather-app-plan.md`:** o diff substituiu o plano técnico da baseline pelo delta F5, removendo arquitetura, modelo, integrações, decisões e estratégia de testes anteriores. A baseline precisa permanecer visível; restaure o conteúdo existente e acrescente o delta F5 sem apagar o histórico.
- **P2 — `tasks/weather-app-tasks.md`:** T9 (contrato e serviço) e T10 (apresentação) continuam como `Pendente`, embora seus testes focados e build tenham passado. Atualize os estados para refletir a evidência; mantenha T11 pendente enquanto o E2E não puder ser executado.

## Matriz de rastreabilidade

| Âncora | Planejamento | Implementação e evidência | Status |
|---|---|---|---|
| Intenção: selecionar cidade e ver 7 dias | `intentions/7-day-forecast.md` | `specs/weather-app-spec.md`; fluxo de seleção e região de previsão no componente e E2E | Parcial: implementação presente, jornada E2E não executada porque Chromium não iniciou (`libnspr4.so` ausente) |
| CA5.1: exatamente 7 dias | `plans/weather-app-plan.md`, T9–T11 | `src/services/weather.test.ts`, `src/components/WeatherCard.test.tsx`, `e2e/search.spec.ts` | Serviço e componente aprovados; E2E não avaliado por falha ao iniciar o browser |
| CA5.2: máxima e mínima por dia | `plans/weather-app-plan.md`, T9–T11 | `src/services/weather.ts`, `src/components/WeatherCard.tsx` e testes F5 | Serviço e componente aprovados; E2E não avaliado por falha ao iniciar o browser |
| CA5.3: condição WMO por dia | `plans/weather-app-plan.md`, T9–T11 | `src/components/WeatherCard.tsx` e testes F5 | Componente aprovado; E2E não avaliado por falha ao iniciar o browser |
| F1–F4 preservadas | Baseline da spec e T1–T8 | Testes baseline unitários, de componente e E2E | Vitest passou com 23 testes; E2E baseline não executou porque Chromium não iniciou |
| Loop de validação | Regra de replanejamento | `feedback/7-day-forecast-loop.md` | `pnpm validate:sdd full` passou; `pnpm test:e2e` permanece vermelho por dependência de sistema ausente |

## Resumo

A PR #3 foi mesclada, mas os dois achados P2 permanecem pendentes: preservar o plano da baseline e atualizar os estados de T9/T10. Serviço, componente, suíte Vitest (23 testes), build, Biome focado e validação SDD completa passaram. O E2E não foi validado: os cinco cenários falharam antes das asserções porque Chromium não carregou `libnspr4.so`; o deploy também falhou em `configure-pages`. `pnpm lint` passou no Step 8, mas não foi repetido após T10/T11. Não há evidência de falha funcional no E2E, pois os cenários não iniciaram.
