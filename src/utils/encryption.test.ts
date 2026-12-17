import { describe, expect, it } from 'vitest';
import { bytesToHex, calculateUserID, hexToBytes, randomString } from './encryption';

describe('encryption utils', () => {
    it('calculateUserID derives a 30 char id matching the server algorithm', () => {
        // 'a'=97, 'b'=98, 'c'=99 -> 97%62=35('j'), 98%62=36('k'), 99%62=37('l'), rest 0('A')
        expect(calculateUserID('abc')).toBe('jkl' + 'A'.repeat(27));
        expect(calculateUserID('abc')).toHaveLength(30);
    });

    it('hex <-> bytes round trip', () => {
        expect(bytesToHex(hexToBytes('00ff10'))).toBe('00ff10');
    });

    it('hexToBytes throws on invalid input', () => {
        expect(() => hexToBytes('abc')).toThrow();
        expect(() => hexToBytes('zz')).toThrow();
    });

    it('randomString respects length and charset', () => {
        const s = randomString(30);
        expect(s).toHaveLength(30);
        expect(s).toMatch(/^[A-Za-z0-9]+$/);
    });
});
