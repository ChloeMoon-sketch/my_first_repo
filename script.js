// Scroll-reveal animations using Intersection Observer
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animates once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
  });
});

// Template Data for Simulator
const templates = {
  game: {
    filename: 'vibing_space_dodge.js',
    url: 'localhost:3000/space-dodge',
    prompt: '"우주를 배경으로 하고, 마우스로 빨간 소행성들을 피하는 캔버스 게임을 만들어줘. 점수 기능도 들어가야 해."',
    logs: [
      '⚙️ Analyzing user prompt: "우주선 피하기 게임..."',
      '🚀 Initializing Canvas rendering context (2D)...',
      '💻 Implementing mouse coordinate listener & ship rendering...',
      '☄️ Generating meteor spawn system & random velocity calculations...',
      '💥 Injecting bounding-box collision detection algorithms...',
      '🎨 Applying space glow background & high-score cache...',
      '🚀 Build success! Starting local server on port 3000...'
    ],
    render: (container) => {
      container.innerHTML = `
        <div class="game-preview">
          <div class="game-score">점수: <span id="game-score-val">0</span> | 최고 점수: <span id="game-high-val">0</span></div>
          <div class="game-area" id="game-canvas-area">
            <div class="game-ship" id="game-player"></div>
            <div id="game-meteors-container"></div>
            <div id="game-msg" style="position: absolute; top:50%; left:50%; transform:translate(-50%, -50%); display:none; text-align:center; background:rgba(0,0,0,0.8); border:1px solid var(--card-border); padding:1rem 1.5rem; border-radius:12px; z-index:10;">
              <h4 style="color:#ef4444; margin-bottom:0.5rem;">게임 오버</h4>
              <button class="game-start-btn" id="game-restart-btn" style="margin-top:0;">다시 시작</button>
            </div>
          </div>
          <button class="game-start-btn" id="game-action-btn">게임 시작</button>
        </div>
      `;
      
      // Game state and variables
      const area = container.querySelector('#game-canvas-area');
      const player = container.querySelector('#game-player');
      const actionBtn = container.querySelector('#game-action-btn');
      const restartBtn = container.querySelector('#game-restart-btn');
      const scoreVal = container.querySelector('#game-score-val');
      const highVal = container.querySelector('#game-high-val');
      const msg = container.querySelector('#game-msg');
      const meteorsContainer = container.querySelector('#game-meteors-container');
      
      let isPlaying = false;
      let score = 0;
      let highScore = parseInt(localStorage.getItem('vibe_dodge_highscore') || '0', 10);
      let gameInterval = null;
      let meteors = [];
      let nextMeteorId = 0;
      
      highVal.textContent = highScore;
      
      // Player movement based on mouse relative to game area
      const onMouseMove = (e) => {
        if (!isPlaying) return;
        const rect = area.getBoundingClientRect();
        let x = e.clientX - rect.left;
        // Keep within bounds
        if (x < 16) x = 16;
        if (x > rect.width - 16) x = rect.width - 16;
        player.style.left = `${(x / rect.width) * 100}%`;
      };
      
      area.addEventListener('mousemove', onMouseMove);
      
      const startGame = () => {
        isPlaying = true;
        score = 0;
        scoreVal.textContent = score;
        msg.style.display = 'none';
        actionBtn.style.display = 'none';
        meteorsContainer.innerHTML = '';
        meteors = [];
        
        gameInterval = setInterval(() => {
          // Increase score
          score += 1;
          scoreVal.textContent = score;
          
          if (score > highScore) {
            highScore = score;
            highVal.textContent = highScore;
            localStorage.setItem('vibe_dodge_highscore', highScore);
          }
          
          // Spawn meteor
          if (Math.random() < 0.25) {
            const meteor = document.createElement('div');
            meteor.className = 'game-meteor';
            const size = Math.random() * 15 + 15;
            meteor.style.width = `${size}px`;
            meteor.style.height = `${size}px`;
            meteor.style.left = `${Math.random() * 90}%`;
            meteor.style.top = `-30px`;
            meteorsContainer.appendChild(meteor);
            
            meteors.push({
              el: meteor,
              x: parseFloat(meteor.style.left),
              y: -30,
              speed: Math.random() * 3 + 2.5,
              size: size
            });
          }
          
          // Move meteors and collision check
          const rect = area.getBoundingClientRect();
          const playerRect = player.getBoundingClientRect();
          
          for (let i = meteors.length - 1; i >= 0; i--) {
            const m = meteors[i];
            m.y += m.speed;
            m.el.style.top = `${m.y}px`;
            
            // Out of bounds removal
            if (m.y > rect.height) {
              m.el.remove();
              meteors.splice(i, 1);
              continue;
            }
            
            // Simple bounding box collision
            const mRect = m.el.getBoundingClientRect();
            if (
              mRect.left < playerRect.right &&
              mRect.right > playerRect.left &&
              mRect.top < playerRect.bottom &&
              mRect.bottom > playerRect.top
            ) {
              endGame();
              break;
            }
          }
        }, 1000 / 30);
      };
      
      const endGame = () => {
        isPlaying = false;
        clearInterval(gameInterval);
        msg.style.display = 'block';
        actionBtn.style.display = 'none';
      };
      
      actionBtn.addEventListener('click', startGame);
      restartBtn.addEventListener('click', startGame);
    }
  },
  journal: {
    filename: 'vibing_journal_app.js',
    url: 'localhost:3000/emotional-diary',
    prompt: '"유저가 오늘 하루 있었던 일들을 입력하고 지울 수 있는, 예쁜 보라색 테마의 감성적인 다이어리 메모 앱을 만들어줘."',
    logs: [
      '⚙️ Analyzing user prompt: "감성 다이어리 앱..."',
      '🎨 Applying styling rules: Glassmorphic containers & glowing purple accents...',
      '💻 Injecting dynamic diary-list storage (JSON parser)...',
      '✨ Designing smooth animations for note creation and removals...',
      '🛠️ Bundling logic and exporting reactive view controllers...',
      '🚀 Build success! Opening sandbox rendering server...'
    ],
    render: (container) => {
      container.innerHTML = `
        <div class="journal-preview">
          <div class="journal-header">
            <strong>💜 내 마음의 일기장</strong>
            <span style="font-size:0.8rem; opacity:0.7;" id="journal-time"></span>
          </div>
          <div class="journal-input-group">
            <input type="text" class="journal-input" placeholder="오늘 어떤 특별한 감정이 생기셨나요?" id="journal-new-input">
            <button class="journal-add-btn" id="journal-new-add">작성</button>
          </div>
          <div class="journal-list" id="journal-notes-list">
            <div class="journal-item">
              <div>🌟 바이브 코딩으로 웹 페이지를 3분 만에 만들었다! 신기하다.</div>
              <button class="del-btn">✕</button>
            </div>
            <div class="journal-item">
              <div>☕ 맛있는 에스프레소 한 잔을 마시며 편안하게 코딩을 감상하는 하루.</div>
              <button class="del-btn">✕</button>
            </div>
          </div>
        </div>
      `;
      
      const input = container.querySelector('#journal-new-input');
      const addBtn = container.querySelector('#journal-new-add');
      const list = container.querySelector('#journal-notes-list');
      const timeSpan = container.querySelector('#journal-time');
      
      // Live current time update
      const now = new Date();
      timeSpan.textContent = `${now.getMonth() + 1}월 ${now.getDate()}일`;
      
      // Input event listener
      const addNote = () => {
        const text = input.value.trim();
        if (!text) return;
        
        const note = document.createElement('div');
        note.className = 'journal-item';
        note.innerHTML = `
          <div>${text}</div>
          <button class="del-btn">✕</button>
        `;
        
        // Register delete listener
        note.querySelector('.del-btn').addEventListener('click', () => {
          note.style.opacity = '0';
          note.style.transform = 'translateY(-10px)';
          setTimeout(() => note.remove(), 300);
        });
        
        list.prepend(note);
        input.value = '';
      };
      
      addBtn.addEventListener('click', addNote);
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') addNote();
      });
      
      // Attach delete to existing items
      container.querySelectorAll('.del-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const item = e.target.closest('.journal-item');
          item.style.opacity = '0';
          item.style.transform = 'translateY(-10px)';
          setTimeout(() => item.remove(), 300);
        });
      });
    }
  },
  crypto: {
    filename: 'vibing_crypto_tracker.js',
    url: 'localhost:3000/crypto-dashboard',
    prompt: '"비트코인과 이더리움 시세를 2초마다 실시간으로 변동하면서, 오르면 녹색, 내리면 빨간색으로 깜빡이는 트래커를 구현해줘."',
    logs: [
      '⚙️ Analyzing user prompt: "실시간 가상자산 시세..."',
      '📈 Injecting currency definitions (BTC, ETH, SOL, XRP)...',
      '💻 Constructing active live polling simulation intervals (2000ms)...',
      '🎨 Defining status animations (glow flash states for positive/negative change)...',
      '⚙️ Optimizing layout rendering updates to prevent DOM thrashing...',
      '🚀 Build success! Injecting app sandbox preview environment...'
    ],
    render: (container) => {
      container.innerHTML = `
        <div class="crypto-preview">
          <div class="crypto-list">
            <div class="crypto-item" id="crypto-btc">
              <div class="crypto-info">
                <div class="crypto-icon-box crypto-icon-btc">₿</div>
                <div>
                  <strong style="color:#fff;">BTC</strong>
                  <span style="font-size:0.75rem; color:var(--text-muted); display:block;">Bitcoin</span>
                </div>
              </div>
              <div>
                <div class="crypto-price" id="btc-price">$67,420.00</div>
                <div class="crypto-change up" id="btc-change">+1.45%</div>
              </div>
            </div>
            
            <div class="crypto-item" id="crypto-eth">
              <div class="crypto-info">
                <div class="crypto-icon-box crypto-icon-eth">Ξ</div>
                <div>
                  <strong style="color:#fff;">ETH</strong>
                  <span style="font-size:0.75rem; color:var(--text-muted); display:block;">Ethereum</span>
                </div>
              </div>
              <div>
                <div class="crypto-price" id="eth-price">$3,845.50</div>
                <div class="crypto-change up" id="eth-change">+2.10%</div>
              </div>
            </div>
          </div>
          
          <div class="crypto-status-bar">
            <span>🔴 라이브 피드 (2초 주기 업데이트)</span>
            <button class="crypto-refresh-btn" id="crypto-refresh">수동 갱신</button>
          </div>
        </div>
      `;
      
      const btcPrice = container.querySelector('#btc-price');
      const btcChange = container.querySelector('#btc-change');
      const ethPrice = container.querySelector('#eth-price');
      const ethChange = container.querySelector('#eth-change');
      const refreshBtn = container.querySelector('#crypto-refresh');
      
      let prices = {
        btc: 67420.00,
        eth: 3845.50
      };
      
      const updatePrices = () => {
        // BTC update
        const btcDelta = (Math.random() - 0.48) * 150; // slightly upward biased
        const btcPrev = prices.btc;
        prices.btc += btcDelta;
        
        btcPrice.textContent = `$${prices.btc.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        const btcPct = ((btcDelta / btcPrev) * 100).toFixed(2);
        
        if (btcDelta >= 0) {
          btcChange.textContent = `+${btcPct}%`;
          btcChange.className = 'crypto-change up';
          flashPrice(btcPrice, 'up');
        } else {
          btcChange.textContent = `${btcPct}%`;
          btcChange.className = 'crypto-change down';
          flashPrice(btcPrice, 'down');
        }
        
        // ETH update
        const ethDelta = (Math.random() - 0.48) * 12;
        const ethPrev = prices.eth;
        prices.eth += ethDelta;
        
        ethPrice.textContent = `$${prices.eth.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
        const ethPct = ((ethDelta / ethPrev) * 100).toFixed(2);
        
        if (ethDelta >= 0) {
          ethChange.textContent = `+${ethPct}%`;
          ethChange.className = 'crypto-change up';
          flashPrice(ethPrice, 'up');
        } else {
          ethChange.textContent = `${ethPct}%`;
          ethChange.className = 'crypto-change down';
          flashPrice(ethPrice, 'down');
        }
      };
      
      const flashPrice = (element, direction) => {
        const originalColor = '#f8fafc';
        const flashColor = direction === 'up' ? '#22c55e' : '#ef4444';
        element.style.color = flashColor;
        element.style.transition = 'color 0.1s ease';
        
        setTimeout(() => {
          element.style.color = originalColor;
          element.style.transition = 'color 0.8s ease';
        }, 300);
      };
      
      // Auto-updates every 2 seconds
      const interval = setInterval(updatePrices, 2000);
      
      refreshBtn.addEventListener('click', () => {
        updatePrices();
      });
      
      // Cleanup interval on element destruction (if user switches preview)
      container.addEventListener('DOMNodeRemoved', (e) => {
        if (e.target === container.children[0]) {
          clearInterval(interval);
        }
      });
    }
  }
};

