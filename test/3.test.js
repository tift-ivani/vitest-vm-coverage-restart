import { expect, test } from 'vitest'
import { add } from '../src/add.js'

test('add 3', () => {
  expect(add(3, 1)).toBe(4)
})
