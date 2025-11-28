<template>
<div class="city top-page">
    <!-- 强制重新挂载 -->
    <div class="top">
        <van-search
            v-model="searchValue"
            placeholder="城市/区域/位置"
            shape="round"
            show-action
            @click:clear="onClear"
            @cancel="cancelClick"
        />
        <van-tabs 
            v-model:active="tabActivate" 
            color="var(--primary-color)" 
            line-height="2px">
            <!-- 遍历获取数据内容 -->
            <template v-for="(value,key,index) in allCities" :key="index">
                <van-tab :title="value.title" :name="key"> </van-tab>
            </template>
        </van-tabs>
    </div>
    <div class="content">
        <!-- <city-group :group-city="currentGroup"/> -->
        <template v-for="(value,key,index) in allCities" :key="index">
            <!-- <h2 v-show="tabActivate===key">{{ value.title }}</h2> -->
            <city-group v-show="tabActivate===key" :group-city="value" ></city-group>
        </template>
    </div>
</div>
</template>

<script setup>
import { computed, ref} from 'vue'
import { useRouter } from 'vue-router'
import  useCityStore  from '@/stores/modules/city'
import { storeToRefs } from 'pinia'
import cityGroup from './cpns/city-group.vue'
const router = useRouter()
const searchValue = ref('')

const onClear = () => {
searchValue.value = ''
}

const cancelClick = () => router.back()

//tab切换
const tabActivate=ref()
//网络请求 城市的数据
// 在这里发送网络请求有缺点
// 网络请求太多，会影响性能
// 解决方法：把他封装到pinia里面

const cityStore=useCityStore()
cityStore.fetchAllCitiesData()
const {allCities}=storeToRefs(cityStore)

//获取选中标签后的数据 两个地方都取值就会变成不是响应式的
// 解决方法computed
const currentGroup=computed(()=>allCities.value[tabActivate.value])
const hotCitys=computed(()=>allCities.value.hot)
</script>

<!-- 屏蔽原生清除按钮 -->
<style lang="less" scoped>
.city {
    .top{
        position: relative;
        z-index: 9;
    }
    .content{
        height:calc(100vh - 98px);
        overflow-y: auto;
    }
}
</style>