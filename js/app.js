// 桌游助手主应用类
class BoardGameAssistant {
    constructor() {
        this.currentPage = 'home';
        this.settings = this.loadSettings();
        this.tools = {
            timer: new Timer(),
            dice: new Dice(),
            scoreboard: new Scoreboard(),
            cardDrawer: new CardDrawer()
        };
        // 《谍报风云》专用功能
        this.spyGame = new SpyGame();
        this.init();
    }

    // 初始化应用
    init() {
        this.bindEvents();
        this.applySettings();
        this.showPage(this.currentPage);
        this.initMobileOptimizations();
    }

    // 绑定事件监听器
    bindEvents() {
        // 导航按钮事件
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const page = e.target.dataset.page;
                this.showPage(page);
            });
        });

        // 工具按钮事件
        document.querySelectorAll('.tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tool = e.target.dataset.tool;
                this.openTool(tool);
            });
        });

        // 模态框关闭事件
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        // 点击模态框外部关闭
        document.getElementById('tool-modal').addEventListener('click', (e) => {
            if (e.target.id === 'tool-modal') {
                this.closeModal();
            }
        });

        // 设置变更事件
        document.getElementById('theme').addEventListener('change', (e) => {
            this.updateSetting('theme', e.target.value);
        });

        document.getElementById('language').addEventListener('change', (e) => {
            this.updateSetting('language', e.target.value);
        });

        document.getElementById('sound').addEventListener('change', (e) => {
            this.updateSetting('sound', e.target.checked);
        });

        // 《谍报风云》专用事件绑定
        this.spyGame.bindEvents();

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    // 显示指定页面
    showPage(pageName) {
        // 隐藏所有页面
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // 显示目标页面
        const targetPage = document.getElementById(`${pageName}-page`);
        if (targetPage) {
            targetPage.classList.add('active');
        }

        // 更新导航按钮状态
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-page="${pageName}"]`).classList.add('active');

        this.currentPage = pageName;
    }

    // 打开工具
    openTool(toolName) {
        const modal = document.getElementById('tool-modal');
        const content = document.getElementById('tool-content');
        
        if (this.tools[toolName]) {
            content.innerHTML = this.tools[toolName].render();
            modal.style.display = 'block';
            this.tools[toolName].init();
        }
    }

    // 关闭模态框
    closeModal() {
        document.getElementById('tool-modal').style.display = 'none';
    }

    // 更新设置
    updateSetting(key, value) {
        this.settings[key] = value;
        this.saveSettings();
        this.applySettings();
    }

    // 应用设置
    applySettings() {
        // 应用主题
        document.documentElement.setAttribute('data-theme', this.settings.theme);
        
        // 应用语言
        document.documentElement.lang = this.settings.language;
    }

    // 加载设置
    loadSettings() {
        const defaultSettings = {
            theme: 'light',
            language: 'zh-CN',
            sound: true
        };

        try {
            const saved = localStorage.getItem('boardGameAssistant_settings');
            return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings;
        } catch (e) {
            return defaultSettings;
        }
    }

    // 保存设置
    saveSettings() {
        try {
            localStorage.setItem('boardGameAssistant_settings', JSON.stringify(this.settings));
        } catch (e) {
            console.error('保存设置失败:', e);
        }
    }

    // 初始化移动端优化
    initMobileOptimizations() {
        // 检测是否为移动设备
        this.isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        if (this.isMobile) {
            // 添加移动端类名
            document.body.classList.add('mobile-device');
            
            // 优化触摸事件
            this.optimizeTouchEvents();
            
            // 防止双击缩放
            this.preventDoubleTapZoom();
            
            // 优化滚动性能
            this.optimizeScrolling();
            
            // 添加移动端手势支持
            this.addMobileGestures();
        }
    }

    // 优化触摸事件
    optimizeTouchEvents() {
        // 为所有按钮添加触摸反馈
        document.addEventListener('touchstart', (e) => {
            if (e.target.classList.contains('action-btn') || 
                e.target.classList.contains('nav-btn') ||
                e.target.classList.contains('word-item')) {
                e.target.style.transform = 'scale(0.95)';
            }
        }, { passive: true });

        document.addEventListener('touchend', (e) => {
            if (e.target.classList.contains('action-btn') || 
                e.target.classList.contains('nav-btn') ||
                e.target.classList.contains('word-item')) {
                setTimeout(() => {
                    e.target.style.transform = '';
                }, 150);
            }
        }, { passive: true });
    }

    // 防止双击缩放
    preventDoubleTapZoom() {
        let lastTouchEnd = 0;
        document.addEventListener('touchend', (e) => {
            const now = (new Date()).getTime();
            if (now - lastTouchEnd <= 300) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, { passive: false });
    }

    // 优化滚动性能
    optimizeScrolling() {
        // 为可滚动元素添加平滑滚动
        const scrollableElements = document.querySelectorAll('.table-container, .hint-history');
        scrollableElements.forEach(element => {
            element.style.scrollBehavior = 'smooth';
        });
    }

    // 添加移动端手势支持
    addMobileGestures() {
        // 为词库区域添加长按复制功能
        const wordItems = document.querySelectorAll('.word-item');
        wordItems.forEach(item => {
            let longPressTimer;
            
            item.addEventListener('touchstart', (e) => {
                longPressTimer = setTimeout(() => {
                    this.copyToClipboard(item.textContent);
                    this.showMobileFeedback('词库已复制到剪贴板');
                }, 800);
            }, { passive: true });
            
            item.addEventListener('touchend', () => {
                clearTimeout(longPressTimer);
            }, { passive: true });
            
            item.addEventListener('touchmove', () => {
                clearTimeout(longPressTimer);
            }, { passive: true });
        });

        // 为密码区域添加长按复制功能
        const passwordDisplay = document.getElementById('password-display');
        if (passwordDisplay) {
            let longPressTimer;
            
            passwordDisplay.addEventListener('touchstart', (e) => {
                if (app.spyGame.currentPassword && app.spyGame.passwordVisible) {
                    longPressTimer = setTimeout(() => {
                        const passwordText = `[${app.spyGame.currentPassword.join('-')}]`;
                        this.copyToClipboard(passwordText);
                        this.showMobileFeedback('密码已复制到剪贴板');
                    }, 800);
                }
            }, { passive: true });
            
            passwordDisplay.addEventListener('touchend', () => {
                clearTimeout(longPressTimer);
            }, { passive: true });
            
            passwordDisplay.addEventListener('touchmove', () => {
                clearTimeout(longPressTimer);
            }, { passive: true });
        }
    }

    // 复制到剪贴板
    copyToClipboard(text) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text);
        } else {
            // 降级方案
            const textArea = document.createElement('textarea');
            textArea.value = text;
            textArea.style.position = 'fixed';
            textArea.style.left = '-999999px';
            textArea.style.top = '-999999px';
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            try {
                document.execCommand('copy');
            } catch (err) {
                console.error('复制失败:', err);
            }
            document.body.removeChild(textArea);
        }
    }
}

// 计时器工具类
class Timer {
    constructor() {
        this.time = 0;
        this.interval = null;
        this.isRunning = false;
    }

    render() {
        return `
            <h2>计时器</h2>
            <div class="timer-display" id="timer-display">00:00</div>
            <div class="timer-controls">
                <button id="start-timer" class="tool-btn">开始</button>
                <button id="pause-timer" class="tool-btn" disabled>暂停</button>
                <button id="reset-timer" class="tool-btn">重置</button>
            </div>
            <div class="timer-settings">
                <label>预设时间（分钟）:</label>
                <input type="number" id="preset-time" value="5" min="1" max="60">
                <button id="set-preset" class="tool-btn">设置</button>
            </div>
        `;
    }

    init() {
        document.getElementById('start-timer').addEventListener('click', () => this.start());
        document.getElementById('pause-timer').addEventListener('click', () => this.pause());
        document.getElementById('reset-timer').addEventListener('click', () => this.reset());
        document.getElementById('set-preset').addEventListener('click', () => this.setPreset());
        this.updateDisplay();
    }

    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.interval = setInterval(() => {
                this.time++;
                this.updateDisplay();
            }, 1000);
            
            document.getElementById('start-timer').disabled = true;
            document.getElementById('pause-timer').disabled = false;
        }
    }

    pause() {
        if (this.isRunning) {
            this.isRunning = false;
            clearInterval(this.interval);
            
            document.getElementById('start-timer').disabled = false;
            document.getElementById('pause-timer').disabled = true;
        }
    }

    reset() {
        this.pause();
        this.time = 0;
        this.updateDisplay();
    }

    setPreset() {
        const minutes = parseInt(document.getElementById('preset-time').value);
        this.time = minutes * 60;
        this.updateDisplay();
    }

    updateDisplay() {
        const minutes = Math.floor(this.time / 60);
        const seconds = this.time % 60;
        const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('timer-display').textContent = display;
    }
}

// 骰子工具类
class Dice {
    constructor() {
        this.lastResult = null;
    }

    render() {
        return `
            <h2>骰子工具</h2>
            <div class="dice-result" id="dice-result">🎲</div>
            <div class="dice-controls">
                <label>骰子数量:</label>
                <input type="number" id="dice-count" value="1" min="1" max="10">
                <label>面数:</label>
                <select id="dice-sides">
                    <option value="4">4面</option>
                    <option value="6" selected>6面</option>
                    <option value="8">8面</option>
                    <option value="10">10面</option>
                    <option value="12">12面</option>
                    <option value="20">20面</option>
                </select>
                <button id="roll-dice" class="tool-btn">投掷</button>
            </div>
            <div class="dice-history" id="dice-history"></div>
        `;
    }

    init() {
        document.getElementById('roll-dice').addEventListener('click', () => this.roll());
    }

    roll() {
        const count = parseInt(document.getElementById('dice-count').value);
        const sides = parseInt(document.getElementById('dice-sides').value);
        const results = [];
        let total = 0;

        for (let i = 0; i < count; i++) {
            const result = Math.floor(Math.random() * sides) + 1;
            results.push(result);
            total += result;
        }

        this.lastResult = { results, total, sides };
        this.updateDisplay();
        this.addToHistory();
    }

    updateDisplay() {
        const resultDiv = document.getElementById('dice-result');
        if (this.lastResult) {
            if (this.lastResult.results.length === 1) {
                resultDiv.textContent = this.lastResult.results[0];
            } else {
                resultDiv.textContent = `${this.lastResult.results.join(' + ')} = ${this.lastResult.total}`;
            }
        }
    }

    addToHistory() {
        const historyDiv = document.getElementById('dice-history');
        const historyItem = document.createElement('div');
        historyItem.className = 'history-item';
        historyItem.textContent = `${new Date().toLocaleTimeString()}: ${this.lastResult.results.join(', ')} (总计: ${this.lastResult.total})`;
        historyDiv.insertBefore(historyItem, historyDiv.firstChild);
        
        // 限制历史记录数量
        while (historyDiv.children.length > 10) {
            historyDiv.removeChild(historyDiv.lastChild);
        }
    }
}

// 计分板工具类
class Scoreboard {
    constructor() {
        this.players = [];
        this.scores = {};
    }

    render() {
        return `
            <h2>计分板</h2>
            <div class="scoreboard-controls">
                <input type="text" id="player-name" placeholder="玩家姓名">
                <button id="add-player" class="tool-btn">添加玩家</button>
                <button id="clear-scores" class="tool-btn">清空分数</button>
            </div>
            <div class="scoreboard" id="scoreboard-display"></div>
        `;
    }

    init() {
        document.getElementById('add-player').addEventListener('click', () => this.addPlayer());
        document.getElementById('clear-scores').addEventListener('click', () => this.clearScores());
        this.updateDisplay();
    }

    addPlayer() {
        const nameInput = document.getElementById('player-name');
        const name = nameInput.value.trim();
        
        if (name && !this.players.includes(name)) {
            this.players.push(name);
            this.scores[name] = 0;
            nameInput.value = '';
            this.updateDisplay();
        }
    }

    updateScore(player, change) {
        if (this.scores.hasOwnProperty(player)) {
            this.scores[player] += change;
            this.updateDisplay();
        }
    }

    clearScores() {
        this.players = [];
        this.scores = {};
        this.updateDisplay();
    }

    updateDisplay() {
        const display = document.getElementById('scoreboard-display');
        display.innerHTML = '';

        this.players.forEach(player => {
            const scoreItem = document.createElement('div');
            scoreItem.className = 'score-item';
            scoreItem.innerHTML = `
                <span>${player}</span>
                <div>
                    <button onclick="app.tools.scoreboard.updateScore('${player}', -1)" class="tool-btn">-1</button>
                    <span class="score-display">${this.scores[player]}</span>
                    <button onclick="app.tools.scoreboard.updateScore('${player}', 1)" class="tool-btn">+1</button>
                </div>
            `;
            display.appendChild(scoreItem);
        });
    }
}

// 抽卡工具类
class CardDrawer {
    constructor() {
        this.deck = [];
        this.drawnCards = [];
    }

    render() {
        return `
            <h2>抽卡工具</h2>
            <div class="card-controls">
                <label>卡牌数量:</label>
                <input type="number" id="card-count" value="52" min="1" max="100">
                <button id="create-deck" class="tool-btn">创建牌组</button>
                <button id="shuffle-deck" class="tool-btn">洗牌</button>
                <button id="draw-card" class="tool-btn">抽卡</button>
                <button id="reset-deck" class="tool-btn">重置</button>
            </div>
            <div class="deck-info">
                <p>剩余卡牌: <span id="remaining-cards">0</span></p>
            </div>
            <div class="drawn-cards" id="drawn-cards"></div>
        `;
    }

    init() {
        document.getElementById('create-deck').addEventListener('click', () => this.createDeck());
        document.getElementById('shuffle-deck').addEventListener('click', () => this.shuffleDeck());
        document.getElementById('draw-card').addEventListener('click', () => this.drawCard());
        document.getElementById('reset-deck').addEventListener('click', () => this.resetDeck());
        this.updateDisplay();
    }

    createDeck() {
        const count = parseInt(document.getElementById('card-count').value);
        this.deck = Array.from({ length: count }, (_, i) => i + 1);
        this.drawnCards = [];
        this.shuffleDeck();
        this.updateDisplay();
    }

    shuffleDeck() {
        for (let i = this.deck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
        }
    }

    drawCard() {
        if (this.deck.length > 0) {
            const card = this.deck.pop();
            this.drawnCards.unshift(card);
            this.updateDisplay();
        }
    }

    resetDeck() {
        this.deck = [];
        this.drawnCards = [];
        this.updateDisplay();
    }

    updateDisplay() {
        document.getElementById('remaining-cards').textContent = this.deck.length;
        
        const drawnDiv = document.getElementById('drawn-cards');
        drawnDiv.innerHTML = '';
        
        this.drawnCards.slice(0, 10).forEach(card => {
            const cardDiv = document.createElement('div');
            cardDiv.className = 'drawn-card';
            cardDiv.textContent = `卡牌 ${card}`;
            drawnDiv.appendChild(cardDiv);
        });
    }
}

// 《谍报风云》游戏类
class SpyGame {
    constructor() {
        // 内置词库池 - 包含各种类型的词汇
        this.wordPool = [
            // 动物类
            '猫', '狗', '鸟', '鱼', '熊', '狼', '虎', '狮', '象', '猴',
            '兔', '鼠', '蛇', '鹰', '鸭', '鸡', '鹅', '猪', '牛', '羊',
            // 食物类
            '苹果', '香蕉', '橙子', '葡萄', '草莓', '西瓜', '桃子', '梨',
            '米饭', '面条', '面包', '蛋糕', '饼干', '糖果', '巧克力', '冰淇淋',
            '牛奶', '咖啡', '茶', '果汁', '啤酒', '红酒', '白酒', '可乐',
            // 交通工具
            '汽车', '火车', '飞机', '轮船', '自行车', '摩托车', '公交车', '出租车',
            '地铁', '高铁', '直升机', '游艇', '卡车', '救护车', '消防车', '警车',
            // 职业类
            '医生', '教师', '警察', '消防员', '厨师', '司机', '工人', '农民',
            '律师', '记者', '演员', '歌手', '画家', '作家', '科学家', '工程师',
            // 物品类
            '手机', '电脑', '电视', '冰箱', '洗衣机', '空调', '电风扇', '微波炉',
            '桌子', '椅子', '床', '沙发', '衣柜', '书架', '台灯', '镜子',
            // 自然类
            '太阳', '月亮', '星星', '云朵', '雨', '雪', '风', '雷',
            '山', '海', '河', '湖', '森林', '沙漠', '草原', '花园',
            // 颜色类
            '红色', '蓝色', '绿色', '黄色', '黑色', '白色', '紫色', '橙色',
            '粉色', '灰色', '棕色', '金色', '银色', '彩色', '透明', '彩虹',
            // 运动类
            '足球', '篮球', '排球', '网球', '乒乓球', '羽毛球', '游泳', '跑步',
            '跳高', '跳远', '举重', '拳击', '摔跤', '体操', '滑雪', '滑冰',
            // 乐器类
            '钢琴', '吉他', '小提琴', '大提琴', '长笛', '萨克斯', '小号', '大号',
            '鼓', '锣', '铃铛', '口琴', '竖琴', '古筝', '二胡', '笛子'
        ];
        
        // 当前生成的词库
        this.currentWords = [];
        
        // 当前密码
        this.currentPassword = null;
        this.passwordVisible = false;
        
        // 对手提示词记录
        this.hintRecords = [];
        
        // 对应表数据
        this.correlationTable = [];
        
        // 初始化数据
        this.loadData();
    }

    // 绑定事件监听器
    bindEvents() {
        // 词库生成事件
        document.getElementById('generate-words').addEventListener('click', () => {
            this.generateWords();
        });
        
        document.getElementById('reset-words').addEventListener('click', () => {
            this.resetWords();
        });

        // 密码生成事件
        document.getElementById('generate-password').addEventListener('click', () => {
            this.generatePassword();
        });
        
        document.getElementById('toggle-password').addEventListener('click', () => {
            this.togglePasswordVisibility();
        });

        // 提示词记录事件
        document.getElementById('add-hint').addEventListener('click', () => {
            this.addHintRecord();
        });

        // 对应表事件
        document.getElementById('add-round').addEventListener('click', () => {
            this.addCorrelationRound();
        });
        
        document.getElementById('clear-table').addEventListener('click', () => {
            this.clearCorrelationTable();
        });
    }

    // 生成词库 - 从词库池中随机抽取4个不重复的词
    generateWords() {
        const shuffled = [...this.wordPool].sort(() => Math.random() - 0.5);
        this.currentWords = shuffled.slice(0, 4);
        this.updateWordDisplay();
        this.saveData();
    }

    // 重置词库
    resetWords() {
        this.currentWords = [];
        this.updateWordDisplay();
        this.saveData();
    }

    // 更新词库显示
    updateWordDisplay() {
        const wordDisplay = document.getElementById('word-display');
        const wordItems = wordDisplay.querySelectorAll('.word-text');
        
        wordItems.forEach((item, index) => {
            if (this.currentWords[index]) {
                item.textContent = this.currentWords[index];
                item.style.color = 'var(--primary-color)';
            } else {
                item.textContent = '点击生成词库';
                item.style.color = 'var(--text-light)';
            }
        });
    }

    // 生成密码 - 1-4的随机三位数组合（数字不重复）
    generatePassword() {
        const numbers = [1, 2, 3, 4];
        const shuffled = numbers.sort(() => Math.random() - 0.5);
        this.currentPassword = shuffled.slice(0, 3);
        this.passwordVisible = true;
        this.updatePasswordDisplay();
        this.saveData();
    }

    // 切换密码显示/隐藏
    togglePasswordVisibility() {
        if (this.currentPassword) {
            this.passwordVisible = !this.passwordVisible;
            this.updatePasswordDisplay();
        }
    }

    // 更新密码显示
    updatePasswordDisplay() {
        const passwordDisplay = document.getElementById('password-display');
        const passwordText = passwordDisplay.querySelector('.password-text');
        
        if (this.currentPassword) {
            if (this.passwordVisible) {
                passwordText.textContent = `[${this.currentPassword.join('-')}]`;
                passwordText.classList.remove('hidden');
            } else {
                passwordText.textContent = '●●●';
                passwordText.classList.add('hidden');
            }
        } else {
            passwordText.textContent = '点击生成密码';
            passwordText.classList.remove('hidden');
        }
    }

    // 添加提示词记录
    addHintRecord() {
        const hint1 = document.getElementById('hint-1').value.trim();
        const hint2 = document.getElementById('hint-2').value.trim();
        const hint3 = document.getElementById('hint-3').value.trim();
        
        if (hint1 && hint2 && hint3) {
            const record = {
                id: Date.now(),
                round: this.hintRecords.length + 1,
                hints: [hint1, hint2, hint3],
                timestamp: new Date().toLocaleTimeString()
            };
            
            this.hintRecords.push(record);
            this.updateHintHistory();
            this.clearHintInputs();
            this.saveData();
            
            // 移动端优化：添加成功反馈
            this.showMobileFeedback('提示词记录已添加');
        } else {
            this.showMobileFeedback('请填写完整的三个提示词', 'error');
        }
    }

    // 更新提示词历史显示
    updateHintHistory() {
        const historyContainer = document.getElementById('hint-history');
        const existingRecords = historyContainer.querySelectorAll('.hint-record');
        existingRecords.forEach(record => record.remove());
        
        this.hintRecords.forEach(record => {
            const recordElement = document.createElement('div');
            recordElement.className = 'hint-record';
            recordElement.innerHTML = `
                <div class="round-number">${record.round}</div>
                <div class="hint-text">${record.hints[0]}</div>
                <div class="hint-text">${record.hints[1]}</div>
                <div class="hint-text">${record.hints[2]}</div>
                <div class="actions">
                    <button class="edit-btn" onclick="app.spyGame.editHintRecord(${record.id})">编辑</button>
                    <button class="delete-btn" onclick="app.spyGame.deleteHintRecord(${record.id})">删除</button>
                </div>
            `;
            historyContainer.appendChild(recordElement);
        });
    }

    // 清空提示词输入框
    clearHintInputs() {
        document.getElementById('hint-1').value = '';
        document.getElementById('hint-2').value = '';
        document.getElementById('hint-3').value = '';
    }

    // 编辑提示词记录
    editHintRecord(id) {
        const record = this.hintRecords.find(r => r.id === id);
        if (record) {
            document.getElementById('hint-1').value = record.hints[0];
            document.getElementById('hint-2').value = record.hints[1];
            document.getElementById('hint-3').value = record.hints[2];
            this.deleteHintRecord(id);
        }
    }

    // 删除提示词记录
    deleteHintRecord(id) {
        this.hintRecords = this.hintRecords.filter(r => r.id !== id);
        // 重新编号
        this.hintRecords.forEach((record, index) => {
            record.round = index + 1;
        });
        this.updateHintHistory();
        this.saveData();
    }

    // 添加对应表轮次
    addCorrelationRound() {
        const round = this.correlationTable.length + 1;
        const newRound = {
            id: Date.now(),
            round: round,
            numbers: {
                1: '',
                2: '',
                3: '',
                4: ''
            }
        };
        
        this.correlationTable.push(newRound);
        this.updateCorrelationTable();
        this.saveData();
    }

    // 清空对应表
    clearCorrelationTable() {
        if (confirm('确定要清空整个对应表吗？')) {
            this.correlationTable = [];
            this.updateCorrelationTable();
            this.saveData();
        }
    }

    // 更新对应表显示
    updateCorrelationTable() {
        const tableBody = document.getElementById('table-body');
        tableBody.innerHTML = '';
        
        this.correlationTable.forEach(round => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${round.round}</td>
                <td><input type="text" class="table-input" value="${round.numbers[1]}" 
                    onchange="app.spyGame.updateCorrelationCell(${round.id}, 1, this.value)"></td>
                <td><input type="text" class="table-input" value="${round.numbers[2]}" 
                    onchange="app.spyGame.updateCorrelationCell(${round.id}, 2, this.value)"></td>
                <td><input type="text" class="table-input" value="${round.numbers[3]}" 
                    onchange="app.spyGame.updateCorrelationCell(${round.id}, 3, this.value)"></td>
                <td><input type="text" class="table-input" value="${round.numbers[4]}" 
                    onchange="app.spyGame.updateCorrelationCell(${round.id}, 4, this.value)"></td>
                <td>
                    <button class="delete-btn" onclick="app.spyGame.deleteCorrelationRound(${round.id})">删除</button>
                </td>
            `;
            tableBody.appendChild(row);
        });
    }

    // 更新对应表单元格
    updateCorrelationCell(roundId, number, value) {
        const round = this.correlationTable.find(r => r.id === roundId);
        if (round) {
            round.numbers[number] = value;
            this.saveData();
        }
    }

    // 删除对应表轮次
    deleteCorrelationRound(id) {
        this.correlationTable = this.correlationTable.filter(r => r.id !== id);
        // 重新编号
        this.correlationTable.forEach((round, index) => {
            round.round = index + 1;
        });
        this.updateCorrelationTable();
        this.saveData();
    }

    // 保存数据到本地存储
    saveData() {
        const data = {
            currentWords: this.currentWords,
            currentPassword: this.currentPassword,
            passwordVisible: this.passwordVisible,
            hintRecords: this.hintRecords,
            correlationTable: this.correlationTable
        };
        
        try {
            localStorage.setItem('spyGame_data', JSON.stringify(data));
        } catch (e) {
            console.error('保存数据失败:', e);
        }
    }

    // 从本地存储加载数据
    loadData() {
        try {
            const saved = localStorage.getItem('spyGame_data');
            if (saved) {
                const data = JSON.parse(saved);
                this.currentWords = data.currentWords || [];
                this.currentPassword = data.currentPassword || null;
                this.passwordVisible = data.passwordVisible || false;
                this.hintRecords = data.hintRecords || [];
                this.correlationTable = data.correlationTable || [];
            }
        } catch (e) {
            console.error('加载数据失败:', e);
        }
    }

    // 初始化显示
    initDisplay() {
        this.updateWordDisplay();
        this.updatePasswordDisplay();
        this.updateHintHistory();
        this.updateCorrelationTable();
        this.initMobileFormOptimizations();
    }

    // 初始化移动端表单优化
    initMobileFormOptimizations() {
        // 为输入框添加移动端优化
        const inputs = document.querySelectorAll('input[type="text"], input[type="number"]');
        inputs.forEach(input => {
            // 防止iOS自动缩放
            input.style.fontSize = '16px';
            
            // 添加输入完成后的反馈
            input.addEventListener('blur', () => {
                if (input.value.trim()) {
                    input.style.borderColor = 'var(--success-color)';
                    setTimeout(() => {
                        input.style.borderColor = '';
                    }, 1000);
                }
            });
        });

        // 优化表格输入
        const tableInputs = document.querySelectorAll('.table-input');
        tableInputs.forEach(input => {
            input.addEventListener('focus', () => {
                // 移动端聚焦时滚动到输入框
                setTimeout(() => {
                    input.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 300);
            });
        });
    }

    // 显示移动端反馈消息
    showMobileFeedback(message, type = 'success') {
        // 创建反馈元素
        const feedback = document.createElement('div');
        feedback.className = `mobile-feedback ${type}`;
        feedback.textContent = message;
        
        // 添加样式
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: ${type === 'error' ? 'var(--accent-color)' : 'var(--success-color)'};
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            animation: slideDown 0.3s ease;
        `;
        
        // 添加动画样式
        if (!document.querySelector('#mobile-feedback-styles')) {
            const style = document.createElement('style');
            style.id = 'mobile-feedback-styles';
            style.textContent = `
                @keyframes slideDown {
                    from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                    to { transform: translateX(-50%) translateY(0); opacity: 1; }
                }
                @keyframes slideUp {
                    from { transform: translateX(-50%) translateY(0); opacity: 1; }
                    to { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(feedback);
        
        // 3秒后自动消失
        setTimeout(() => {
            feedback.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                if (feedback.parentNode) {
                    feedback.parentNode.removeChild(feedback);
                }
            }, 300);
        }, 3000);
    }
}

// 初始化应用
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new BoardGameAssistant();
    // 初始化《谍报风云》显示
    app.spyGame.initDisplay();
});
