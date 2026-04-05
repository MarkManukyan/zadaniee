import GameSavingLoader from './GameSavingLoader.js';

(async () => {
    try {
        const saving = await GameSavingLoader.load();
        console.log('Загрузка успешна:', saving);
    } catch (error) {
        console.error('Ошибка загрузки:', error);
    }
})();
