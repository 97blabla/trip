import { defineStore } from "pinia";
import { getCityAll } from "@/services/modules/city";
const useCityStore = defineStore("city", {
    state: () => ({
        allCities: {},
        //设置一个默认值
        currentCity: { cityName: "上海" }
    }),
    actions: {
        async fetchAllCitiesData() {
            const res = await getCityAll()
            this.allCities = res.data
        }
    }
})
export default useCityStore