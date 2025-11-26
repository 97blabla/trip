<template>
    <div class="tab-bar">
        <van-tabbar v-model="currentIndex" active-color="#ff9854" inactive-color="#000">
            <template v-for="(item,index) in tabbarData" >
                <van-tabbar-item badge="" :to="item.path" >
                    <span>{{item.text}}</span>
                    <template #icon>
                        <img v-if="currentIndex===index" :src="getAssetURL(item.imgActivate)" alt="">
                        <img v-else :src="getAssetURL(item.image)" alt="">
                    </template>
                </van-tabbar-item>
            </template>
        </van-tabbar>


        <!-- <template v-for="(item,index) in tabbarData" :key="index">
            <div class="tab-bar-item" 
                :class="{active:currentIndex===index}"
                @click="itemClick(index,item)"
                >
                <img v-if="currentIndex===index" :src="getAssetURL(item.imgActivate)" alt="">
                <img v-else :src="getAssetURL(item.image)" alt="">

                <span class="text">{{item.text}}</span>
            </div>
        </template> -->

</div>
</template>
<script setup>
import {ref} from 'vue'
import tabbarData  from '@/assets/data/tabbar.js';
import getAssetURL  from '@/utils/load_assets.js';


const currentIndex=ref(0)

</script>
<style lang="less" scoped>
.tab-bar{
    //局部修改样式 第一种方式
    --van-tabbar-item-icon-size: 24px;
    // 修改使用插槽的样式 覆盖默认样式
    img{
        height: 24px;
    }
    //找到类，对类中的cdd属性重写 不会生效 
    //因为scoped是局部作用域 icon是组件内部的属性
    //第二种方法 去掉scoped
    //第三种解决方法 找到子组件选择器加上deep 深度作用域
    :deep(--van-tabbar-item-icon){
        height: 24px;
    }
}

</style>