import { expect, test } from 'vitest'
import { add } from '../src/add.js'

test('add 2', () => {
  expect(add(2, 1)).toBe(3)
})
