/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./GameSavingLoader.js"
/*!*****************************!*\
  !*** ./GameSavingLoader.js ***!
  \*****************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ GameSavingLoader)\n/* harmony export */ });\n/* harmony import */ var _reader_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reader.js */ \"./reader.js\");\n/* harmony import */ var _parser_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./parser.js */ \"./parser.js\");\n\r\n\r\n\r\nclass GameSavingLoader {\r\n  static async load() {\r\n    try {\r\n      const data = await (0,_reader_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();\r\n      const value = await (0,_parser_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])(data);\r\n      return JSON.parse(value);\r\n    } catch (error) {\r\n      throw error;\r\n    }\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://game-saving-loader-promises/./GameSavingLoader.js?\n}");

/***/ },

/***/ "./app.js"
/*!****************!*\
  !*** ./app.js ***!
  \****************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _GameSavingLoader_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./GameSavingLoader.js */ \"./GameSavingLoader.js\");\n\r\n\r\n_GameSavingLoader_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"].load().then((saving) => {\r\n  console.log('Сохранение загружено:', saving);\r\n}, (error) => {\r\n  console.error('Ошибка загрузки:', error);\r\n});\r\n\n\n//# sourceURL=webpack://game-saving-loader-promises/./app.js?\n}");

/***/ },

/***/ "./parser.js"
/*!*******************!*\
  !*** ./parser.js ***!
  \*******************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ json)\n/* harmony export */ });\nfunction json(data) {\r\n    return new Promise((resolve, reject) => {\r\n        setTimeout(() => {\r\n            resolve(String.fromCharCode.apply(null, new Uint16Array(data)));\r\n        }, 500);\r\n    });\r\n}\r\n\n\n//# sourceURL=webpack://game-saving-loader-promises/./parser.js?\n}");

/***/ },

/***/ "./reader.js"
/*!*******************!*\
  !*** ./reader.js ***!
  \*******************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ read)\n/* harmony export */ });\nfunction read() {\r\n  return new Promise((resolve, reject) => {\r\n    setTimeout(() => {\r\n      const data = '{\"id\": 9, \"created\": 1546300800, \"userInfo\": {\"id\": 1, \"name\": \"Наёмный убийца\", \"level\": 10, \"points\": 2000}}';\r\n      const buffer = new ArrayBuffer(data.length * 2);\r\n      const bufferView = new Uint16Array(buffer);\r\n      for (let i = 0; i < data.length; i++) {\r\n        bufferView[i] = data.charCodeAt(i);\r\n      }\r\n      resolve(buffer);\r\n    }, 1000);\r\n  });\r\n}\r\n\n\n//# sourceURL=webpack://game-saving-loader-promises/./reader.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./app.js");
/******/ 	
/******/ })()
;