console.log("JS Loading!");

const app = Vue.createApp({
    data() {
        return {
            userprofile: { user_profile: { First_name: '', Last_name: '', Age: '', avatar_url: '' } },
            weatherReport: { weather_report: { location: { city: '', region: '', country: '' }, temperature: '', wind: '', description: '' } },
            city: 'London',
            province: 'Ontario',
            country: 'Canada',
            formData: { word: '', phonetic: '', definition: '' }
        };
    },

    methods: {
        // For random User Profile
        fetchData() {
            fetch('https://comp6062.liamstewart.ca/random-user-data')
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        console.log('Error!!!!. Please try again');
                    }
                })
                .then(data => {
                    this.userprofile = data;
                })
                .catch(error => {
                    console.log(error);
                });
        },

        // For weather Module
        getWeather() {
            fetch('https://comp6062.liamstewart.ca/weather-data?city=' + this.city + '&province=' + this.province + '&country=' + this.country)
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        console.log('Error!!!!. Please try again');
                    }
                })
                .then(data => {
                    this.weatherReport = data; 
                })
                .catch(error => {
                    console.log(error);
                });
        },

        // For dictionary Module
        wordData() {
            fetch('https://comp6062.liamstewart.ca/api/define?word=' + this.formData.word)
                .then(response => {
                    if (response.ok) {
                        return response.json();
                    } else {
                        console.log('Error!!!!. Please try again');
                    }
                })
                .then(data => {
                    this.formData.word = data.word;
                    this.formData.phonetic = data.phonetic;
                    this.formData.definition = data.definition;
                })
                .catch(error => {
                    console.log(error);
                });
        }
    },

    created() {
        this.fetchData();
        this.getWeather();
    }
});

app.mount('#app');
