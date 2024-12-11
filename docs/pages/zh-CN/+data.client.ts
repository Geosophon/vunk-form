import { PageContext } from 'vike/types'
import { navigate } from 'vike/client/router'
export { data }
 

async function data (pageContext: PageContext) {
  const { urlOriginal } = pageContext
  if (urlOriginal.endsWith('/')) {
    navigate(urlOriginal.slice(0, -1))
  }
}

