import { mount, type VueWrapper } from '@vue/test-utils'
import type { Editor } from '@tiptap/vue-3'
import { afterEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import MarkdownEditor from '../MarkdownEditor.vue'
import MarkdownToolbar from '../MarkdownToolbar.vue'
import MarkdownView from '../MarkdownView.vue'
import { markdownToHtml } from '../../markdown'

const tick = () => new Promise((r) => setTimeout(r, 50))

let mounted: VueWrapper[] = []

async function mountEditor(props: Record<string, unknown> = {}, slots: Record<string, string> = {}) {
  const wrapper = mount(MarkdownEditor, { attachTo: document.body, props, slots })
  mounted.push(wrapper)
  await tick()

  return wrapper
}

function editorOf(wrapper: VueWrapper): Editor {
  return (wrapper.vm as unknown as { editor: Editor }).editor
}

afterEach(() => {
  mounted.forEach((wrapper) => wrapper.unmount())
  mounted = []
  document.body.innerHTML = ''
})

describe('defaults stay as they were', () => {
  it('draws the toolbar above the text, framed', async () => {
    const wrapper = await mountEditor()
    const root = wrapper.get('.vme-editor')

    expect(root.element.firstElementChild?.classList.contains('vme-toolbar')).toBe(true)
    expect(root.classes()).not.toContain('vme-editor--bare')
    expect(root.classes()).not.toContain('vme-editor--toolbar-bottom')
    expect(wrapper.findAll('.vme-toolbar-btn')).toHaveLength(6)
  })

  it('names the built-in buttons', async () => {
    const wrapper = await mountEditor({ toolbar: ['bold', 'link'], labels: { bold: 'Жирный' } })

    expect(wrapper.get('[data-toolbar-item="bold"]').attributes('aria-label')).toBe('Жирный')
    expect(wrapper.get('[data-toolbar-item="link"]').attributes('aria-label')).toBe('Link')
  })

  it('gives the written text the shared prose class', async () => {
    const wrapper = await mountEditor()

    expect(wrapper.find('.ProseMirror.vme-prose').exists()).toBe(true)
  })
})

describe('toolbar placement', () => {
  it('stands at the foot of the text when asked', async () => {
    const wrapper = await mountEditor({ toolbarPosition: 'bottom' })

    expect(wrapper.get('.vme-editor').classes()).toContain('vme-editor--toolbar-bottom')
    expect(wrapper.get('.vme-toolbar').classes()).toContain('vme-toolbar--bottom')
  })

  it('moves to a target elsewhere on the page', async () => {
    const target = document.createElement('div')
    target.id = 'dock'
    document.body.append(target)

    const wrapper = await mountEditor({ toolbarTarget: '#dock', fullscreenable: true })

    expect(wrapper.find('.vme-editor .vme-toolbar').exists()).toBe(false)
    expect(target.querySelector('.vme-toolbar')).not.toBeNull()
    // The fullscreen button belongs with a toolbar inside the editor.
    expect(target.querySelector('.vme-fullscreen-btn')).toBeNull()
  })

  it('is left out when not shown', async () => {
    const wrapper = await mountEditor({ showToolbar: false })

    expect(wrapper.find('.vme-toolbar').exists()).toBe(false)
  })
})

describe('buttons of your own', () => {
  it('draws them where the toolbar names them and runs them on the editor', async () => {
    let ran: Editor | null = null
    const wrapper = await mountEditor({
      toolbar: [
        { name: 'mention', label: 'Link a passage', text: '@', run: (editor: Editor) => (ran = editor) },
        'bold',
      ],
    })
    const items = wrapper.findAll('.vme-toolbar > li')
    const own = wrapper.get('[data-toolbar-item="mention"]')

    expect(items[0].find('[data-toolbar-item="mention"]').exists()).toBe(true)
    expect(own.attributes('aria-label')).toBe('Link a passage')
    expect(own.text()).toBe('@')

    await own.trigger('click')

    expect(ran).toBe(editorOf(wrapper))
  })

  it('shows them pressed and disabled as the editor says', async () => {
    const wrapper = await mountEditor({
      modelValue: 'text',
      toolbar: [
        {
          name: 'h2',
          label: 'Heading',
          icon: 'ri-h-2',
          run: (editor: Editor) => editor.chain().focus().toggleHeading({ level: 2 }).run(),
          isActive: (editor: Editor) => editor.isActive('heading', { level: 2 }),
        },
        { name: 'never', label: 'Never', run: () => {}, isDisabled: () => true },
      ],
    })

    await wrapper.get('[data-toolbar-item="h2"]').trigger('click')
    // Tiptap's Vue state catches up two animation frames after a transaction.
    await tick()

    expect(wrapper.get('[data-toolbar-item="h2"]').attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('[data-toolbar-item="never"]').attributes('disabled')).toBeDefined()
  })

  it('lets a button of your own named link take the built-in link button\'s place', async () => {
    const wrapper = await mountEditor({
      toolbar: ['bold', { name: 'link', label: 'Link', icon: 'ri-link', run: () => {} }],
    })

    expect(wrapper.findAll('[data-toolbar-item="link"]')).toHaveLength(1)
    expect(wrapper.find('.vme-link-popover-wrapper').exists()).toBe(false)
  })

  it('takes items before its own through a slot', async () => {
    const wrapper = await mountEditor(
      { toolbar: ['bold'] },
      { 'toolbar-start': '<li class="first"><button type="button">More</button></li>' },
    )

    expect(wrapper.findAll('.vme-toolbar > li')[0].classes()).toContain('first')
  })
})

describe('appearance', () => {
  it('draws the text alone and fills its parent when asked', async () => {
    const wrapper = await mountEditor({ appearance: 'bare', fill: true })

    expect(wrapper.get('.vme-editor').classes()).toEqual(
      expect.arrayContaining(['vme-editor--bare', 'vme-editor--fill']),
    )
  })
})

describe('MarkdownToolbar on its own', () => {
  it('drives an editor it is handed, wherever it stands', async () => {
    const Page = defineComponent({
      setup() {
        const editorRef = ref<InstanceType<typeof MarkdownEditor> | null>(null)

        return () =>
          h('div', [
            h(MarkdownEditor, { ref: editorRef, modelValue: 'word', showToolbar: false }),
            editorRef.value
              ? h(MarkdownToolbar, { editor: editorRef.value.editor, items: ['bold'], position: 'bottom' })
              : null,
          ])
      },
    })
    const wrapper = mount(Page, { attachTo: document.body })
    mounted.push(wrapper)
    await tick()
    await nextTick()

    const editor = (wrapper.findComponent(MarkdownEditor).vm as unknown as { editor: Editor }).editor
    editor.commands.selectAll()
    await wrapper.get('[data-toolbar-item="bold"]').trigger('click')
    await tick()

    expect(editor.getMarkdown()).toContain('**word**')
    expect(wrapper.get('[data-toolbar-item="bold"]').attributes('aria-pressed')).toBe('true')
    expect(wrapper.get('.vme-toolbar').classes()).toContain('vme-toolbar--bottom')
  })
})

describe('MarkdownView', () => {
  it('draws the elements the editor draws, under the same prose class', () => {
    const view = mount(MarkdownView, {
      props: { content: '## Title\n\n**So** is *love*.\n\n- one\n- two\n\n> quoted' },
    })

    expect(view.classes()).toEqual(expect.arrayContaining(['vme-prose', 'vme-view']))
    expect(view.find('h2').text()).toBe('Title')
    expect(view.find('strong').text()).toBe('So')
    expect(view.find('em').text()).toBe('love')
    expect(view.findAll('ul > li')).toHaveLength(2)
    expect(view.find('blockquote').text()).toBe('quoted')
  })

  it('matches what the editor holds for the same Markdown', async () => {
    const source = '**So** is [a link](https://example.com).'
    const wrapper = await mountEditor({ modelValue: source })

    expect(markdownToHtml(source)).toBe(editorOf(wrapper).getHTML())
  })

  it('does not pass raw HTML or script links through', () => {
    const html = markdownToHtml('<script>alert(1)</script>\n\n[x](javascript:alert(1))')

    expect(html).not.toContain('<script')
    expect(html).not.toContain('javascript:')
  })

  it('reports a press on a link and lets the page take it', async () => {
    const view = mount(MarkdownView, { props: { content: '[John 3:16](https://example.com/JHN.3.16)' } })

    await view.get('a').trigger('click')

    expect(view.emitted('link')?.[0][0]).toBe('https://example.com/JHN.3.16')
  })
})
