// LogoUploader — image-only file input (max 2 MB) with thumbnail + Remove.
// Returns an object URL via onChange(url | null).

import { useEffect, useRef, useState } from 'react'

const MAX_BYTES = 2 * 1024 * 1024

function LogoUploader({ label, value, onChange }) {
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')
  const urlRef = useRef(null)
  const inputRef = useRef(null)

  // If the parent clears the value (e.g. Start Over), clear local state too.
  useEffect(() => {
    if (!value) {
      setFileName('')
      setError('')
      if (inputRef.current) inputRef.current.value = ''
    }
  }, [value])

  useEffect(() => {
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  function handleFile(file) {
    setError('')
    if (!file) return
    if (!file.type.startsWith('image/')) {
      // Clear the input so re-selecting the same file fires onChange again.
      // The previously uploaded logo (if any) is kept — good state is not
      // destroyed by a bad file.
      if (inputRef.current) inputRef.current.value = ''
      setError('Please choose an image file (PNG, JPG or similar).')
      return
    }
    if (file.size > MAX_BYTES) {
      if (inputRef.current) inputRef.current.value = ''
      setError('That image is over 2 MB — please choose a smaller file.')
      return
    }
    if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    const url = URL.createObjectURL(file)
    urlRef.current = url
    setFileName(file.name)
    onChange(url)
  }

  function handleRemove() {
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    setFileName('')
    setError('')
    if (inputRef.current) inputRef.current.value = ''
    onChange(null)
  }

  return (
    <div className="rounded-sm border border-neutral-200 p-4">
      <p className="text-sm font-semibold text-brand">{label}</p>
      <p className="mt-1 text-xs text-neutral-500">
        PNG or JPG, max 2 MB. The logo stays in your browser — it is not
        uploaded to a server.
      </p>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        aria-label={label}
        onChange={(e) => handleFile(e.target.files?.[0])}
        className="mt-3 block w-full text-sm text-neutral-600 file:mr-3 file:cursor-pointer file:rounded-full file:border-0 file:bg-brand file:px-4 file:py-3 file:text-sm file:font-semibold file:text-white hover:file:bg-brand-red"
      />
      {error && (
        <p role="alert" className="mt-2 text-sm font-medium text-brand-red">
          {error}
        </p>
      )}
      {value && (
        <div className="mt-3 flex items-center gap-3">
          <img
            src={value}
            alt={`${label} preview`}
            className="h-14 w-14 rounded-sm border border-neutral-200 object-contain bg-white"
          />
          <span className="min-w-0 flex-1 truncate text-sm text-neutral-600">
            {fileName || 'Uploaded logo'}
          </span>
          <button
            type="button"
            onClick={handleRemove}
            className="shrink-0 rounded-full border border-neutral-300 px-3 py-2.5 text-xs font-semibold text-brand hover:border-brand-red hover:text-brand-red"
          >
            Remove
          </button>
        </div>
      )}
    </div>
  )
}

export default LogoUploader
