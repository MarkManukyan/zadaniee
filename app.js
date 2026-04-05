import GameSavingLoader from './GameSavingLoader.js';

GameSavingLoader.load().then((saving) => {
  console.log('Сохранение загружено:', saving);
}, (error) => {
  console.error('Ошибка загрузки:', error);
});
(async () => {
  try {
    const saving = await GameSavingLoader.load();
    console.log('Загрузка успешна:', saving);
  } catch (error) {
    console.error('Ошибка загрузки:', error);
  }
})();
