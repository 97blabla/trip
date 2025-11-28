import axios from 'axios'
import { BASE_URL, TIMEOUT } from './config'

class XTRequst {
    constructor(baseURL, timeout = 10000) {
        this.instance = axios.create({
            baseURL,  // 修正：去掉下划线，保持参数名一致
            timeout
        })
    }

    request(config) {
        return new Promise((resolve, reject) => {
            this.instance.request(config).then(res => {
                resolve(res.data)
            }).catch(err => {
                reject(err)
            })
        })
    }

    get(config) {
        return this.request({ ...config, method: "get" })
    }

    post(config) {
        return this.request({ ...config, method: "post" })
    }
}

export default new XTRequst(BASE_URL, TIMEOUT)