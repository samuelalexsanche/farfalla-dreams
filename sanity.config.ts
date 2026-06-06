'use client'

import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'

import { apiVersion, dataset, projectId } from './src/sanity/env'
import { schema } from './src/sanity/schemas'
import { structure } from './src/sanity/structure'

// Configuración del Sanity Studio embebido en /studio.
export default defineConfig({
  basePath: '/studio',
  projectId: projectId || 'placeholder',
  dataset,
  title: 'Farfalla Dreams — Administrador',
  schema,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
})
