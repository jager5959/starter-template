import { renderToString } from 'react-dom/server'
import { expect, it } from 'vitest'
import App from './App.tsx'

// Shows that the tests can run React code. Replace it with your own tests.
it('shows the start page', () => {
  expect(renderToString(<App />)).toContain('It works')
})
