/*
  Card controller: memory cards, future cards, flip cards and keyboard access.
*/
(function () {
  'use strict';

  const App = window.ChildrenDayGift || (window.ChildrenDayGift = {});

  const memoryCardData = [
    { title: '干脆面水浒卡', icon: '🃏', desc: '小时候为了集齐108将，不知道吃了多少包小浣熊干脆面。每次撕开包装的那一刻，心跳加速，希望抽到自己缺的那一张。虽然到最后也没集齐，但那段时光真的很美好。', img: '' },
    { title: '喜羊羊与灰太狼', icon: '🐑', desc: '放学铃声一响就飞奔回家，打开电视，青青草原的故事准时上演。灰太狼永远抓不到羊，我们也永远看不腻。那些简单的快乐，现在想想真是珍贵。', img: '' },
    { title: '老冰棍和辣条', icon: '🍦', desc: '五毛钱的老冰棍，一毛钱一根的辣条，校门口小卖部是我们童年的天堂。虽然大人们说辣条不健康，但那又咸又辣的味道就是童年的味道呀。', img: '' },
    { title: '跳皮筋丢沙包', icon: '⚽', desc: '课间十分钟也要抓紧时间跳一把皮筋，放学后在小巷子里丢沙包，天黑了都舍不得回家。那些游戏的规则还记得吗？"马兰开花二十一"……', img: '' },
    { title: '传小纸条', icon: '📝', desc: '上课趁老师转身写板书，飞快地把纸条塞给同桌。纸条上写的可能只是一句"中午吃啥"，但那种偷偷摸摸的紧张感和收到回信时的窃喜，是现在微信永远替代不了的。', img: '' },
    { title: '大大泡泡糖', icon: '🫧', desc: '攒了一周的零花钱，就为了去小卖部买几块大大泡泡糖。吹出一个巨大的泡泡然后在脸上炸开的瞬间，又气又好笑。糖纸里还藏着纹身贴呢！', img: '' },
    { title: '偷偷看电视', icon: '📺', desc: '爸妈出门前"不许看电视"的叮嘱还在耳边，他们一走就立刻打开电视。还要掐着时间提前关掉，用电风扇对着电视机散热，以为这样就不会被发现……', img: '' },
    { title: '踩水坑', icon: '🌧️', desc: '下雨天穿着雨鞋专挑水坑踩，看水花四溅，笑得像个傻子。回家一身泥巴被妈妈骂，但下次下雨还是会忍不住。快乐就是这么简单。', img: '' }
  ];

  const futureCardData = [
    { title: '环游世界', icon: '🌍', desc: '背上行囊，走遍地球每一个角落。去冰岛看极光，去东京吃拉面，去巴黎铁塔下拍照，去撒哈拉数星星。世界那么大，你的脚步一定可以到达。', img: '', video: '' },
    { title: '心仪的Offer', icon: '💼', desc: '做自己真正热爱的工作，每天醒来都对生活充满期待。也许是大厂的程序员，也许是独立设计师，也许是开一家自己的小店——无论哪条路，你都会闪闪发光。', img: '', video: '' },
    { title: '甜甜的恋爱', icon: '💕', desc: '遇见一个懂你的人，可以一起看日出、一起淋雨、一起在深夜聊天到忘记时间。他会珍惜你的可爱，也会包容你的小脾气。', img: '', video: '' },
    { title: '温馨小窝', icon: '🏠', desc: '一个属于自己的空间，阳光能晒到被子上，厨房飘着咖啡香，书架塞满了你爱的书。不管外面世界多喧嚣，这里永远是你的避风港。', img: '', video: '' },
    { title: '保持童心', icon: '😊', desc: '无论多大年纪，都要像现在一样保持好奇心和对世界的热爱。继续喜欢可爱的玩具，继续追喜欢的动漫，继续做一个有趣的大人。', img: '', video: '' },
    { title: '成为理想中的大人', icon: '🌟', desc: '小时候我们总说"等我长大了……"，现在你真的长大了。希望你没有辜负那个满怀期待的小孩，成为了TA想象中那个很酷的大人。', img: '', video: '' }
  ];

  App.CardController = {
    init({ openModal } = {}) {
      const interactiveCards = document.querySelectorAll('.flip-card[data-flip], .memory-card[data-card], .future-card[data-future]');

      interactiveCards.forEach((card) => {
        const label = card.querySelector('h3')?.innerText.replace(/\s+/g, ' ') || '打开卡片';
        card.setAttribute('role', 'button');
        card.setAttribute('tabindex', '0');
        card.setAttribute('aria-label', label);
        card.addEventListener('keydown', (event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            card.click();
          }
        });
      });

      document.querySelectorAll('.flip-card[data-flip]').forEach((card) => {
        card.addEventListener('click', () => {
          document.querySelectorAll('.flip-card.flipped').forEach((flippedCard) => {
            if (flippedCard !== card) flippedCard.classList.remove('flipped');
          });
          card.classList.toggle('flipped');
        });
      });

      document.querySelectorAll('.memory-card[data-card]').forEach((card) => {
        card.addEventListener('click', () => {
          const data = memoryCardData[Number.parseInt(card.dataset.card, 10)];
          if (data) openModal?.(data);
        });
      });

      document.querySelectorAll('.future-card[data-future]').forEach((card) => {
        card.addEventListener('click', () => {
          const data = futureCardData[Number.parseInt(card.dataset.future, 10)];
          if (data) openModal?.(data);
        });
      });

      return {
        memoryCardData,
        futureCardData
      };
    }
  };
})();
