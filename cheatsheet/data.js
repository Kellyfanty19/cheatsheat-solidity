const cheatsheetData = [
    {
        id: "ecosystem",
        title: "🚀 Экосистема и Запуск",
        content: `
            <h3>Инструменты разработки</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-400 font-bold mb-2">Remix IDE</h4>
                    <p class="text-sm">Онлайн-среда. Идеальна для обучения и быстрого деплоя небольших контрактов без настройки окружения.</p>
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-400 font-bold mb-2">Hardhat</h4>
                    <p class="text-sm">Индустриальный стандарт на JS/TS. Мощная отладка, консоль, плагины и легкая интеграция с тестами.</p>
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-400 font-bold mb-2">Foundry</h4>
                    <p class="text-sm">Самый быстрый фреймворк на Rust. Тесты пишутся на самом Solidity. Очень высокая скорость выполнения.</p>
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-400 font-bold mb-2">OpenZeppelin</h4>
                    <p class="text-sm">Библиотека стандартов (ERC20, ERC721). Золотой стандарт безопасности и проверенного кода.</p>
                </div>
            </div>

            <h3>Процесс разработки (Hardhat)</h3>
            <pre><code class="language-bash"># Создание проекта
mkdir my-project && cd my-project
npm init -y
npm install --save-dev hardhat
npx hardhat # Выберите "Create a JavaScript project"

# Компиляция и тесты
npx hardhat compile
npx hardhat test</code></pre>

            <h3 class="mt-6">Полезные библиотеки</h3>
            <ul class="list-disc list-inside space-y-2 text-sm">
                <li><span class="text-blue-300">OpenZeppelin Contracts:</span> Безопасные реализации токенов и контроля доступа.</li>
                <li><span class="text-blue-300">Chainlink:</span> Для получения данных из реального мира (оракулы).</li>
                <li><span class="text-blue-300">Ethers.js / Viem:</span> Библиотеки для взаимодействия с блокчейном из фронтенда.</li>
            </ul>
        `
    },
    {
        id: "basics",
        title: "Основы и Структура",
        content: `
            <h3>Анатомия смарт-контракта</h3>
            <pre><code class="language-solidity">// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20; // Указывает версию компилятора

contract MyContract {
    // Переменные состояния (хранятся в блокчейне)
    uint256 public count;
    address public owner;

    // Конструктор: выполняется ОДИН раз при деплое
    constructor() {
        owner = msg.sender; // msg.sender - адрес того, кто деплоит
    }

    // Функция: изменяет состояние
    function increment() public {
        count += 1;
    }

    // View-функция: только читает данные (бесплатно при вызове извне)
    function getCount() public view returns (uint256) {
        return count;
    }
}</code></pre>
        `
    },
    {
        id: "types",
        title: "Типы данных",
        content: `
            <h3>Основные типы</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">uint256</span> Целое число (без знака). uint8...uint256.
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">int256</span> Целое число (со знаком).
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">bool</span> true или false.
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">address</span> Адрес кошелька (20 байт).
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">address payable</span> Адрес, который может принимать ETH.
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <span class="type-tag">bytes32</span> Набор байт фиксированной длины.
                </div>
            </div>
            
            <h3 class="mt-8">Массивы и Строки</h3>
            <pre><code class="language-solidity">// Фиксированный размер
uint[3] fixedArray = [1, 2, 3];

// Динамический размер
uint[] dynamicArray;
dynamicArray.push(10); // Добавить элемент

string public myName = "Solidity Developer";
bytes public data; // Массив байт</code></pre>
        `
    },
    {
        id: "visibility",
        title: "Видимость (Visibility)",
        content: `
            <h3>Функции и Переменные</h3>
            <ul class="space-y-4">
                <li class="bg-slate-800 p-4 rounded-lg border-l-4 border-green-500">
                    <strong>public:</strong> Доступна всем. Для переменных создается автоматический геттер.
                </li>
                <li class="bg-slate-800 p-4 rounded-lg border-l-4 border-blue-500">
                    <strong>external:</strong> Доступна только извне (нельзя вызвать внутри контракта без "this"). Экономит газ для массивов.
                </li>
                <li class="bg-slate-800 p-4 rounded-lg border-l-4 border-yellow-500">
                    <strong>internal:</strong> Доступна в текущем контракте и в контрактах-наследниках.
                </li>
                <li class="bg-slate-800 p-4 rounded-lg border-l-4 border-red-500">
                    <strong>private:</strong> Доступна ТОЛЬКО внутри этого контракта.
                </li>
            </ul>
        `
    },
    {
        id: "memory",
        title: "Хранение (Data Locations)",
        content: `
            <h3>Где лежат данные?</h3>
            <div class="space-y-4">
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-300 font-bold">Storage</h4>
                    <p>Постоянная память в блокчейне. Дорого. Используется для переменных состояния.</p>
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-300 font-bold">Memory</h4>
                    <p>Временная память (живет во время вызова функции). Дешево. Используется для сложных типов (string, struct, array).</p>
                </div>
                <div class="bg-slate-800 p-4 rounded-lg border border-slate-700">
                    <h4 class="text-blue-300 font-bold">Calldata</h4>
                    <p>Только для чтения. Самый дешевый вариант для аргументов внешних функций.</p>
                </div>
            </div>
            <pre><code class="language-solidity">function process(string calldata _input) external {
    string memory temp = _input; // Копируем в память
    // ...
}</code></pre>
        `
    },
    {
        id: "globals",
        title: "Глобальные переменные",
        content: `
            <h3>Блок и Транзакция</h3>
            <pre><code class="language-solidity">msg.sender;   // Адрес вызывающего (текущий вызов)
msg.value;    // Сколько Wei прислали с транзакцией
msg.data;     // Весь calldata
msg.sig;      // Первые 4 байта (ID функции)

block.timestamp; // Время текущего блока (Unix epoch)
block.number;    // Номер блока
block.chainid;   // ID сети (Mainnet = 1)
block.basefee;   // Базовая комиссия сети

tx.gasprice;     // Цена газа транзакции
tx.origin;       // Изначальный отправитель (всегда EOA кошелек)</code></pre>
        `
    },
    {
        id: "mappings",
        title: "Маппинги и Структуры",
        content: `
            <h3>Mappings (Словари)</h3>
            <p class="mb-2 text-sm">Представьте как HashMap, где все ключи инициализированы нулевыми значениями.</p>
            <pre><code class="language-solidity">mapping(address => uint256) public balances;

function update(uint256 amount) public {
    balances[msg.sender] = amount;
}</code></pre>
            
            <h3 class="mt-8">Structs (Структуры)</h3>
            <pre><code class="language-solidity">struct User {
    uint256 id;
    string name;
    address wallet;
}

User[] public users;

function addUser(string memory _name) public {
    // Разные способы создания
    users.push(User(users.length, _name, msg.sender));
}</code></pre>
        `
    },
    {
        id: "modifiers",
        title: "Модификаторы",
        content: `
            <h3>Функциональные обертки</h3>
            <p class="mb-2 text-sm">Используются для проверки условий перед выполнением кода функции.</p>
            <pre><code class="language-solidity">modifier onlyOwner() {
    require(msg.sender == owner, "Only owner can call");
    _; // Символ обозначает место, где выполнится тело функции
}

function withdraw() public onlyOwner {
    // Этот код выполнится только если msg.sender == owner
}

modifier costs(uint price) {
    require(msg.value >= price, "Not enough ETH");
    _;
}</code></pre>
        `
    },
    {
        id: "errors",
        title: "Ошибки и Безопасность",
        content: `
            <h3>Require, Revert, Assert</h3>
            <pre><code class="language-solidity">// Проверка входных данных (возвращает остаток газа)
require(amount > 0, "Amount too low");

// Сложная логика и условия
if (amount > balance) {
    revert("Insufficient funds");
}

// Кастомные ошибки (Самый дешевый способ по газу)
error NotEnoughGas(uint provided, uint required);
if (gasleft() < 100) revert NotEnoughGas(gasleft(), 100);

// Критические проверки (сжигает весь газ)
assert(totalSuppy >= 0);</code></pre>
        `
    },
    {
        id: "payments",
        title: "Платежи и ETH",
        content: `
            <h3>Прием и отправка ETH</h3>
            <pre><code class="language-solidity">// Функция для прямого приема ETH на контракт
receive() external payable {}

// Если не подошла ни одна функция (или прислали данные)
fallback() external payable {}

function sendEth(address payable _to) public payable {
    // 1. .transfer() - Лимит 2300 газа, кидает ошибку
    _to.transfer(msg.value);

    // 2. .send() - Лимит 2300 газа, возвращает false
    bool success = _to.send(msg.value);

    // 3. .call() - Рекомендуемый способ. Передает весь газ.
    (bool sent, bytes memory data) = _to.call{value: msg.value}("");
    require(sent, "Failed to send Ether");
}</code></pre>
        `
    },
    {
        id: "inheritance",
        title: "Наследование",
        content: `
            <h3>Наследование и Интерфейсы</h3>
            <pre><code class="language-solidity">contract A {
    function foo() public virtual returns (string memory) {
        return "A";
    }
}

contract B is A {
    // Переопределение функции
    function foo() public override returns (string memory) {
        return "B";
    }
}

// Интерфейс для взаимодействия с другими контрактами
interface IERC20 {
    function balanceOf(address account) external view returns (uint256);
}</code></pre>
        `
    }
];
