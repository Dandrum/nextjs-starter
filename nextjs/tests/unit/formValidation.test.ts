import validate from '@/utils/formValidation'

describe('formValidation', () => {
    it('returns "Required" for a missing required value', () => {
        expect(validate(null as never, null, true)).toBe('Required')
    })

    it('returns null for a present required value', () => {
        expect(validate({ a: 'b' }, null, true)).toBeNull()
    })

    it('returns null when the value is not required', () => {
        expect(validate(null as never)).toBeNull()
    })

    it('returns null for an unknown type', () => {
        expect(validate({ a: 'b' }, 'unknown')).toBeNull()
    })
})
