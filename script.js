
class weatherApp {
    selectors = {
        root: '[data-js-weather]',
        weatherForm: '[data-js-weather-form]',
        locationInput: '[data-js-weather-input-location]',
        weatherInfo: '[data-js-weather-info]',
        weatherInfoLocation: '[data-js-weather-info-location]',
        weatherInfoTemperature: '[data-js-weather-info-temperature]',
        weatherInfoDescription: '[data-js-weather-info-description]',
    }

    constructor() {
        this.rootElement = document.querySelector(this.selectors.root)
        this.weatherForm = this.rootElement.querySelector(this.selectors.weatherForm)
        this.locationInput = this.rootElement.querySelector(this.selectors.locationInput)
        this.weatherInfo = this.rootElement.querySelector(this.selectors.weatherInfo)
        this.weatherInfoLocation = this.rootElement.querySelector(this.selectors.weatherInfoLocation)
        this.weatherInfoTemperature = this.rootElement.querySelector(this.selectors.weatherInfoTemperature)
        this.weatherInfoDescription = this.rootElement.querySelector(this.selectors.weatherInfoDescription)

        this.bindEvents()
    }

    onSearchLocationSubmit = (event) => {
        event.preventDefault()

        const newWeatherLocation = this.locationInput.value
        
        if(newWeatherLocation.trim().length > 0) {
            return this.fetchWeather(newWeatherLocation)
        }else {alert('Make sure u wrote all correct!')}
        
    }

    fetchWeather(location) {
        const apiKey = WEATHER_API_KEY
        const apiUrl = 'https://api.openweathermap.org/data/2.5/weather'

        const url = `${apiUrl}?q=${location}&appid=${apiKey}&units=metric`

        fetch(url)
            .then(response => response.json())
            .then(data => {
                this.weatherInfoLocation.textContent = data.name
                this.weatherInfoTemperature.textContent = `${Math.round(data.main.temp)}°C`
                this.weatherInfoDescription.textContent = data.weather[0].description
            })
            .catch(error => {
                console.error('Error fetching weather data:', error)
            })
    }

    bindEvents() {
        this.weatherForm.addEventListener('submit', this.onSearchLocationSubmit)
    }
}

new weatherApp()