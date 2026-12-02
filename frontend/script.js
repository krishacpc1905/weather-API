        const form = document.getElementById("search-form");
        const cityInput = document.getElementById("city-input");
        const searchButton = document.getElementById("search-button");
        const weatherCard = document.getElementById("weather-card");
        const message = document.getElementById("message");

        const airQualityLabels = {
            1: "Good",
            2: "Moderate",
            3: "Unhealthy for sensitive groups",
            4: "Unhealthy",
            5: "Very unhealthy",
            6: "Hazardous"
        };

        function setMessage(text, isError) {
            message.textContent = text;
            message.classList.toggle("error", Boolean(isError));
        }

        function renderWeather(data) {
            const { location, current } = data;
            const airQualityIndex = current.air_quality && current.air_quality["us-epa-index"];

            document.getElementById("location").textContent = [location.name, location.region, location.country]
                .filter(Boolean)
                .join(", ");
            document.getElementById("updated").textContent = `Local time ${location.localtime}`;
            document.getElementById("condition").textContent = current.condition.text;
            document.getElementById("temperature").textContent = Math.round(current.temp_c);
            document.getElementById("feels-like").textContent = Math.round(current.feelslike_c);
            document.getElementById("humidity").textContent = `${current.humidity}%`;
            document.getElementById("wind").textContent = `${current.wind_kph} km/h`;
            document.getElementById("wind-direction").textContent = `From the ${current.wind_dir}`;
            document.getElementById("precipitation").textContent = `${current.precip_mm} mm`;
            document.getElementById("air-quality").textContent = airQualityLabels[airQualityIndex] || "Unavailable";
            document.getElementById("air-quality-note").textContent = airQualityIndex
                ? `US EPA index: ${airQualityIndex}`
                : "Air quality data unavailable";

            const icon = document.getElementById("weather-icon");
            if (current.condition.icon) {
                icon.src = `https:${current.condition.icon}`;
                icon.alt = current.condition.text;
                icon.hidden = false;
            } else {
                icon.hidden = true;
            }

            weatherCard.hidden = false;
        }

        async function loadWeather(city) {
            searchButton.disabled = true;
            setMessage(`Getting current weather for ${city}...`, false);

            try {
                const url = new URL("/api/weather", window.location.origin);
                url.searchParams.set("city", city);
                const response = await fetch(url);
                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error && data.error.message
                        ? data.error.message
                        : "Weather could not be loaded. Please try again.");
                }

                renderWeather(data);
                setMessage("", false);
            } catch (error) {
                setMessage(error.message || "Unable to connect. Check your internet connection and try again.", true);
            } finally {
                searchButton.disabled = false;
            }
        }

        form.addEventListener("submit", (event) => {
            event.preventDefault();
            const city = cityInput.value.trim();
            if (city) {
                loadWeather(city);
            }
        });

        loadWeather("London");
