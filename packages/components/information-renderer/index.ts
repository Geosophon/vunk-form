import { createStrategyRenderer } from '@vunk/core/components/strategy-renderer'



const StrategyRenderer = createStrategyRenderer('@vunk/form:information')


export const VkfInformationRenderer = StrategyRenderer.Renderer
export const VkfInformationTemplates = StrategyRenderer.Templates
export const VkfInformationData = StrategyRenderer.Data
export const VkfInformationTemplate = StrategyRenderer.Template

export const useInformationData = StrategyRenderer.useData