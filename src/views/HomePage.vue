<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Weather<span style="color: blue">App</span></ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
      <ion-header collapse="condense">
        <ion-toolbar>
          <ion-title size="large">Blank</ion-title>
        </ion-toolbar>
      </ion-header>

      <div id="container">
        <ion-button style="margin:20px;" @click="getData">
          Show Data
        </ion-button>

        <table border="2" width="100%">
          <tr style="background-color: grey;">
            <th>Waktu</th>
            <th>Suhu</th>
          </tr>

          <tr v-for="(item, index) in weatherData" :key="index">
            <td>{{ item.time }}</td>
            <td>{{ item.temperature }}</td>
          </tr>
        </table>
      </div>
    </ion-content>
  </ion-page>
</template>

<script lang="ts">
import { IonContent, 
IonHeader, 
IonPage, 
IonTitle, 
IonToolbar } from '@ionic/vue';
import WeatherService from '@/service/WeatherService';
import { defineComponent } from 'vue';

let service : any;

  export default defineComponent({
    name : 'HomePage',

    data () {
      return{
        weatherData : [] as any []
      }
    },

    methods : {
      async getData(){
        service = new WeatherService('https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m');

        const response = await service.getWeather();
        const waktu = response.data.hourly.time;
        const suhu = response.data.hourly.temperature_2m;

        this.weatherData = waktu.map((item : string, index : number) =>{
          return{
            time : item,
            temperature : suhu[index]
          }
        })
      }
    },
    components : {
      IonContent, 
      IonHeader, 
      IonPage, 
      IonTitle, 
      IonToolbar
    }

  
  })

</script>

<style scoped>
  table {
    
    border-collapse: collapse;
  }

  th,td {
    padding : 18px;
    text-align: center;
  }
</style>
