import { defineStore } from "pinia";
import { getHomeSuggests } from "@/services/modules/home";
const useHomeStore = defineStore("hotSuggests", {
    state: () => ({
        hotSuggests: [],
        categories: []
    }),
    actions: {
        async fetchAllHotSuggestsData() {
            const res = await getHomeSuggests()
            this.hotSuggests = res.data
        }
    }
})
export default useHomeStore