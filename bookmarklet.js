// Claude Token Usage Monitor Bookmarklet
// 이 파일을 북마크릿으로 변환하려면 아래 코드를 한 줄로 압축하고 javascript: 접두사를 붙여야 합니다.

(function() {
  'use strict';

  // Claude 웹사이트인지 확인
  if (!window.location.hostname.includes('claude.ai')) {
    alert('이 북마크릿은 Claude 웹사이트(claude.ai)에서만 작동합니다.');
    return;
  }

  // 기존 모니터 창이 있으면 제거
  const existingMonitor = document.getElementById('claude-token-monitor');
  if (existingMonitor) {
    existingMonitor.remove();
    return; // 토글 기능
  }

  // 정보 수집
  const info = collectUsageInfo();

  // UI 생성
  createMonitorUI(info);

  function collectUsageInfo() {
    const result = {
      messageCount: 0,
      estimatedTokens: 0,
      usageWarning: null,
      conversationLength: 0
    };

    // 메시지 수 카운트 (Claude 대화 구조 분석)
    // Claude UI는 변경될 수 있으므로 여러 선택자 시도
    const messageSelectors = [
      '[data-testid="message"]',
      '[class*="message"]',
      '[role="article"]',
      '.font-user-message',
      '.font-claude-message'
    ];

    let messages = [];
    for (const selector of messageSelectors) {
      messages = document.querySelectorAll(selector);
      if (messages.length > 0) break;
    }

    result.messageCount = messages.length;

    // 텍스트 길이 기반 토큰 추정 (대략 1 토큰 = 4 글자)
    let totalTextLength = 0;
    messages.forEach(msg => {
      totalTextLength += msg.textContent.length;
    });
    result.estimatedTokens = Math.ceil(totalTextLength / 4);

    // 대화 길이 (스크롤 높이)
    const mainContent = document.querySelector('main') || document.body;
    result.conversationLength = mainContent.scrollHeight;

    // 사용량 경고 메시지 찾기
    const warningSelectors = [
      '[class*="usage"]',
      '[class*="limit"]',
      '[class*="warning"]',
      '[data-testid*="usage"]'
    ];

    for (const selector of warningSelectors) {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        const text = el.textContent.toLowerCase();
        if (text.includes('limit') || text.includes('usage') || text.includes('한도')) {
          result.usageWarning = el.textContent.trim();
        }
      });
    }

    return result;
  }

  function createMonitorUI(info) {
    // 오버레이 생성
    const monitor = document.createElement('div');
    monitor.id = 'claude-token-monitor';
    monitor.innerHTML = `
      <div style="
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        z-index: 10000;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        min-width: 300px;
        max-width: 400px;
        backdrop-filter: blur(10px);
      ">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
          <h3 style="margin: 0; font-size: 18px; font-weight: 600;">📊 Claude 사용량 모니터</h3>
          <button id="close-monitor" style="
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            width: 28px;
            height: 28px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            line-height: 1;
            transition: background 0.2s;
          " onmouseover="this.style.background='rgba(255,255,255,0.3)'"
             onmouseout="this.style.background='rgba(255,255,255,0.2)'">×</button>
        </div>

        <div style="background: rgba(255,255,255,0.1); padding: 15px; border-radius: 8px; margin-bottom: 12px;">
          <div style="margin-bottom: 10px;">
            <div style="font-size: 12px; opacity: 0.9; margin-bottom: 4px;">메시지 수</div>
            <div style="font-size: 24px; font-weight: bold;">${info.messageCount}개</div>
          </div>
          <div style="margin-bottom: 10px;">
            <div style="font-size: 12px; opacity: 0.9; margin-bottom: 4px;">추정 토큰</div>
            <div style="font-size: 24px; font-weight: bold;">${info.estimatedTokens.toLocaleString()}</div>
            <div style="font-size: 11px; opacity: 0.7; margin-top: 2px;">* 대략적인 추정치입니다</div>
          </div>
          <div>
            <div style="font-size: 12px; opacity: 0.9; margin-bottom: 4px;">대화 길이</div>
            <div style="font-size: 16px; font-weight: 600;">${(info.conversationLength / 1000).toFixed(1)}k px</div>
          </div>
        </div>

        ${info.usageWarning ? `
          <div style="
            background: rgba(255, 193, 7, 0.2);
            border-left: 4px solid #ffc107;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 12px;
            font-size: 13px;
          ">
            ⚠️ ${info.usageWarning}
          </div>
        ` : `
          <div style="
            background: rgba(76, 175, 80, 0.2);
            border-left: 4px solid #4caf50;
            padding: 12px;
            border-radius: 6px;
            margin-bottom: 12px;
            font-size: 13px;
          ">
            ✅ 사용량 경고 없음
          </div>
        `}

        <div style="font-size: 11px; opacity: 0.7; text-align: center; margin-top: 15px;">
          다시 클릭하여 닫기
        </div>
      </div>
    `;

    document.body.appendChild(monitor);

    // 닫기 버튼 이벤트
    document.getElementById('close-monitor').addEventListener('click', () => {
      monitor.remove();
    });

    // ESC 키로 닫기
    const escHandler = (e) => {
      if (e.key === 'Escape') {
        monitor.remove();
        document.removeEventListener('keydown', escHandler);
      }
    };
    document.addEventListener('keydown', escHandler);
  }
})();
