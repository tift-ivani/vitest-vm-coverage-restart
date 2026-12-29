import { expect, test } from 'vitest'
import { add } from '../src/add.js'

test('add 1', () => {
  expect(add(1, 1)).toBe(2)
})
