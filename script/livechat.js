// JavaScript Document

var username = '';
var onlineUsers = 1;
var messageId = 0;

var initialMessages = [
  { author: 'システム', content: '合同説明会のライブチャットが開始されました！', type: 'npc', time: getCurrentTime() },
  { author: 'AI アシスタント', content: '皆さん、お疲れさまです！何かご質問があればお気軽にどうぞ ', type: 'npc', time: getCurrentTime() }
];

var npcResponses = {
  '履歴書': ['履歴書は面接の1週間前までに準備するのがベストですね！手書きでもPCでもOKです ', '履歴書の写真は3ヶ月以内のものを使用してくださいね'],
  '面接': ['面接では明るい挨拶と笑顔が一番大切です！緊張しても大丈夫ですよ ', '面接前に企業研究をしっかりしておくと安心ですね'],
  '質問': ['積極的に質問するのは素晴らしいことです！遠慮なくどうぞ', '他にも気になることがあればお聞かせください'],
  'ありがとう': ['どういたしまして！お役に立てて嬉しいです ', 'いつでもお声かけください！応援しています '],
  '緊張': ['緊張するのは当然です。深呼吸して、自分らしさを大切にしてくださいね ', '練習を重ねることで自信がつきますよ！頑張って '],
  '不安': ['不安な気持ち、よく分かります。一歩ずつ進んでいけば大丈夫ですよ ', '分からないことがあれば、いつでも質問してくださいね'],
  "default": ['なるほど、そうなんですね！他にも何かあればお聞かせください ', '興味深いお話ですね。皆さんはいかがですか？', 'そのような視点もありますね。参考になります ']
};

var sampleMessages = [
  { author: 'はるな', content: '自分にあった業界みつけたい～', delay: 3000 },
  { author: 'こーせー', content: 'とりま予約しました！！', delay: 4000 },
  { author: 'カイさま', content: 'EXPOに参加するメリットって何ですか？', delay: 6000 },
  { author: 'ゆうちけ', content: '1人で行く人どのくらいいる？', delay: 7000 },
  { author: 'ななお', content: '会場には何を持って行けばいい？', delay: 8000 },
  { author: 'ちっひー', content: '先輩の体験談ってどこで聞けますか？', delay: 9000 },
  { author: 'マグロ', content: '今の時期はEXPO行った方がいいよ！！', delay: 9500 }
];

function zero2(n) { return (n < 10 ? '0' : '') + n; }

function getCurrentTime() {
  var now = new Date();
  return zero2(now.getHours()) + ':' + zero2(now.getMinutes());
}

function setUsername() {
  var input = document.getElementById('usernameInput');
  if (input.value.trim()) {
    username = input.value.trim();
    document.getElementById('userSetup').style.display = 'none';
    document.getElementById('onlineCounter').style.display = 'block';
    document.getElementById('inputArea').style.display = 'flex';

    addMessage('システム', username + ' さんが参加しました ', 'npc');
    for (var i = 0; i < initialMessages.length; i++) {
      var msg = initialMessages[i];
      addMessage(msg.author, msg.content, msg.type, msg.time);
    }
    startSampleMessages();
    document.getElementById('chatInput').focus();
  }
}

function addMessage(author, content, type, time) {
  if (typeof type === 'undefined') type = 'other';
  var chatHistory = document.getElementById('chatHistory');
  var messageDiv = document.createElement('div');
  messageDiv.className = 'chat-message ' + type;
  messageDiv.id = 'msg-' + (messageId++);
  var timeStr = time || getCurrentTime();
  messageDiv.innerHTML =
    '<div class="message-header">' +
      '<span class="message-author">' + author + '</span>' +
      '<span class="message-time">' + timeStr + '</span>' +
    '</div>' +
    '<div class="message-content">' + content + '</div>';

  chatHistory.appendChild(messageDiv);
  chatHistory.scrollTop = chatHistory.scrollHeight;

  if (type === 'user') {
    setTimeout(function () {
      var response = generateNPCResponse(content);
      if (response) {
        addMessage('AI アシスタント', response, 'npc');
      }
    }, 1000 + Math.random() * 2000);
  }
}

function generateNPCResponse(userMessage) {
  var message = String(userMessage || '').toLowerCase();
  for (var key in npcResponses) {
    if (!npcResponses.hasOwnProperty(key) || key === 'default') continue;
    if (message.indexOf(key) !== -1) {
      var arr = npcResponses[key];
      return arr[Math.floor(Math.random() * arr.length)];
    }
  }
  if (Math.random() < 0.3) {
    var defArr = npcResponses["default"];
    return defArr[Math.floor(Math.random() * defArr.length)];
  }
  return null;
}

function sendMessage() {
  var input = document.getElementById('chatInput');
  var message = input.value.trim();
  if (message && username) {
    addMessage(username, message, 'user');
    input.value = '';
    input.style.height = 'auto';
    input.focus();
  }
}

function startSampleMessages() {
  for (var i = 0; i < sampleMessages.length; i++) {
    (function (msg, index) {
      setTimeout(function () {
        addMessage(msg.author, msg.content, 'other');
        if (index < 3) {
          onlineUsers++;
          var oc = document.getElementById('onlineCount');
          if (oc) oc.textContent = onlineUsers;
        }
      }, msg.delay);
    })(sampleMessages[i], i);
  }
}

document.addEventListener('DOMContentLoaded', function () {
  var chatInput = document.getElementById('chatInput');
  if (chatInput) {
    chatInput.addEventListener('input', function () {
      this.style.height = 'auto';
      this.style.height = Math.min(this.scrollHeight, 120) + 'px';
    });

    chatInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
  }

  setInterval(function () {
    var change = Math.random() > 0.5 ? 1 : -1;
    onlineUsers = Math.max(1, Math.min(onlineUsers + change, 15));
    var oc2 = document.getElementById('onlineCount');
    if (oc2) oc2.textContent = onlineUsers;
  }, 30000);
});

// HTML の onclick から呼べるように公開
window.setUsername = setUsername;
window.sendMessage = sendMessage;
