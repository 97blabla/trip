import xtRequest from "../request/index"
export function getCityAll() {
    return xtRequest.get({
        url: "city/all"
    })
}
