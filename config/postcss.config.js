const autoprefixer = require('autoprefixer');
const purgeCSSPlugin = require('@fullhuman/postcss-purgecss');

module.exports = {
    plugins: [
        autoprefixer(),
        purgeCSSPlugin({
            content: ['./hugo_stats.json'],
            extractors: [
                {
                    extractor: (content) => {
                        const els = JSON.parse(content).htmlElements;
                        return els.tags.concat(els.classes, els.ids);
                    },
                    extensions: ['json']
                }
            ],
            dynamicAttributes: [
                'aria-expanded',
                'data-bs-popper',
                'data-bs-target',
                'data-bs-theme',
                'data-dark-mode',
                'data-global-alert',
                'data-pane', // tabs.js
                'data-popper-placement',
                'data-sizes',
                'data-toggle-tab', // tabs.js
                'id',
                'size',
                'type'
            ],
            safelist: {
                standard: [
                    'active',
                    'btn-clipboard', // clipboards.js
                    'clipboard', // clipboards.js
                    'disabled',
                    'hidden',
                    'modal-backdrop', // search-modal.js
                    'selected', // search-modal.js
                    'show',
                    'img-fluid',
                    'blur-up',
                    'lazyload',
                    'lazyloaded',
                    'alert-link',
                    'container-fw ',
                    'container-lg',
                    'container-fluid',
                    'offcanvas-backdrop',
                    'figcaption',
                    'dl',
                    'dt',
                    'dd',
                    'showing',
                    'hiding',
                    'page-item',
                    'page-link',
                    'not-content',
                    'code',
                    'kbd',
                    'mark',
                    'pre',
                    'samp'
                ],
                // These wrappers can be added by code, diagram, and math renderers.
                greedy: [/^(?:chroma|highlight|expressive-code|diagram|diagram-kroki-mermaid|math-block|math-inline)$/]
            }
        })
    ]
};
