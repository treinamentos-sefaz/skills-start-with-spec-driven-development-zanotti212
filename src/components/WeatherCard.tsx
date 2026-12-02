import { formatTemperature } from "../lib/temperature";
import { getWmoDescription, getWmoEmoji } from "../lib/wmo";
import type { WeatherData } from "../types/weather";

const forecastDateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

interface WeatherCardProps {
  data: WeatherData;
}

export function WeatherCard({ data }: WeatherCardProps) {
  const { location, current, daily } = data;
  const description = getWmoDescription(current.weather_code);

  return (
    <div className="w-full max-w-md space-y-4">
      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Clima atual para ${location.name}`}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {location.name}
            </h2>
            <p className="text-sm text-gray-500">
              {location.admin1 ? `${location.admin1}, ` : ""}
              {location.country}
            </p>
          </div>
          <span className="text-5xl" role="img" aria-label={description}>
            {getWmoEmoji(current.weather_code)}
          </span>
        </div>

        <div className="mt-4">
          <p className="text-6xl font-light text-gray-800">
            {formatTemperature(current.temperature_2m, "C")}
          </p>
          <p className="mt-1 text-gray-500">
            Sensação: {formatTemperature(current.apparent_temperature, "C")}
          </p>
          <p className="mt-1 text-gray-600">{description}</p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-gray-600">
          <p>
            <span className="font-medium">Vento:</span>{" "}
            {Math.round(current.wind_speed_10m)} km/h
          </p>
          <p>
            <span className="font-medium">Umidade:</span>{" "}
            {current.relative_humidity_2m}%
          </p>
        </div>
      </section>

      <section
        className="w-full rounded-xl bg-white p-6 shadow-lg"
        aria-label={`Previsão de 7 dias para ${location.name}`}
      >
        <h2 className="text-xl font-semibold text-gray-800">
          Previsão de 7 dias
        </h2>
        <ol className="mt-3 divide-y divide-gray-100">
          {daily.time.map((date, index) => {
            const weatherCode = daily.weather_code[index];
            const forecastDescription = getWmoDescription(weatherCode);

            return (
              <li
                key={date}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3"
              >
                <div className="min-w-0">
                  <time
                    dateTime={date}
                    className="block font-medium text-gray-800"
                  >
                    {forecastDateFormatter.format(
                      new Date(`${date}T00:00:00Z`),
                    )}
                  </time>
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                    <span
                      role="img"
                      aria-label={forecastDescription}
                      className="shrink-0"
                    >
                      {getWmoEmoji(weatherCode)}
                    </span>
                    {forecastDescription}
                  </p>
                </div>
                <div className="text-right text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Máx.</span>{" "}
                    {formatTemperature(daily.temperature_2m_max[index], "C")}
                  </p>
                  <p>
                    <span className="font-medium">Mín.</span>{" "}
                    {formatTemperature(daily.temperature_2m_min[index], "C")}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
