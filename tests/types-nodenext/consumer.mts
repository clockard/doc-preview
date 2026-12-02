import {
  DocumentPreview,
  DocumentThumbnail,
  DocumentPreviewError,
  RENDERERS,
  guessKind,
  type DocKind,
  type DocumentPreviewProps,
} from 'offline-doc-preview'

// If the declarations fail to resolve, every import is `any` and these
// expect-errors become unused, which fails the check.
// @ts-expect-error a component is not a symbol
export const notSymbol: symbol = DocumentPreview
// @ts-expect-error a component is not a number
export const notNumber: number = DocumentThumbnail

export const kind: DocKind | undefined = guessKind({ fileName: 'a.pdf' })?.kind
export const err: Error = new DocumentPreviewError('fetch', 'x', { status: 500 })
export const renderers: typeof RENDERERS = RENDERERS
export type Props = DocumentPreviewProps
