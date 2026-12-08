// Get elements
const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastButton = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");

// Get the forecast
async function getForecast() {

    // Clear old results
    results.textContent = "";

    // Loading message
    statusText.textContent = "Loading the forecast...";

    try {

        // Build the URL
        const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&timezone=auto&forecast_days=${daysBox.value}`;

        console.log(url);

        // Fetch data
        const response = await fetch(url);

        // Check for errors
        if (!response.ok) {
        statusText.textContent = "Couldn't get that forecast. Pick 1 to 16 days.";
        return;
        }

        // Get JSON data
        const data = await response.json();

        console.log(data);

        // Show each day
        for (let i = 0; i < data.daily.time.length; i++) {

            const row = document.createElement("li");

            row.className = "list-group-item";

            row.textContent = `${data.daily.time[i]}: High ${data.daily.temperature_2m_max[i]}°C - ${data.daily.precipitation_probability_max[i]}% chance of rain`;

            results.appendChild(row);
        }

        // Success message
        statusText.textContent = `${daysBox.value}-day forecast`;

} catch (error) {

    // Offline or network error
    console.error(error);

    statusText.textContent = "Couldn't get that forecast. Pick 1 to 16 days.";
    }
}

// Button event
forecastButton.addEventListener("click", getForecast);

// Ask the Truck
const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const answerBox = document.getElementById("answer");

async function askTruck() {
    const question = questionBox.value.trim();

    if (!question) {
    answerBox.textContent = "Please enter a question.";
    return;
    }

    answerBox.textContent = "Thinking...";
    askButton.disabled = true;

    try {
    const response = await fetch(
    "https://proxy-key-j9ii.onrender.com/chat",
    {
    method: "POST",
    headers: {
    "Content-Type": "application/json"
    },
    body: JSON.stringify({
    message: question,
    system: "You are Truck Planner, a helpful assistant. Give practical advice to truck drivers about parking locations, weather, and safe parking decisions. Keep answers clear and concise."
    })
    }
    );

    const data = await response.json();

    if (!response.ok) {
    throw new Error(data.error || "Something went wrong.");
    }

    answerBox.textContent = data.reply;

    } catch (error) {
    console.error(error);
    answerBox.textContent = error.message;
    } finally {
    askButton.disabled = false;
    }
}

askButton.addEventListener("click", askTruck);