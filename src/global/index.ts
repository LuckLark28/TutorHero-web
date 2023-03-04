import type { App } from 'vue';

import {registerElementPlus} from './element-plus'

export function globalRegister (app: App): void {
    registerElementPlus(app)
}
