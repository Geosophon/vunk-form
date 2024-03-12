import { restFetch } from '@skzz/platform/shared/fetch/platform'
import { restFetch as publicRestFetch } from '@skzz/platform/shared/fetch/public'

restFetch.baseURL = import.meta.env.VITE_BASE_API
publicRestFetch.baseURL = import.meta.env.VITE_BASE_URL + '/data'

restFetch.requestThen = res => res
