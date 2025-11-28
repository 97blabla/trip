import dayjs from "dayjs"

export function formatMonthDay(date) {
    return dayjs(date).format("MM月DD日")
}
export function getDiffDate(startDate, endDate) {
    //直接使用dayjs中的diff方法，传入两个日期，返回相差的天数
    return dayjs(endDate).diff(startDate, "day")
}