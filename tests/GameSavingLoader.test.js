import GameSavingLoader from '../GameSavingLoader.js';

describe('GameSavingLoader', () => {
    test('должен успешно загрузить сохранение', async () => {
        const saving = await GameSavingLoader.load();
        expect(saving).toHaveProperty('id', 9);
        expect(saving.userInfo).toEqual({
            id: 1,
            name: 'Наёмный убийца',
            level: 10,
            points: 2000
        });
    });
});
