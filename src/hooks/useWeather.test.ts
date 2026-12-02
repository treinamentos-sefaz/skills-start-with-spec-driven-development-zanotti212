import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import * as service from "../services/weather";
import type { Location, WeatherData } from "../types/weather";
import { useWeather } from "./useWeather";

afterEach(() => vi.restoreAllMocks());

const location: Location = {
  id: 1,
  name: "São Paulo",
  latitude: -23.55,
  longitude: -46.63,
  country: "Brasil",
  country_code: "BR",
};

const weather: WeatherData = {
  location,
  current: {
    temperature_2m: 24,
    apparent_temperature: 25,
    weather_code: 1,
    wind_speed_10m: 10,
    relative_humidity_2m: 62,
  },
  daily: {
    time: [
      "2026-12-02",
      "2026-12-03",
      "2026-12-04",
      "2026-12-05",
      "2026-12-06",
      "2026-12-07",
      "2026-12-08",
    ],
    temperature_2m_max: [21, 22, 23, 24, 25, 26, 27],
    temperature_2m_min: [11, 12, 13, 14, 15, 16, 17],
    weather_code: [0, 1, 2, 3, 45, 61, 95],
  },
};

describe("useWeather", () => {
  it("CA1.2: expõe os resultados encontrados", async () => {
    vi.spyOn(service, "searchLocations").mockResolvedValue([location]);
    const { result } = renderHook(() => useWeather());

    act(() => void result.current.search("São Paulo"));
    expect(result.current.searchState.status).toBe("loading");

    await waitFor(() =>
      expect(result.current.searchState).toEqual({
        status: "success",
        data: [location],
      }),
    );
  });

  it("CA1.3: transforma busca vazia em erro amigável", async () => {
    vi.spyOn(service, "searchLocations").mockResolvedValue([]);
    const { result } = renderHook(() => useWeather());

    act(() => void result.current.search("cidade inexistente"));

    await waitFor(() =>
      expect(result.current.searchState).toEqual({
        status: "error",
        message: "Nenhuma cidade encontrada.",
      }),
    );
  });

  it("CA2.5: carrega o clima da localização selecionada", async () => {
    vi.spyOn(service, "fetchWeather").mockResolvedValue(weather);
    const { result } = renderHook(() => useWeather());

    act(() => void result.current.selectLocation(location));
    expect(result.current.weatherState.status).toBe("loading");

    await waitFor(() =>
      expect(result.current.weatherState).toEqual({
        status: "success",
        data: weather,
      }),
    );
  });
});
