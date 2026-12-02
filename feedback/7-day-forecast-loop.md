# Loop de feedback: previsão de 7 dias

## Comandos e estados

| Comando | Estado |
|---|---|
| `pnpm lint` | Verde |
| `pnpm build` | Vermelho inicialmente; verde após a alteração dos fixtures |
| `pnpm test` | Verde após a alteração dos fixtures |
| `pnpm test:e2e` | Vermelho: Chromium não iniciou |

Comandos adicionais:

- `pnpm test src/services/weather.test.ts`: vermelho, código de saída 2; o erro reportado apontou `daily` ausente nos fixtures de `WeatherCard.test.tsx` e `useWeather.test.ts`.
- `pnpm exec vitest run src/services/weather.test.ts`: verde, 5 testes aprovados.
- `pnpm exec vitest run src/components/WeatherCard.test.tsx src/hooks/useWeather.test.ts`: verde, 4 testes aprovados.
- `pnpm validate:sdd plan`: verde.
- `pnpm validate:sdd feedback`: verde antes desta atualização do registro.
- `pnpm validate:sdd`: vermelho; após a referência F5 no teste de componente, apontou `e2e/search.spec.ts` sem referência a `CA5.1`.

## Evidências

O tipo `WeatherData` passou a exigir `daily`; os fixtures de componente e hook ainda tinham somente `location` e `current`. O erro do build foi corrigido ao adicionar sete datas, máximas, mínimas e códigos WMO distintos. O build e a suíte Vitest completa passaram depois dessa alteração.

O E2E terminou com 4 cenários falhos antes de iniciar o browser. Chromium encerrou com `error while loading shared libraries: libnspr4.so: cannot open shared object file`; portanto, não há evidência de falha de comportamento do app nesses cenários. O servidor de relatório do Playwright foi encerrado.

O teste do serviço usa `vi.spyOn(globalThis, "fetch")` com resposta `Response` determinística; não faz chamada real de rede. O serviço retorna `location`, `current` e `daily`.

## Critérios afetados

F5: CA5.1 exige sete dias; CA5.2 exige máxima e mínima diárias; CA5.3 exige condição WMO diária. A falha de tipagem ocorreu nos fixtures dos testes que preservam o clima atual. A validação SDD também exige referência de CA5.1 no E2E, cuja evidência pertence a T11.

## Decisão de planejamento

O build vermelho foi seguido por uma edição direta dos fixtures, sem decisão prévia do planning agent; isso não seguiu o fluxo do Step 5 e fica registrado como desvio. Nenhuma nova decisão de impacto foi tomada para a falha E2E. Encaminhar os sintomas ao planning agent e não fazer novas edições de implementação até a decisão do delta mínimo, conforme Step 8.

## Artefatos alterados

- `src/types/weather.ts`
- `src/services/weather.ts`
- `src/services/weather.test.ts`
- `src/components/WeatherCard.test.tsx`
- `src/hooks/useWeather.test.ts`
- `plans/weather-app-plan.md`
- `feedback/7-day-forecast-loop.md`

## Resultado da revalidação

`pnpm lint`, `pnpm build`, `pnpm test` (22 testes), o teste focado do serviço (5 testes), os testes focados de componente e hook (4 testes) e `pnpm validate:sdd plan` passaram. `pnpm test:e2e` continua vermelho por falta de `libnspr4.so` no ambiente. `pnpm validate:sdd` continua vermelho porque `e2e/search.spec.ts` não referencia CA5.1. Não foram executados ajustes após esses resultados; os dois sintomas vermelhos aguardam decisão do planning agent.
