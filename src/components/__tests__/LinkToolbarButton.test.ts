import { mount, type VueWrapper } from '@vue/test-utils'
import type { Editor } from '@tiptap/vue-3'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import MarkdownEditor from '../MarkdownEditor.vue'

const tick = () => new Promise((r) => setTimeout(r, 50))

let mounted: VueWrapper[] = []

async function mountEditor(props: Record<string, unknown> = {}) {
  const wrapper = mount(MarkdownEditor, { attachTo: document.body, props: { toolbar: ['link'], ...props } })
  mounted.push(wrapper)
  await tick()

  return wrapper
}

function editorOf(wrapper: VueWrapper): Editor {
  return (wrapper.vm as unknown as { editor: Editor }).editor
}

function press(element: Element): void {
  element.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }))
}

function field(wrapper: VueWrapper, name: 'text' | 'href'): HTMLInputElement {
  return wrapper.get(`[data-link-${name}]`).element as HTMLInputElement
}

async function type(wrapper: VueWrapper, name: 'text' | 'href', value: string): Promise<void> {
  await wrapper.get(`[data-link-${name}]`).setValue(value)
}

afterEach(() => {
  mounted.forEach((wrapper) => wrapper.unmount())
  mounted = []
  document.body.innerHTML = ''
})

describe('link menu', () => {
  it('offers to add a link, and to edit or remove one under the caret', async () => {
    const wrapper = await mountEditor({ modelValue: 'see [site](https://example.com) here' })

    await wrapper.get('.vme-link-btn').trigger('click')
    expect(wrapper.findAll('[role="menuitem"]').map((row) => row.text())).toEqual([
      expect.stringContaining('Add link'),
    ])
    await wrapper.get('.vme-link-btn').trigger('click')

    editorOf(wrapper).commands.setTextSelection(7)
    await tick()
    await wrapper.get('.vme-link-btn').trigger('click')

    const rows = wrapper.findAll('[role="menuitem"]')
    expect(rows[0].text()).toContain('Edit link')
    expect(rows[1].text()).toBe('Remove link')

    press(rows[1].element)
    await nextTick()

    expect(editorOf(wrapper).getMarkdown()).toBe('see site here')
  })

  it('opens the dialog over the selection, its words as the text', async () => {
    const wrapper = await mountEditor({ modelValue: 'Some words here' })
    editorOf(wrapper).commands.setTextSelection({ from: 6, to: 11 })

    await wrapper.get('.vme-link-btn').trigger('click')
    press(wrapper.get('[data-link-add]').element)
    await tick()

    expect(wrapper.get('.vme-link-dialog').attributes('aria-label')).toBe('Add link')
    expect(field(wrapper, 'text').value).toBe('words')
    expect(field(wrapper, 'href').value).toBe('')
    expect(document.activeElement).toBe(field(wrapper, 'href'))
    expect(wrapper.get('[data-link-save]').attributes('disabled')).toBeDefined()
  })
})

describe('link dialog', () => {
  async function openDialog(wrapper: VueWrapper): Promise<void> {
    editorOf(wrapper).storage.linkDialog.open?.()
    await tick()
  }

  it('links the selection with the address given', async () => {
    const wrapper = await mountEditor({ modelValue: 'Some words here' })
    editorOf(wrapper).commands.setTextSelection({ from: 6, to: 11 })
    await openDialog(wrapper)

    await type(wrapper, 'href', 'https://example.com')
    await wrapper.get('[data-link-save]').trigger('click')

    expect(editorOf(wrapper).getMarkdown()).toBe('Some [words](https://example.com) here')
    expect(wrapper.find('.vme-link-dialog').exists()).toBe(false)
  })

  it('rewrites the text of an existing link and its address on Enter', async () => {
    const wrapper = await mountEditor({ modelValue: 'see [site](https://a.test) here' })
    editorOf(wrapper).commands.setTextSelection(7)
    await openDialog(wrapper)

    expect(field(wrapper, 'text').value).toBe('site')
    expect(field(wrapper, 'href').value).toBe('https://a.test')

    await type(wrapper, 'text', 'the site')
    await type(wrapper, 'href', 'https://b.test')
    await wrapper.get('[data-link-href]').trigger('keydown', { key: 'Enter' })

    expect(editorOf(wrapper).getMarkdown()).toBe('see [the site](https://b.test) here')
  })

  it('inserts the address as its own text at a bare caret', async () => {
    const wrapper = await mountEditor({ modelValue: 'Go ' })
    editorOf(wrapper).commands.setTextSelection(4)
    await openDialog(wrapper)

    await type(wrapper, 'href', 'https://example.com')
    await wrapper.get('[data-link-save]').trigger('click')

    expect(editorOf(wrapper).getMarkdown()).toBe('Go [https://example.com](https://example.com)')
  })

  it('takes the link off when saved without an address', async () => {
    const wrapper = await mountEditor({ modelValue: 'see [site](https://a.test) here' })
    editorOf(wrapper).commands.setTextSelection(7)
    await openDialog(wrapper)

    await type(wrapper, 'href', '')
    await wrapper.get('[data-link-save]').trigger('click')

    expect(editorOf(wrapper).getMarkdown()).toBe('see site here')
  })

  it('cancels with Escape, before anything around the editor hears it', async () => {
    const outside = vi.fn()
    document.addEventListener('keydown', outside)
    const wrapper = await mountEditor({ modelValue: 'Some words' })
    editorOf(wrapper).commands.setTextSelection({ from: 1, to: 5 })
    await openDialog(wrapper)

    await wrapper.get('[data-link-href]').trigger('keydown', { key: 'Escape' })

    expect(wrapper.find('.vme-link-dialog').exists()).toBe(false)
    expect(outside).not.toHaveBeenCalled()
    expect(editorOf(wrapper).getMarkdown()).toBe('Some words')
    document.removeEventListener('keydown', outside)
  })
})

