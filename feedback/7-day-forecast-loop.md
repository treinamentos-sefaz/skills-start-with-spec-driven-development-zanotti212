
# Loop de feedback: previsão de 7 dias

## Comandos e estados

| Comando | Estado |
|---|---|
| `pnpm lint` | Verde no Step 8; não repetido após T10/T11 |
| `pnpm build` | Vermelho inicialmente por fixtures sem `daily`; verde após atualizar fixtures e novamente após T10 |
| `pnpm test` | Verde: 23 testes passaram após T10 |
| `pnpm test:e2e` | Vermelho: 5 cenários não iniciaram porque Chromium não carregou `libnspr4.so` |

## Evidências

- `pnpm lint` verificou 28 arquivos sem erros na execução do Step 8. `pnpm build` primeiro falhou porque `WeatherCard.test.tsx` e `useWeather.test.ts` não forneciam `daily`; após atualizar os fixtures, o build passou, inclusive após T10.
- A suíte Vitest passou: 22 testes após a correção de fixtures e 23 após T10. O teste de serviço passou com 5 testes; o teste de componente passou com 2 testes.
- `pnpm test:e2e` executou 5 cenários, com 0 aprovações: todos falharam em `browserType.launch` porque `libnspr4.so` não foi encontrado. Nenhuma asserção E2E foi executada.

## Critérios afetados

CA5.1, CA5.2 e CA5.3 são cobertos pelos testes de serviço e componente, que passaram. O E2E não avaliou esses critérios porque o Chromium não iniciou; essa falha não demonstra regressão funcional.

## Decisão de planejamento

O sintoma E2E é uma dependência de sistema ausente (`libnspr4.so`), não uma falha de asserção. Nenhuma correção de código foi tentada. Encaminhar ao planning agent para decidir se o ambiente deve provisionar a dependência antes de repetir T11; nenhum novo delta de plano foi aplicado sem essa decisão.

## Artefatos alterados

- `src/types/weather.ts`
- `src/services/weather.ts`
- `src/services/weather.test.ts`
- `src/hooks/useWeather.test.ts`
- `src/components/WeatherCard.tsx`
- `src/components/WeatherCard.test.tsx`
- `e2e/search.spec.ts`
- `plans/weather-app-plan.md`
- `feedback/7-day-forecast-loop.md`

## Resultado da revalidação

Após T10 passaram o teste do componente (2), a checagem Biome focada, a suíte Vitest completa (23) e `pnpm build`. `pnpm validate:sdd full` passou após T11. `pnpm test:e2e` permanece vermelho pelo erro de inicialização do Chromium; o loop de T11 não está verde e aguarda decisão sobre o ambiente. `pnpm lint` não foi repetido após T10/T11.