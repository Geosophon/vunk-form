import { sleep } from '@vunk/core/shared/utils-promise'
import testJson from './test.json'
export const rTestList = async () => {
  await sleep(5000)
  return testJson.map(item => {
    return {
      value: item.id,
      label: item.name,
    }
  })
}
