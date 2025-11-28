<template>
    <div class="search-box">
        <div class="location">
            <div class="city" @click="cityClick">{{ currentCity?.cityName }}</div>
            <div class="position" @click="positionClick">
                <span class="text">我的位置</span>
                <img src="@/assets/img/home/icon_location.png" alt="">
            </div>
        </div>
        <!-- 日期范围 -->
        <div class="section date-range" @click="showCalender=true">
            <div class="start">
                <div class="date">
                    <span class="tip">入住</span>
                    <span class="time">{{startDate}}</span>
                </div>
                <div class="stay">共{{stayCount}}晚</div>
            </div>
            <div class="end">
                <div class="date">
                    <span class="tip">离店</span>
                    <span class="time">{{endDate}}</span>
                </div>
            </div>
        </div>
        <van-calendar 
        v-model:show="showCalender" 
        type="range"
        color="var(--primary-color)"
        :round="false"
        @confirm="onConfirm" 
        />
        <div class="section price-counter bottom-gray-line">
            <div class="start">价格不限</div>
            <div class="end">人数不限</div>
        </div>
        <div class="section keyword bottom-gray-line">关键字/位置/民宿名</div>
        <div class="section hot-suggest">
            <template v-for="(item,index) in hotSuggests" :key="index">
                <div 
                class="item"
                :style="{color:item.tagText.color, background:item.tagText.background.color}"
                >
                {{ item.tagText.text }}
            </div>
            </template>

        </div>

    </div>
</template>
<script setup>
import useCityStore from '@/stores/modules/city'
import { storeToRefs } from 'pinia'
import { useRouter } from 'vue-router'
import { ref } from 'vue'
import { formatMonthDay ,getDiffDate} from '@/utils/format_Date' 
import useHomeStore from '@/stores/modules/home'

const router=useRouter()
//热门建议
const homeStore =useHomeStore()
const {hotSuggests}=storeToRefs(homeStore)






const cityClick=()=>{
    //跳转页面 city页面应该占据整个页面
    router.push("/city")
}
const positionClick = () => {
    navigator.geolocation.getCurrentPosition(res=>{
        console.log("获取位置成功",res)
    },err=>{
        console.log("获取位置失败",err)
    },{
        enableHighAccuracy:true,
        timeout:5000,
        maximumAge:0
    }
)
}
//当前城市
const cityStore=useCityStore()
const {currentCity}=storeToRefs(cityStore)
//当前时间
const nowDate=new Date()
const newDate=new Date()
newDate.setDate(nowDate.getDate()+1)

const startDate=ref(formatMonthDay(nowDate))
//明天的时间
const endDate=ref(formatMonthDay(newDate))
//计算停留时间
const stayCount=ref(getDiffDate(nowDate,newDate))

//日历
const showCalender=ref(false)
const onConfirm=(value)=>{
    const selectStartDate=value[0]
    const selectEndDate=value[1]
    startDate.value=formatMonthDay(selectStartDate)
    endDate.value=formatMonthDay(selectEndDate)
    showCalender.value=false
    stayCount.value=getDiffDate(selectStartDate,selectEndDate)
}
</script>


<style lang="less" scoped>
//修改日历高度 沾满全屏
.search-box{
    --van-calendar-popup-height:100%
}
.location{
    display: flex;
    align-items: center;
    height: 44px;
    padding: 0 30px;
    .city{
        flex: 1;
        font-size: 15px;
        color: #333;
    }
    .position{
        width:80px;
        display: flex;
        align-items: center;
        .text{
            position: relative;
            top: 2px;
            font-size: 14px;
            color: #666;
        }
        img{
            margin-left: 5px;
            width: 18px;
            height: 18px;
        }
    }
}

.section{
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    padding: 0 20px;
    color: #999;
    height: 44px;
    .start{
        flex: 1;
        display: flex;
        align-items: center;
        height: 44px;
    }
    .end{
        min-width: 30%;
        padding-left: 20px;
        
    }
    .date{
        display: flex;
        flex-direction: column;
        .tip{
            font-size: 12px;
            color: #999;
        }
        .time{
            margin-top: 3px;
            color: #333;
            font-size: 15px;
            font-weight: 500;
        }
    }
}
.date-range{
    height: 44px;
    .stay{
        flex: 1;
        text-align: center;
        font-size: 12px;
        color: #666;
    }

}
.price-counter{
    .start{
        border-right: 1px solid #eee;
    }
}

.hot-suggest{
    .item{
        padding: 4px 8px;
        border-radius: 3px;
        margin: 5px 3px;
    }
}
</style>