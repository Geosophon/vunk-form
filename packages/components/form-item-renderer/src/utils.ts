import { BasicSource } from '@vunk-form/shared'
import { Func } from '@vunk/core'
import { noop } from '@vunk/shared/function'

export const genInputEffectFunc: Func<
  [any], BasicSource['inputEffect']
> = (inputEffectRaw: any) => { 

  if (!inputEffectRaw) {
    return 
  }

  if (typeof inputEffectRaw === 'function') {
    return inputEffectRaw
  } 
  
  if (typeof inputEffectRaw === 'string') {
    const inputEffect = new Function('value', 'context', inputEffectRaw)
    return inputEffect
  }

  return noop
}

