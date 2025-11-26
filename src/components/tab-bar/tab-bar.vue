<template>
    <div class="tab-bar">
        <template v-for="(item,index) in tabbarData" :key="index">
            <div class="tab-bar-item" 
                :class="{active:currentIndex===index}"
                @click="itemClick(index,item)"
                >
                <img v-if="currentIndex===index" :src="getAssetURL(item.imgActivate)" alt="">
                <img v-else :src="getAssetURL(item.image)" alt="">

                <span class="text">{{item.text}}</span>
            </div>
        </template>

</div>
</template>
<script setup>
import {ref} from 'vue'
import { useRouter,useRoute } from 'vue-router';
import tabbarData  from '@/assets/data/tabbar.js';
import getAssetURL  from '@/utils/load_assets.js';


const currentIndex=ref(0)
const router=useRouter()
const route = useRoute()

const itemClick = (index, item) => {
    currentIndex.value = index
    router.push(item.path)
}


</script>
<style lang="less" scoped>
.tab-bar{
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    // min-width: 0;
    height: 60px;
    display: flex;
    border-top: 1px solid #ccc;

    .tab-bar-item{
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
    
        &.active{
        color: var(--primary-color);
    }
}
    .text{
        font-size: 12px;
        margin-top: 2px;
    }
    img{
        width: 24px;
        height: 24px;
        &.active{
        color: var(--primary-color);
    }
}}

</style>