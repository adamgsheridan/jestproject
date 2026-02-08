const multi = require('../multi');

test('multiplies 2 and 3 to equal 6', () => {
    expect(multi(2, 3)).toBe(6);
});