import { defineCliConfig } from 'sanity/cli'

import { dataset, projectId } from './src/sanity/env'

export default defineCliConfig({
  api: { projectId, dataset },
  // Permite importar archivos .ts grandes en el Studio
  autoUpdates: true,
})
