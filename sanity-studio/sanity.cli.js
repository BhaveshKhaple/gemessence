import {defineCliConfig} from 'sanity/cli'

const production = process.env.SANITY_STUDIO_DATASET === 'production'

export default defineCliConfig({
  api: {projectId: 'ni1oz9ks', dataset: production ? 'production' : 'preview'},
  deployment: {appId: production ? 'li44ih05dqfdht5110d4ou51' : 'xjictfhas7ai4c0u4bcdg5f7'},
})
