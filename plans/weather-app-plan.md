## Delta F5: previsão diária de 7 dias

### Análise de impacto

| Superfície | Impacto mínimo |
|---|---|
| `WeatherData` | Acrescentar `daily` com arrays de data, máxima, mínima e código WMO |
| Open-Meteo Forecast | Solicitar `daily=temperature_2m_max,temperature_2m_min,weather_code`, `timezone=auto` e `forecast_days=7` |
| `WeatherCard` | Preservar a região de clima atual e acrescentar uma região acessível com sete entradas diárias |
| Testes | Usar fixtures com valores distintos e provar serviço, componente e jornada E2E |

Os arrays de `daily` são relacionados pelo mesmo índice: `time[i]`,
`temperature_2m_max[i]`, `temperature_2m_min[i]` e `weather_code[i]`
representam o mesmo dia.

### Decisões do delta

| Decisão | Escolha | Alternativa descartada | Motivo |
|---|---|---|---|
| Modelo Diário | Estender `WeatherData` com os arrays retornados pela API | Criar uma segunda árvore de estado | Mantém clima atual e previsão na mesma resposta |
| Período | `forecast_days=7` | Cortar um retorno maior na UI | O contrato é aplicado na fronteira externa |
| Campos | Solicitar apenas máxima, mínima e `weather_code` | Solicitar todos os campos diários | Evita dados sem requisito |
| Apresentação | Estender `WeatherCard` | Criar outro fluxo de seleção | Preserva a jornada existente |

### Estratégia de testes do delta

| Critério | Serviço | Componente | E2E |
|---|---|---|---|
| CA5.1 | Prova `forecast_days=7` e sete datas retornadas | Prova exatamente sete entradas | Prova sete entradas após busca e seleção |
| CA5.2 | Prova os arrays `temperature_2m_max` e `temperature_2m_min` | Prova máxima e mínima associadas a cada dia | Prova máxima e mínima na jornada |
| CA5.3 | Prova o array `weather_code` | Prova descrição e representação WMO por dia | Prova a condição na jornada |

A cobertura de F2 permanece nos testes existentes de serviço, componente e
E2E para detectar regressão do clima atual.

### Feedback da execução de T9

O build apontou fixtures `WeatherData` sem `daily` em
`src/components/WeatherCard.test.tsx` e `src/hooks/useWeather.test.ts` depois
que o contrato do domínio passou a exigir a previsão diária. A decisão é manter
`daily` obrigatório e completar esses fixtures com dados determinísticos de
sete dias; não é necessário alterar a UI nem o E2E para resolver essa
incompatibilidade de tipos.

A validação SDD completa passou pela referência de F5 no teste de componente,
mas agora aponta `e2e/search.spec.ts` sem referência a `CA5.1`. A cobertura E2E
de F5 pertence a T11 e permanece fora do escopo de T9.