function normalizeFilePath(filePath) {
  if (!filePath) return ''
  return String(filePath).replace(/^\.\//, '').replace(/^\/+/, '')
}

export function isNonEmptyPrompt(value) {
  return typeof value === 'string' && value.trim().length > 0
}

/**
 * Prompt per poster: `images[].prompt` in edition.json (match su file_path),
 * altrimenti `edition_image.prompt` salvato su Firestore, altrimenti null (usa replicate_input).
 */
export function resolveImagePrompt(editionJson, editionImage) {
  const filePath = normalizeFilePath(editionImage?.file_path)
  const images = editionJson?.images

  if (filePath && Array.isArray(images)) {
    const fromEdition = images.find(
      (entry) => normalizeFilePath(entry.file_path) === filePath,
    )
    if (isNonEmptyPrompt(fromEdition?.prompt)) {
      return fromEdition.prompt.trim()
    }
  }

  if (isNonEmptyPrompt(editionImage?.prompt)) {
    return editionImage.prompt.trim()
  }

  return null
}