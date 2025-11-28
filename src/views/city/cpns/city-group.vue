<template>
<div class="city-group">
    <!-- //这里相当于多了一个组 -->
    <van-index-bar :index-list="indexList">
        <van-index-anchor index="热门"></van-index-anchor>
        <div class="list">
            <template v-for="(city,index) in groupCity.hotCities">
            <div class="city" @click="cityClick(city)">{{ city.cityName }}</div>
        </template>
        </div>
        <template v-for="(group,index) in groupCity.cities" :key="index">
            <van-index-anchor :index="group.group"></van-index-anchor>
            <template v-for="(city,indey) in group.cities" :key="indey">
                <van-cell :title="city.cityName"  @click="cityClick(city)"/>
            </template> 
        </template>
    </van-index-bar>
        
</div>
</template>
<script setup>
import { computed } from 'vue';
import {  useRouter } from 'vue-router';
import { defineProps,defineEmits } from 'vue';
import useCityStore from '@/stores/modules/city';
const router=useRouter()

const emit=defineEmits(["cityClick"])
const props=defineProps({
    groupCity:{
        type:Object,
        default:()=>{
            return {}
        }
    }
})
const indexList=computed(()=>{
    const list=props.groupCity.cities.map(item=>item.group)
    // 把#放到最前面
    list.unshift("#")
    return list
})
//监听城市的点击事件
const cityStore=useCityStore()
const cityClick=(city)=>{
    // 把城市的名字传递给父组件 pinia好处
    cityStore.currentCity=city
    router.back()
    

}
</script>
<style lang="less" scoped>
.list{
    display: flex;
    justify-content: space-around;
    padding-right:25px ;
    padding:10px;
    // 换行
    flex-wrap: wrap;
    .city{
        width:70px;
        height: 28px;
        line-height: 28px;
        font-size: 12px;
        text-align: center;
        background-color: bisque;
        margin: 10px 0;
        border-radius: 14px;
        color: black;
    }
}
</style>
