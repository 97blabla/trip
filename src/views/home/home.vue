<template>
    <div class="home">
        <homeNavBar></homeNavBar>
        <div class="banner">
            <img src="@/assets/img/home/banner.webp" alt="">
        </div>
        <homeSearchBox></homeSearchBox>
    </div>
</template>

<script setup>
import homeNavBar from '../home/cpns/home-nav-bar.vue';
import homeSearchBox from './cpns/home-search-box.vue';
import useHomeStore from '@/stores/modules/home';
//发送网络请求
//1、热门建议 这里直接发出网络请求
const homeStore=useHomeStore()
homeStore.fetchAllHotSuggestsData()



</script>
<style lang="less" scoped>
.banner{
    img{
        width: 100%;
        height: 200px;
    }
}


</style>



