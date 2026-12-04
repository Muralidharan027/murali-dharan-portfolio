import { defineConfig } from 'vite'
import { pagePaths } from './src/routes.ts'

export default defineConfig({
  base: process.env.PAGES_BASE_PATH || '/',
  plugins: [{
    name: 'portfolio-pages',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const index = bundle['index.html']
        if (index?.type !== 'asset') this.error('Portfolio entry page was not generated.')
        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: String(index.source).replace(
            /<title>.*?<\/title>/,
            '<meta name="robots" content="noindex" />\n    <title>404 | Page not found | Murali Dharan</title>',
          ),
        })
        for (const path of pagePaths) {
          if (path === '/') continue
          this.emitFile({ type: 'asset', fileName: path.slice(1) + 'index.html', source: index.source })
        }
      },
    },
  }],
})
