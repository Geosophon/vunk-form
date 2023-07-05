import type { BasicSource, __VkfTemplatesLayout, __VkfTemplatesDefault } from '@vunk/form'

export interface TestTemplateKSource extends BasicSource {
  templateType: 'TestTemplateK'
  value: string
}

export type Source<P extends string = string> =  
  __VkfTemplatesDefault.Source<P>
| __VkfTemplatesLayout.ElRowSource<Source<P>> 
| __VkfTemplatesLayout.ElColSource<Source<P>> 
| __VkfTemplatesLayout.VkfFlexSource<Source<P>>
| TestTemplateKSource
