import { mount, type VueWrapper } from '@vue/test-utils'
import type { Editor } from '@tiptap/vue-3'
import { afterEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { markdownToHtml } from '../../markdown'
import MarkdownEditor from '../MarkdownEditor.vue'

const tick = () => new Promise((r) => setTimeout(r, 50))

let mounted: VueWrapper[] = []

async function mountEditor(props: Record<string, unknown> = {}) {
  const wrapper = mount(MarkdownEditor, { attachTo: document.body, props })
  mounted.push(wrapper)
  await tick()

  return wrapper
}

function editorOf(wrapper: VueWrapper): Editor {
  return (wrapper.vm as unknown as { editor: Editor }).editor
}

/** The Markdown an editor opened on `markdown` writes back. */
async function roundTrip(markdown: string): Promise<string> {
  const wrapper = await mountEditor({ modelValue: markdown })

  return editorOf(wrapper).getMarkdown()
}

function press(row: { element: Element }): void {
  row.element.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, cancelable: true }))
}

afterEach(() => {
  mounted.forEach((wrapper) => wrapper.unmount())
  mounted = []
  document.body.innerHTML = ''
})

describe('colours in Markdown', () => {
  it('keeps text colours and highlights, with Markdown inside them', async () => {
    const markdown =
      'A <span data-color="red">red **bold** word</span> and <mark data-color="yellow">marked</mark> text.'

    expect(await roundTrip(markdown)).toBe(markdown)
  })

  it('keeps two colours that touch apart', async () => {
    const markdown = '<span data-color="red">red</span><span data-color="teal">teal</span>'

    expect(await roundTrip(markdown)).toBe(markdown)
  })

  it('writes a colour inside the marks around it', async () => {
    const wrapper = await mountEditor({ modelValue: '**bold**' })
    const editor = editorOf(wrapper)

    editor.chain().selectAll().setMark('textColorRed').run()

    expect(editor.getMarkdown()).toBe('**<span data-color="red">bold</span>**')
  })

  it('draws colours by name only, and drops names outside the palette', () => {
    const html = markdownToHtml(
      '<span data-color="green">ok</span> <span data-color="url(x)">bad</span> <mark data-color="pink">hi</mark>',
    )

    expect(html).toContain('<span data-color="green">ok</span>')
    expect(html).toContain('<mark data-color="pink">hi</mark>')
    expect(html).not.toContain('url(x)')
    expect(html).toContain('bad')
  })
})

describe('alignment in Markdown', () => {
  it('keeps an aligned paragraph and heading, Markdown inside them', async () => {
    const markdown = [
      '<div align="center">',
      '',
      '## A **title**',
      '',
      '</div>',
      '',
      'Plain',
      '',
      '<div align="justify">',
      '',
      'Some *text*',
      '',
      '</div>',
    ].join('\n')

    expect(await roundTrip(markdown)).toBe(markdown)
  })

  it('draws the alignment as text-align', () => {
    expect(markdownToHtml('<div align="right">\n\nText\n\n</div>')).toBe('<p style="text-align: right;">Text</p>')
  })

  it('aligns with the shortcut and takes it off with left', async () => {
    const values: string[] = []
    const wrapper = await mountEditor({
      modelValue: 'Text',
      'onUpdate:modelValue': (value: string) => values.push(value),
    })
    const editor = editorOf(wrapper)

    editor.commands.setTextAlign('center')
    expect(values[values.length - 1]).toBe('<div align="center">\n\nText\n\n</div>')

    editor.commands.setTextAlign('left')
    expect(values[values.length - 1]).toBe('Text')
  })
})

describe('colour menu', () => {
  it('checks the colours at the caret and sets the one chosen', async () => {
    const values: string[] = []
    const wrapper = await mountEditor({
      toolbar: ['color'],
      modelValue: 'Word',
      'onUpdate:modelValue': (value: string) => values.push(value),
    })
    editorOf(wrapper).commands.setTextSelection({ from: 1, to: 5 })

    await wrapper.get('.vme-color-btn').trigger('click')

    expect(wrapper.get('[data-text-color=""]').attributes('aria-checked')).toBe('true')
    expect(wrapper.get('[data-highlight-color=""]').attributes('aria-checked')).toBe('true')

    press(wrapper.get('[data-text-color="purple"]'))
    await nextTick()

    expect(values[values.length - 1]).toBe('<span data-color="purple">Word</span>')
    expect(wrapper.find('.vme-color-menu').exists()).toBe(false)

    await wrapper.get('.vme-color-btn').trigger('click')
    press(wrapper.get('[data-highlight-color="blue"]'))
    await nextTick()
    await tick()
    await wrapper.get('.vme-color-btn').trigger('click')

    expect(wrapper.get('[data-text-color="purple"]').attributes('aria-checked')).toBe('true')
    expect(wrapper.get('[data-highlight-color="blue"]').attributes('aria-checked')).toBe('true')

    press(wrapper.get('[data-text-color=""]'))
    await nextTick()

    expect(values[values.length - 1]).toBe('<mark data-color="blue">Word</mark>')
  })

  it('replaces one text colour with another', async () => {
    const wrapper = await mountEditor({ toolbar: ['color'], modelValue: '<span data-color="red">Word</span>' })
    const editor = editorOf(wrapper)
    editor.commands.selectAll()

    await wrapper.get('.vme-color-btn').trigger('click')
    press(wrapper.get('[data-text-color="green"]'))
    await nextTick()

    expect(editor.getMarkdown()).toBe('<span data-color="green">Word</span>')
  })
})

describe('alignment menu', () => {
  it('shows the alignment at the caret and sets the one chosen', async () => {
    const values: string[] = []
    const wrapper = await mountEditor({
      toolbar: ['align'],
      modelValue: '<div align="right">\n\nText\n\n</div>',
      'onUpdate:modelValue': (value: string) => values.push(value),
    })
    editorOf(wrapper).commands.setTextSelection(2)
    await tick()

    const button = wrapper.get('.vme-align-btn')
    expect(button.find('i.ri-align-right').exists()).toBe(true)

    await button.trigger('click')
    expect(wrapper.get('[data-align="right"]').attributes('aria-checked')).toBe('true')

    press(wrapper.get('[data-align="center"]'))
    await nextTick()

    expect(values[values.length - 1]).toBe('<div align="center">\n\nText\n\n</div>')
  })
})
