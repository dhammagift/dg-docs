// EN now mirrors RU's file set/slugs exactly (docs/dhamma/*, docs/user/*) — same page under
// both locales, needed so the navbar language switcher (src/clientModules/langSwitch.js)
// can stay on the same page across languages. Two branches here, not two sidebar files, only
// because the category/link LABELS differ; docusaurus.config.js selects the ru build via the
// same env var.
const RU_BUILD = process.env.DOCS_BUILD_LOCALE === 'ru';

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  mainSidebar: RU_BUILD
    ? [
        'index',
        {
          type: 'category',
          label: 'Дхамма',
          collapsed: false,
          className: 'dg-cat-dhamma',
          items: ['dhamma/sutta', 'dhamma/principles', 'dhamma/rationale', 'dhamma/glossary', 'dhamma/uposatha'],
        },
        {
          type: 'category',
          label: 'Помощь пользователю',
          collapsed: false,
          className: 'dg-cat-user',
          items: [
            'user/index',
            {
              type: 'category',
              label: 'Сайт',
              collapsed: false,
              items: [
                'user/multitool',
                'user/search',
                'user/read',
                'user/compare',
                'user/toc',
                'user/dictionary',
                'user/tts',
                'user/login',
                'user/memo',
                'user/settings',
                'user/quickmodal',
                'user/hotkeys',
                'user/translator',
              ],
            },
            {
              type: 'category',
              label: 'Приложения и расширения',
              collapsed: false,
              items: [
                'user/dhamma-gift-app',
                'user/browser-extension',
                'user/telegram-bot',
                'user/podcasts',
                'user/ai',
                'user/pwa',
                {
                  // /apps is a page of the main app, not of this docs build: same escape as the API link below.
                  type: 'link',
                  label: 'Все приложения',
                  href: 'pathname:///apps',
                  autoAddBaseUrl: false,
                },
              ],
            },
            'user/policies',
            'user/cite',
          ],
        },
        {
          type: 'category',
          label: 'Технические детали',
          collapsed: false,  // open like the rest (owner 2026-11-01: MCP and the voice API are down to earth, readers may not notice a folded section)
          className: 'dg-cat-tech',
          items: [
            'tech/installation', 'tech/offline-db', 'tech/mcp', 'tech/voice-api',
            {
              // /api-docs/ is served by the same Express app as the docs build itself, at
              // the site root, not under this build's own baseUrl (/docs/ or /ru/docs/).
              // The `pathname://` prefix + autoAddBaseUrl:false make Docusaurus's sidebar
              // <Link> treat this as a plain external-style link (full navigation, no
              // baseUrl prefix, not checked by onBrokenLinks) so it resolves correctly on
              // prod/test/any mirror.
              type: 'link',
              label: 'API',
              href: 'pathname:///api-docs/',
              autoAddBaseUrl: false,
            },
          ],
        },
      ]
    : [
        'index',
        {
          type: 'category',
          label: 'Dhamma',
          collapsed: false,
          className: 'dg-cat-dhamma',
          items: ['dhamma/sutta', 'dhamma/principles', 'dhamma/rationale', 'dhamma/glossary', 'dhamma/uposatha'],
        },
        {
          type: 'category',
          label: 'User Help',
          collapsed: false,
          className: 'dg-cat-user',
          items: [
            'user/index',
            {
              type: 'category',
              label: 'Site',
              collapsed: false,
              items: [
                'user/multitool',
                'user/search',
                'user/read',
                'user/compare',
                'user/toc',
                'user/dictionary',
                'user/tts',
                'user/login',
                'user/memo',
                'user/settings',
                'user/quickmodal',
                'user/hotkeys',
                'user/translator',
              ],
            },
            {
              type: 'category',
              label: 'Apps & Extensions',
              collapsed: false,
              items: [
                'user/dhamma-gift-app',
                'user/browser-extension',
                'user/telegram-bot',
                'user/podcasts',
                'user/ai',
                'user/pwa',
                {
                  // /apps is a page of the main app, not of this docs build: same escape as the API link below.
                  type: 'link',
                  label: 'All apps',
                  href: 'pathname:///apps',
                  autoAddBaseUrl: false,
                },
              ],
            },
            'user/policies',
            'user/cite',
          ],
        },
        {
          type: 'category',
          label: 'Tech',
          collapsed: false,  // open like the rest (owner 2026-11-01: MCP and the voice API are down to earth, readers may not notice a folded section)
          className: 'dg-cat-tech',
          items: [
            'tech/installation',
            'tech/offline-db',
            'tech/mcp',
            'tech/voice-api',
            {
              type: 'link',
              label: 'API',
              href: 'pathname:///api-docs/',
              autoAddBaseUrl: false,
            },
          ],
        },
      ],
};

export default sidebars;
