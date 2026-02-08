const dif = require('../dif');

test('subtracts 1 from 2 to equal 1', () => {
    expect(dif(2, 1)).toBe(1);
});