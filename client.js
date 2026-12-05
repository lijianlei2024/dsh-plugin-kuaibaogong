window.__ModuleLoader__.load({
  id: '@local/kuaibaogong',
  factory(require) {
    const { createElement: h, useState, useEffect } = require('react')
    const NS = 'kuaibaogong'
    const PANEL_ID = 'kuaibaogong'
    const SERVICE = 'https://kuaibaogong.iepose.cn/'
    const DICT = {
      en: { title: 'Kuaibaogong', open: 'Open workshop', login: 'Sign in with your workshop account.' },
      zh: { title: '快报工', open: '进入正式工作台', login: '使用车间账号登录，进行图纸制单、打印和报工。' },
    }
    DICT['zh-CN'] = DICT.zh

    function KuaibaogongPanel({ t }) {
      return h('section', { style: { padding: '32px', color: 'inherit' } },
        h('h2', null, t('title')),
        h('p', null, t('login')),
        h('a', { href: SERVICE, target: '_blank', rel: 'noopener noreferrer', style: {
          display: 'inline-block', background: '#126b59', color: '#fff',
          padding: '9px 16px', borderRadius: '7px', textDecoration: 'none'
        } }, t('open')))
    }

    function KuaibaoMark({ size = 18 }) {
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 36 36',
          fill: 'currentColor',
          'aria-hidden': true,
          focusable: 'false',
          style: { display: 'block' },
        },
        h(
          'g',
          { transform: 'translate(18 18) skewY(-8) skewX(-24) scale(1.12) translate(-18 -18)' },
          h('rect', { x: 9.6, y: 9, width: 16.4, height: 5, rx: 1.1 }),
          h('rect', { x: 9.6, y: 16, width: 12.3, height: 5, rx: 1.1 }),
          h('rect', { x: 9.6, y: 23, width: 8.2, height: 5, rx: 1.1 }),
        ),
      )
    }

    function SidebarMark({ size }) {
      return h(KuaibaoMark, { size: size })
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, DICT), 'kuaibaogong: locale')

        const translate = (key, vars) => ctx.locale.bind(NS)(key, vars)

        function Panel() {
          const [, setVersion] = useState(0)
          useEffect(() => ctx.locale.subscribe(() => setVersion((v) => v + 1)), [ctx])
          return h(KuaibaogongPanel, { t: translate })
        }

        /* 左侧栏入口：单击切到中央主栏的快报工面板。 */
        ctx.slots.inject('main', () => ctx.slots.register({ name: 'main', key: PANEL_ID }, Panel))

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 7,
              label: () => ctx.locale.bind(NS)('title'),
            },
            SidebarMark,
          ),
        )
      },
    }
  },
})