// Simulator Controller
let currentTemplate = 'game';
let isTyping = false;

const selectTemplateBtn = document.querySelectorAll('.sim-btn');
const tabBtnConsole = document.getElementById('tab-btn-console');
const tabBtnPreview = document.getElementById('tab-btn-preview');
const filenameEl = document.getElementById('sim-filename');
const urlEl = document.getElementById('preview-url');
const consoleHistory = document.getElementById('console-history-container');
const previewAppContainer = document.getElementById('preview-app-container');

// Tab Swapping
const switchTab = (tab) => {
  if (tab === 'console') {
    tabBtnConsole.classList.add('active');
    tabBtnPreview.classList.remove('active');
    document.getElementById('panel-console').classList.add('active');
    document.getElementById('panel-preview').classList.remove('active');
  } else {
    tabBtnConsole.classList.remove('active');
    tabBtnPreview.classList.add('active');
    document.getElementById('panel-console').classList.remove('active');
    document.getElementById('panel-preview').classList.add('active');
  }
};

tabBtnConsole.addEventListener('click', () => switchTab('console'));
tabBtnPreview.addEventListener('click', () => switchTab('preview'));

// Start typing script output simulation
const runVibeSim = (templateId) => {
  if (isTyping) return;
  isTyping = true;
  
  const tData = templates[templateId];
  filenameEl.textContent = tData.filename;
  urlEl.textContent = tData.url;
  
  // Set console back to initial state
  switchTab('console');
  consoleHistory.innerHTML = `
    <div class="history-item">
      <div class="history-prompt">${tData.prompt}</div>
      <div class="history-output" id="console-typing-text"></div>
    </div>
  `;
  
  const textOutput = consoleHistory.querySelector('#console-typing-text');
  previewAppContainer.innerHTML = `
    <div class="placeholder-preview">
      <h5>빌드 완료 후 미리보기가 가능합니다.</h5>
      <p>Console 탭에서 빌드 진행 상황을 먼저 지켜보세요.</p>
    </div>
  `;
  
  let lineIdx = 0;
  
  const typeNextLine = () => {
    if (lineIdx < tData.logs.length) {
      const line = document.createElement('div');
      line.textContent = tData.logs[lineIdx];
      line.style.opacity = '0';
      line.style.transform = 'translateX(-5px)';
      line.style.transition = 'all 0.25s ease';
      line.style.marginBottom = '0.4rem';
      
      textOutput.appendChild(line);
      
      // Trigger smooth render
      setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'translateX(0)';
      }, 50);
      
      lineIdx++;
      // Random typing latency (300ms to 700ms per output block to feel realistic)
      setTimeout(typeNextLine, Math.random() * 300 + 400);
    } else {
      // Completed typing compilation
      const successLine = document.createElement('div');
      successLine.innerHTML = `<span style="color:var(--accent-cyan)">✔ Build sequence complete. Launching visual module in sandbox.</span>`;
      successLine.style.marginTop = '0.8rem';
      textOutput.appendChild(successLine);
      
      // Render components to sandbox
      tData.render(previewAppContainer);
      
      // Automatically switch to Preview App tab after 1.2s to show off live build
      setTimeout(() => {
        switchTab('preview');
        isTyping = false;
      }, 1200);
    }
  };
  
  // Start the typing loop
  setTimeout(typeNextLine, 500);
};

// Sidebar click handler
selectTemplateBtn.forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (isTyping) return; // ignore clicks during typing simulation
    
    const targetBtn = e.currentTarget;
    selectTemplateBtn.forEach(b => b.classList.remove('active'));
    targetBtn.classList.add('active');
    
    const templateId = targetBtn.getAttribute('data-template');
    currentTemplate = templateId;
    runVibeSim(templateId);
  });
});

// Run default Space Dodge simulation on load
window.addEventListener('load', () => {
  runVibeSim('game');
});
