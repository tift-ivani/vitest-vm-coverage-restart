import { expect, test } from 'vitest'
import { add } from '../src/add.js'

test('add 4', () => {
  expect(add(4, 1)).toBe(5)
})
