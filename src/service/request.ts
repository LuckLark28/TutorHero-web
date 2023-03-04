import axios, { type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios"

// HY 并没有什么实际的含义
interface HYRequestInterceptors<T=AxiosResponse> {
    requestInterceptor?: (config: InternalAxiosRequestConfig) => InternalAxiosRequestConfig
    requestInterceptorCatch?: (error: any) => any
    responseInterceptor?: (res: T) => T
    responseInterceptorCatch?: (error: any) => any
}

interface HYRequestConfig<T = AxiosResponse> extends InternalAxiosRequestConfig {
    interceptors?: HYRequestInterceptors<T>
}

class HTTPRequest {

    instance: AxiosInstance
    interceptors?: HYRequestInterceptors

    constructor(config: HYRequestConfig) {
        this.instance = axios.create(config)
        this.interceptors = config.interceptors

        // 对象维度的 interceptor
        this.instance.interceptors.request.use(this.interceptors?.requestInterceptor, this.interceptors?.requestInterceptorCatch)
        this.instance.interceptors.response.use(this.interceptors?.responseInterceptor, this.interceptors?.responseInterceptorCatch)

        // 全局维度的 interceptor
        this.instance.interceptors.request.use(config => {
            return config
        }, error => {
            return error
        })

        this.instance.interceptors.response.use(res => {
            return res.data
        }, error => {
            return error
        })
    }

    request<T>(config: HYRequestConfig<T>): Promise<T> {
        return new Promise((resolve, reject) => {
            // 单个请求维度的 interceptor
            if (config.interceptors?.requestInterceptor) {
                config = config.interceptors.requestInterceptor(config)
            }

            this.instance.request<any, T>(config)
                .then(res => {
                    // 单个请求纬度的 response interceptor
                    if (config.interceptors?.responseInterceptor) {
                        res = config.interceptors.responseInterceptor(res)
                    }
                    resolve(res)
                })
                .catch(err => {
                    reject(err)
                })
        })
    }

    get() {

    }

    post() {

    }
}

export default HTTPRequest