describe('unsafe addresses', () => {
  it('will not save a javascript: address', async () => {
    const wrapper = await mountEditor({ modelValue: 'Some words' })
    editorOf(wrapper).commands.setTextSelection({ from: 1, to: 5 })
    editorOf(wrapper).storage.linkDialog.open?.()
    await tick()

    await type(wrapper, 'href', 'javascript:alert(1)')
    expect(wrapper.get('[data-link-save]').attributes('disabled')).toBeDefined()

    await wrapper.get('[data-link-href]').trigger('keydown', { key: 'Enter' })
    expect(editorOf(wrapper).getMarkdown()).toBe('Some words')
  })

  it('shows but never opens an unsafe address in the bubble', async () => {
    const wrapper = await mountEditor({ modelValue: 'x' })
    const editor = editorOf(wrapper)
    editor
      .chain()
      .focus()
      .insertContentAt(1, { type: 'text', text: 'bad', marks: [{ type: 'link', attrs: { href: 'javascript:alert(1)' } }] })
      .setTextSelection(2)
      .run()
    await tick()

    const shown = wrapper.find('.vme-link-bubble-href')
    if (shown.exists()) {
      expect(shown.element.tagName).toBe('SPAN')
      expect(shown.attributes('href')).toBeUndefined()
    }
    expect(wrapper.find('.vme-link-bubble a').exists()).toBe(false)
  })
})

describe('link bubble', () => {
  it('shows the address of the link at the caret, and edits or removes it', async () => {
    const wrapper = await mountEditor({ modelValue: 'see [site](https://a.test) here' })
    const editor = editorOf(wrapper)

    editor.commands.focus()
    editor.commands.setTextSelection(2)
    await tick()
    expect(wrapper.find('.vme-link-bubble').exists()).toBe(false)

    editor.commands.setTextSelection(7)
    await tick()

    const href = wrapper.get('.vme-link-bubble-href')
    expect(href.text()).toBe('https://a.test')
    expect(href.attributes('target')).toBe('_blank')

    await wrapper.get('[data-link-edit]').trigger('click')
    await tick()

    expect(wrapper.find('.vme-link-dialog').exists()).toBe(true)
    expect(wrapper.find('.vme-link-bubble').exists()).toBe(false)

    await wrapper.get('[data-link-cancel]').trigger('click')
    await tick()
    await wrapper.get('[data-link-remove]').trigger('click')

    expect(editor.getMarkdown()).toBe('see site here')
  })

  it('copies the address', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const wrapper = await mountEditor({ modelValue: '[site](https://a.test)' })
    const editor = editorOf(wrapper)

    editor.commands.focus()
    editor.commands.setTextSelection(2)
    await tick()
    await wrapper.get('[data-link-copy]').trigger('click')
    await tick()

    expect(writeText).toHaveBeenCalledWith('https://a.test')
    expect(wrapper.get('[data-link-copy]').attributes('aria-label')).toBe('Copied')
  })
})
