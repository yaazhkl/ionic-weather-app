import axios from 'axios';

export default class WeatherService {
    url : string;

    constructor(url : string){
        this.url = url;
    }

    async getWeather(){
        const response = await axios.get(this.url);
        return response;
    }
}