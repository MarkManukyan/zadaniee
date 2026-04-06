import GameSavingLoader from './GameSavingLoader.js';

GameSavingLoader.load()
  .then(saving => {
    console.log('Сохранение загружено:', saving);
  })
  .catch(error => {
    console.error('Ошибка:', error);
  });
