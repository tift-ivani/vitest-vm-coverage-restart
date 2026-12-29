import { expect, test } from 'vitest'
import { add } from '../src/add.js'

test('add 5', () => {
  expect(add(5, 1)).toBe(6)
})
