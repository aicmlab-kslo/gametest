// Game data: Items, Maps, Interactions, Enemies, and Endings

export const ITEMS = {
  red_packet: {
    id: 'red_packet',
    name: '無主的紅利是',
    icon: '🧧',
    desc: '一張在美術館紅地毯上拾到的舊款利是封，邊角微焦，裡面似乎硬硬的，像是藏著一縷黑髮與銅錢。'
  },
  velvet_flower: {
    id: 'velvet_flower',
    name: '五瓣紅絨花',
    icon: '🌺',
    desc: '傳統新娘頭飾紅絨花。花瓣的鮮紅正隨著你的脈搏微弱跳動——這是你在陰間迴廊裡的「命花」。'
  },
  seal_pin: {
    id: 'seal_pin',
    name: '「聘」字木印',
    icon: '🪵',
    desc: '從《哭嫁》畫框背面找到的沉重木雕印章，刻著古老的「聘」字，隱約聞到樟腦與香燭味。'
  },
  seal_ying: {
    id: 'seal_ying',
    name: '「迎」字木印',
    icon: '🪵',
    desc: '在鏡廳東側木盒裡發現的木雕印章，刻著「迎」字。印面沾著些許暗紅色的印泥。'
  },
  lighter: {
    id: 'lighter',
    name: '黃銅打火機',
    icon: '🔥',
    desc: '周明的舊款黃銅打火機，機身刻著「平安」二字。雖然火石有點磨損，但依然能點出穩定的火苗。'
  },
  almanac_page: {
    id: 'almanac_page',
    name: '通勝殘頁',
    icon: '📜',
    desc: '周明隨身攜帶的舊《通勝》缺頁，上面用紅筆圈住：「鬼門開於亥末，冥婚拜堂必於【子時正 (23:00)】。」'
  },
  dragon_candles: {
    id: 'dragon_candles',
    name: '龍鳳紅燭',
    icon: '🕯️',
    desc: '一對精雕細琢的傳統龍鳳花燭，燭身冰冷得像蠟像皮膚一樣。必須用火點燃在神檯上。'
  },
  crimson_thread: {
    id: 'crimson_thread',
    name: '陰婚紅線',
    icon: '🧵',
    desc: '從紅漆嫁妝箱取得的粗紅絲線，摸上去居然有點溫熱，彷彿另一端正牽著什麼人的手腕。'
  },
  shears: {
    id: 'shears',
    name: '裁剪利剪',
    icon: '✂️',
    desc: '1960年代香港裁縫常用的黑鐵大剪刀，刀鋒異常鋒利，連纏繞魂魄的陰婚紅線也能剪斷。'
  },
  newspaper: {
    id: 'newspaper',
    name: '1967年舊剪報',
    icon: '📰',
    desc: '發黃的《華僑日報》剪報：「西營盤德輔道西舊唐樓昨日突發無名火警，陳家待嫁千金失蹤於火場，現場僅餘半幅婚畫……」'
  }
};

export const ENDINGS = {
  ending_a: {
    id: 'ending_a',
    badge: 'TRUE ENDING ・ 結局 A',
    title: '《良緣未盡・共歸人間》',
    desc:
      '隨著打火機的火苗吞噬《百年好合・冥嫁圖》，漫天紅綢與紙灰化作點點暖光。\n' +
      '周明緊緊拉住你的手腕，兩人衝出崩塌的唐樓迴廊。\n\n' +
      '再睜開眼時，美術館的冷氣與廣播聲重新響起，窗外是西營盤淅瀝的夏夜驟雨。\n' +
      '「咦……小姐，你頭先好似差啲暈低？」身旁的男子扶著眼鏡關切地問。他看起來有些眼熟，卻又想不起名字。\n' +
      '直到你無意間摸到口袋裡那朵完好無缺的五瓣紅絨花，而他低頭看著自己袖口焦黑的痕跡，拿出了刻著「平安」的黃銅打火機。\n\n' +
      '兩人相視一怔，隨後輕輕笑了起來。\n' +
      '「唔知點解，好似欠咗你一餐飯。」周明望向街角的茶餐廳燈牌，「下個禮拜，去飲杯熱奶茶壓驚？」'
  },
  ending_b: {
    id: 'ending_b',
    badge: 'NORMAL ENDING ・ 結局 B',
    title: '《紙灰飛盡・獨行夜市》',
    desc:
      '你借著神檯殘火燒毀了《冥嫁圖》，獨自一人衝出烈火與紙灰瀰漫的祭壇。\n\n' +
      '醒來時，陳氏民俗藝術館正準備閉館，職員催促著最後一批觀眾離開。\n' +
      '你喘著氣回頭望向展廳中央——原本掛著《冥嫁圖》的牆面空無一物，彷彿那幅畫從未存在過。\n\n' +
      '只是在角落的「舊香港人物紙紮」展櫃裡，不知何時多了一尊穿著卡其色舊風衣、戴著眼鏡的紙紮男偶。\n' +
      '他靜靜地望著出口的方向，手心裡似乎還攥著半張焦黑的《通勝》。'
  },
  ending_c: {
    id: 'ending_c',
    badge: 'BAD ENDING ・ 結局 C',
    title: '《永結同心・畫中嫁》',
    desc:
      '「真係乖……同我一齊著起龍鳳褂，就唔會再寂寞啦。」\n' +
      '當你的指尖觸碰到那封雙喜金紅包時，耳邊響起了悠遠而喜慶的嗩吶與鑼鼓聲。\n' +
      '視線漸漸染上一層溫柔的朱紅，花轎的紅紗垂落下來，將人間的雨聲徹底隔絕。\n\n' +
      '翌日清晨，西營盤藝術館的館長驚喜地發現，鎮館畫作《冥嫁圖》不知為何變得更加栩栩如生——\n' +
      '畫中的大紅花轎旁，如今並肩坐著兩位面帶微笑、身穿龍鳳裙褂的年輕新娘。'
  }
};

// Helper to build 2D maps cleanly from ASCII blueprints
const CHAR_TO_TILE = {
  '.': 0, // void
  '_': 1, // parquet wood
  ',': 2, // mosaic floor
  'r': 3, // red carpet
  '#': 4, // gallery wall
  '%': 5, // dark tong lau wall
  'D': 6, // locked door
  'O': 7, // open door / stairs
  'E': 8, // display pedestal / table
  'P': 9, // framed painting
  'L': 10, // lantern pillar
  'S': 11, // bridal sedan chair
  'W': 12, // water basin (heal)
  'A': 13, // ancestral altar
  'C': 14, // camphorwood chest
  'M': 15, // mirror
  'G': 16, // paper doll effigy
  'K': 17, // grandfather clock
  'T': 18, // banquet table
  'X': 19, // sealed talisman door
  'Y': 20 // red thread knot pillar
};

export function parseMap(rows) {
  return rows.map((row) => row.split('').map((ch) => CHAR_TO_TILE[ch] ?? 0));
}

export const ROOMS = {
  hall_normal: {
    id: 'hall_normal',
    name: '西營盤・陳氏民俗藝術館（展覽大廳）',
    bgm: 'gallery',
    isCursed: false,
    grid: parseMap([
      '####################',
      '#________PP________#',
      '#________rr________#',
      '#__E_____rr_____E__#',
      '#________rr________#',
      '#_E______rr________#',
      '#________rr________#',
      '#________rr________#',
      '#________rr_____S__#',
      '#___E____rr________#',
      '#________rr________#',
      '#__L_____rr_____L__#',
      '#________rr________#',
      '#________rr________#',
      '#########OO#########'
    ]),
    solidTiles: [0, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    npcs: [
      {
        id: 'staff',
        sprite: 'npc_staff',
        x: 2,
        y: 6,
        dir: 'right',
        condition: (f) => !f.cursed
      }
    ],
    objects: [
      {
        id: 'reception_desk',
        x: 2,
        y: 5,
        onInteract: (g) => {
          if (!g.flags.cursed) {
            g.say([
              { speaker: 'narrator', text: '前台擺放著《百年好合・舊日婚嫁展》的宣傳單張。' },
              { speaker: 'narrator', text: '「今晚七點半閉館，請勿觸碰展品，亦切勿拾取地面來歷不明的紅色物件。」' }
            ]);
          } else {
            g.say([{ speaker: 'narrator', text: '原本整齊的單張全都變成了空白的黃紙，上面滲出淡淡血漬。' }]);
          }
        }
      },
      {
        id: 'staff_talk',
        x: 2,
        y: 6,
        condition: (f) => !f.cursed,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', name: '美術館職員', text: '「小姐，就快落閘喇，睇埋中央幅《冥嫁圖》就準備走啦。出面落緊好大雨呀。」' },
            { speaker: 'ching', mood: 'normal', text: '「唔該晒，我睇多陣就走。」' }
          ]);
        }
      },
      {
        id: 'exhibit_kwa',
        x: 3,
        y: 3,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '展櫃：《龍鳳裙褂》（約1960年代・香港製造）。金銀線密密麻麻繡著龍鳳呈祥。' },
            {
              speaker: 'narrator',
              text: g.flags.cursed
                ? '仔細一看，裙褂的領口內側竟然繡著一個細小的「奠」字……'
                : '牌上寫著：傳統香港新娘出閣所穿，寓意百年好合。'
            }
          ]);
        }
      },
      {
        id: 'exhibit_paper',
        x: 16,
        y: 3,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '展櫃：《紙紮婚嫁禮盒》。紙紮的金銀首飾與龍鳳餅精緻得像真的一樣。' },
            {
              speaker: 'narrator',
              text: g.flags.cursed
                ? '玻璃櫃內突然傳來「沙沙」的刮玻璃聲，紙紮公仔似乎轉過了頭看你。'
                : '註解：舊時若未婚女子早逝，家人會延請紙紮師傅紮作全套嫁妝以行冥婚。'
            }
          ]);
        }
      },
      {
        id: 'exhibit_sedan',
        x: 16,
        y: 8,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '展品：《大紅八抬花轎》。朱紅色的布簾緊緊垂下，裡面一片漆黑。' },
            {
              speaker: 'ching',
              mood: g.flags.cursed ? 'scared' : 'normal',
              text: g.flags.cursed ? '「……轎簾好似啱啱郁過一下？」' : '「雖然係展品，但望落去總覺得裡面坐咗人咁……」'
            }
          ]);
        }
      },
      {
        id: 'exhibit_pamphlet',
        x: 4,
        y: 9,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '展板：《香港冥婚習俗》。\n「民間相傳，若在路邊拾起無主紅利是或新娘頭花，即代表答應陰間親事，須於子時過門……」' }
          ]);
        }
      },
      {
        id: 'flower_pedestal',
        x: 6,
        y: 6,
        condition: (f) => f.cursed && !f.gotFlower,
        onInteract: (g) => {
          g.flags.gotFlower = true;
          g.addItem('velvet_flower');
          g.setHP(5);
          g.updateGridTile('hall_normal', 6, 6, 2);
          g.say([
            { speaker: 'narrator', text: '紅木底座上放著一朵鮮紅欲滴的【五瓣紅絨花】，旁邊有一張字條：' },
            { speaker: 'narrator', text: '「既已拾利是，便須帶花上轎。花瓣若盡落，魂魄便散。」' },
            { speaker: 'ching', mood: 'scared', text: '「呢朵絨花好暖……總覺得如果花瓣跌晒，我都會跟住消失。」\n（已獲得【五瓣紅絨花】，生命值顯示已開啟！遇到神檯「淨水盤」可補充花瓣。）' }
          ]);
        }
      },
      {
        id: 'red_packet_drop',
        x: 9,
        y: 6,
        condition: (f) => f.paintingInspected && !f.cursed,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '紅地毯上不知何時多了一封壓著金線的【無主的紅利是】。' },
            {
              speaker: 'ching',
              mood: 'normal',
              text: '「咦？頭先明明無嘢喺度……要執起佢睇下嗎？」',
              choices: [
                {
                  label: '拾起紅利是',
                  action: () => g.triggerBlackout()
                },
                {
                  label: '唔好亂執，退後一步',
                  action: () => {
                    g.say([
                      { speaker: 'narrator', text: '你剛想轉身離開，一陣陰冷的穿堂風突然吹過腳踝，紅利是竟然自動貼上了你的鞋尖！' },
                      { speaker: 'ghost', text: '「執咗……就唔好反悔呀……」' }
                    ], () => g.triggerBlackout());
                  }
                }
              ]
            }
          ]);
        }
      },
      {
        id: 'main_painting',
        x: [9, 10],
        y: 1,
        onInteract: (g) => {
          if (!g.flags.cursed) {
            g.flags.paintingInspected = true;
            g.say([
              { speaker: 'narrator', text: '鎮館巨畫：《百年好合・冥嫁圖》。畫中描繪著陰暗的舊唐樓裡，一位穿著大紅裙褂的新娘靜靜坐在花轎旁。' },
              { speaker: 'ching', mood: 'normal', text: '「畫得好細緻，但新娘對眼好似望實我咁……」' },
              { speaker: 'narrator', text: '突然，「啪」一聲輕響，似乎有什麼東西掉在你身後的紅地毯（正中央）上了。' }
            ]);
          } else if (!g.flags.gotFlower) {
            g.say([
              { speaker: 'narrator', text: '畫框後面出現了一條滲著冷氣的向下石階！但在這之前，紅地毯左側好像多了一個發光的底座（x:6, y:6）……' }
            ]);
          } else {
            g.say([
              { speaker: 'narrator', text: '你望向畫框後方的暗門，隱約聽見樓下傳來輕微的嗩吶與銅鏡碰撞聲。' }
            ], () => g.warp('corridor_red', 2, 12, 'up'));
          }
        }
      },
      {
        id: 'front_exit',
        x: [9, 10],
        y: 14,
        onInteract: (g) => {
          if (!g.flags.cursed) {
            g.say([{ speaker: 'narrator', text: '玻璃大門外暴雨傾盆。你還想再看一下中央那幅《冥嫁圖》再離開。' }]);
          } else {
            g.say([
              { speaker: 'narrator', text: '大門已被數張寫著「急急如律令」的血紅封條死死封住，完全推不動！' },
              { speaker: 'ching', mood: 'scared', text: '「點算……電話都無訊號，所有人都唔見晒！睇嚟只能從幅畫後面搵出路……」' }
            ]);
          }
        }
      }
    ]
  },

  corridor_red: {
    id: 'corridor_red',
    name: '陰間迴廊・紅廊與鏡廳',
    bgm: 'cursed',
    isCursed: true,
    grid: parseMap([
      '%%%%%%%%%%%%%%%%%%%%%%%%',
      '%,,,P,,P,,,P,,,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,L,,,,L,,,,%%%,,,C,,,%',
      '%,,,,,,,,,,,,%,,,,,,,,,%',
      '%,,,,M,,,,,,,%,,,,,,,,,%',
      '%,,,,,,,,,,,,%,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,D',
      '%W,,,,,,,,,,,%,,,,,,,,,%',
      '%,,,,,,,,,,,,%,,,,,,,,,%',
      '%,,,,,,,,,,,,%,,,,,,,,,%',
      '%,,L,,,,,,,,,%%,,,,,,,L%',
      '%,,,,,,,,,,,,,,,G,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%%%%%%%%%%%%%%%%%%%%%%%%'
    ]),
    solidTiles: [0, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    enemies: [
      {
        id: 'doll_corridor',
        sprite: 'enemy_doll',
        x: 18,
        y: 8,
        homeX: 18,
        homeY: 8,
        mode: 'patrol',
        range: 3.0,
        speed: 1.55
      }
    ],
    objects: [
      {
        id: 'corridor_water',
        x: 1,
        y: 8,
        onInteract: (g) => g.useHealingBasin('corridor_water')
      },
      {
        id: 'painting_groom',
        x: 4,
        y: 1,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '畫作：《無臉新郎》。畫中男子穿著長衫馬褂，胸前掛著大紅花球，但臉部的位置卻被白紙糊住。' },
            { speaker: 'ching', mood: 'scared', text: '「上面寫住：『缺一良人，以生人補之』……好毛骨悚然。」' }
          ]);
        }
      },
      {
        id: 'painting_crying',
        x: 7,
        y: 1,
        onInteract: (g) => {
          if (!g.flags.mirrorClue) {
            g.say([
              { speaker: 'narrator', text: '畫作：《哭嫁》。一位新娘掩面而泣，畫框邊緣似乎有點鬆脫，但一時摸不著頭緒。' }
            ]);
          } else if (!g.flags.gotPinSeal) {
            g.flags.gotPinSeal = true;
            g.addItem('seal_pin');
            g.say([
              { speaker: 'narrator', text: '你想起照妖銅鏡裡的提示，伸手探入《哭嫁》畫框背後——' },
              { speaker: 'narrator', text: '摸到一塊冰冷沉重的木印！\n（獲得了【「聘」字木印】！）' }
            ]);
          } else {
            g.say([{ speaker: 'narrator', text: '《哭嫁》畫中女子的淚痕似乎淡了一點。' }]);
          }
        }
      },
      {
        id: 'plaque_three_books',
        x: 11,
        y: 1,
        onInteract: (g) => {
          if (g.flags.corridorUnlocked) {
            g.say([{ speaker: 'narrator', text: '牌匾上的「三書六禮・下聘親迎」八字正發出微弱的金光。東側盡頭的門已經打開了。' }]);
            return;
          }
          const hasPin = g.hasItem('seal_pin');
          const hasYing = g.hasItem('seal_ying');
          if (hasPin && hasYing) {
            g.flags.corridorUnlocked = true;
            g.removeItem('seal_pin');
            g.removeItem('seal_ying');
            g.updateGridTile('corridor_red', 23, 7, 7);
            g.sound.sfxUnlock();
            g.say([
              { speaker: 'narrator', text: '牌匾中央缺了兩個印位：「三書六禮・下【？】親【？】」。' },
              { speaker: 'narrator', text: '你將【「聘」字木印】與【「迎」字木印】嵌入凹槽！' },
              { speaker: 'ching', mood: 'normal', text: '「成功了！聽到東面盡頭度門『咔嚓』一聲打開了！」' }
            ]);
          } else {
            g.say([
              { speaker: 'narrator', text: '木雕牌匾：「三書六禮・下【　】親【　】」。上面有兩個方形凹槽。' },
              {
                speaker: 'ching',
                mood: 'normal',
                text: `「睇嚟要搵齊【聘】同【迎】兩個木印先開到東面度門。」（目前進度：聘[${hasPin ? '✓' : ' '}] 迎[${hasYing ? '✓' : ' '}]）`
              }
            ]);
          }
        }
      },
      {
        id: 'bronze_mirror',
        x: 5,
        y: 5,
        onInteract: (g) => {
          g.flags.mirrorClue = true;
          g.say([
            { speaker: 'narrator', text: '一面佈滿銅綠的【八角照妖銅鏡】。當你湊近鏡面時，背後走廊的景物在鏡中竟然變了模樣——' },
            { speaker: 'narrator', text: '鏡中浮現出一行反寫的血字：「新娘泣血，『聘』印藏於《哭嫁》之背。」' },
            { speaker: 'ching', mood: 'scared', text: '「嚇死我……不過多謝塊鏡提示，去《哭嫁》幅畫後面睇下先！」' }
          ]);
        }
      },
      {
        id: 'east_chest_ying',
        x: 19,
        y: 3,
        onInteract: (g) => {
          if (!g.flags.gotYingSeal) {
            g.flags.gotYingSeal = true;
            g.addItem('seal_ying');
            g.say([
              { speaker: 'narrator', text: '打開東廳的雕花小木盒，裡面躺著一枚刻有紅字的印章。' },
              { speaker: 'narrator', text: '（獲得了【「迎」字木印】！小心避開旁邊巡邏的紙紮公仔！）' }
            ]);
          } else {
            g.say([{ speaker: 'narrator', text: '木盒已經空了，只剩幾片散落的紅紙碎。' }]);
          }
        }
      },
      {
        id: 'creepy_doll_statue',
        x: 16,
        y: 12,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '一尊與真人等高的紙紮童男，臉頰塗著兩團極紅的胭脂。' },
            { speaker: 'ghost', text: '「姐姐……你個頭花好靚呀……借俾我戴下好唔好？」' }
          ]);
        }
      },
      {
        id: 'corridor_east_door',
        x: 23,
        y: 7,
        onInteract: (g) => {
          if (!g.flags.corridorUnlocked) {
            g.sound.sfxLocked();
            g.say([{ speaker: 'narrator', text: '厚重的酸枝木門鎖死了。門鎖旁刻著「禮成方啟」四字，看來要先補全走廊北面的「三書六禮」牌匾。' }]);
          } else {
            g.warp('workshop', 2, 7, 'right');
          }
        }
      }
    ]
  },

  workshop: {
    id: 'workshop',
    name: '陰間迴廊・紙紮工坊與喜堂',
    bgm: 'cursed',
    isCursed: true,
    grid: parseMap([
      '%%%%%%%%%%%%D%%%%%%%%%%%',
      '%,,,,,,,,,K,,,,A,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,L,,,,L,,,,,,L,,,C,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,,,,,,P,,,,,,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      'O,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,,,,,%%%%%%,,,,,,,,,,%',
      '%,,,,,,,,,,%,,,,,,,,,,,%',
      '%,,,,,,,,,,%,,,,,,,,,,,%',
      '%,,L,,,,,,E%,,,,,,,G,,,%',
      '%,,W,,,,,,,%,,,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%%%%%%%%%%%%%%%%%%%%%%%%'
    ]),
    solidTiles: [0, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    npcs: [
      {
        id: 'ming_npc',
        sprite: 'ming',
        x: 5,
        y: 12,
        dir: 'right',
        condition: (f) => !f.mingJoined
      }
    ],
    enemies: [
      {
        id: 'bride_chaser',
        sprite: 'enemy_bride',
        x: 8,
        y: 6,
        speed: 2.25,
        mode: 'chase',
        condition: (f) => f.workshopChase && !f.workshopCleared
      }
    ],
    objects: [
      {
        id: 'workshop_back_door',
        x: 0,
        y: 7,
        onInteract: (g) => {
          g.say([{ speaker: 'narrator', text: '身後的紅廊不知何時已被塌下的紙山堵住，只能繼續向前找出路。' }]);
        }
      },
      {
        id: 'workshop_water',
        x: 3,
        y: 12,
        onInteract: (g) => g.useHealingBasin('workshop_water')
      },
      {
        id: 'lighter_table',
        x: 10,
        y: 11,
        onInteract: (g) => {
          if (!g.flags.foundLighter) {
            g.flags.foundLighter = true;
            g.addItem('lighter');
            g.say([
              { speaker: 'narrator', text: '滿佈木屑與紙竹的工作台上，跌著一隻刻有「平安」二字的【黃銅打火機】。' },
              { speaker: 'ching', mood: 'normal', text: '「呢個應該係邊個跌落嘅私人物品？拎去問下角落頭位先生先。」' }
            ]);
          } else {
            g.say([{ speaker: 'narrator', text: '工作台上堆滿了紮作龍鳳轎用的竹篾與漿糊。' }]);
          }
        }
      },
      {
        id: 'talk_ming',
        x: 5,
        y: 12,
        condition: (f) => !f.mingJoined,
        onInteract: (g) => {
          if (!g.flags.foundLighter) {
            g.say([
              { speaker: 'ming', mood: 'normal', text: '「咳咳……咦，你都係俾困喺美術館入面？我叫周明，係負責修復舊文物的。」' },
              { speaker: 'ching', mood: 'normal', text: '「先生，你無事呀嘛？我叫阿澄。」' },
              { speaker: 'ming', mood: 'normal', text: '「腳腕頭先扭親少少……仲唔見咗隻好重要嘅黃銅打火機，應該跌喺右邊張工作台（x:10, y:11）附近。可以幫我睇睇嗎？」' }
            ]);
          } else {
            g.flags.mingJoined = true;
            g.removeItem('lighter');
            g.addItem('almanac_page');
            g.joinParty('ming');
            g.sound.sfxHeal();
            g.say([
              { speaker: 'ching', mood: 'normal', text: '「周先生，呢隻係咪你嘅打火機？」' },
              { speaker: 'ming', mood: 'normal', text: '「太好了，真係唔該晒你！有火起碼安心啲。」' },
              { speaker: 'ming', mood: 'normal', text: '「既然大家都搵緊出路，不如一齊行。我仲有張《通勝》殘頁，上面寫住點解開前面個老爺鐘機關。」' },
              { speaker: 'narrator', text: '【周明】加入了隊伍！並交給你【通勝殘頁】。（可在物品欄查看時間線索）' }
            ]);
          }
        }
      },
      {
        id: 'grandfather_clock',
        x: 10,
        y: 1,
        onInteract: (g) => {
          if (g.flags.clockSolved) {
            g.say([{ speaker: 'narrator', text: '老爺鐘的時針與分針正死死停在「子時正 (23:00)」，鐘擺不再晃動。' }]);
            return;
          }
          g.openClockPuzzle((hour) => {
            if (hour === '23') {
              g.flags.clockSolved = true;
              g.addItem('dragon_candles');
              g.sound.sfxUnlock();
              g.say([
                { speaker: 'narrator', text: '「咚——咚——」老爺鐘響起兩聲低沉的報時，底下的暗格彈了出來！' },
                { speaker: 'narrator', text: '（獲得了【龍鳳紅燭】！）' },
                { speaker: 'ming', mood: 'normal', text: '「果然係子時！快啲拎對龍鳳燭去右邊個喜堂神檯點著佢。」' }
              ]);
            } else {
              g.sound.sfxLocked();
              g.say([{ speaker: 'narrator', text: '撥動時針後沒有任何反應……看來不是這個時辰。（請按 X 查看【通勝殘頁】提示）' }]);
            }
          });
        }
      },
      {
        id: 'ancestral_altar',
        x: 15,
        y: 1,
        onInteract: (g) => {
          if (g.flags.altarLit) {
            g.say([{ speaker: 'narrator', text: '喜堂神檯上的龍鳳紅燭正詭異地燃燒著青紅色的火苗。' }]);
            return;
          }
          if (!g.flags.mingJoined) {
            g.say([{ speaker: 'narrator', text: '神檯上空蕩蕩的，就算有蠟燭也需要打火機與同伴協助才能點燃。先去左下角看看那位先生吧。' }]);
            return;
          }
          if (!g.hasItem('dragon_candles')) {
            g.say([{ speaker: 'ming', mood: 'normal', text: '「呢度應該要放一對【龍鳳紅燭】上去點著佢。睇下左邊個老爺鐘有無暗格？」' }]);
            return;
          }
          g.flags.altarLit = true;
          g.removeItem('dragon_candles');
          g.sound.sfxLighter();
          g.say([
            { speaker: 'ming', mood: 'normal', text: '「我用打火機幫你點著對龍鳳燭——」' },
            { speaker: 'narrator', text: '燭火燃起的一瞬間，右邊的紅漆嫁妝箱（x:19, y:3）「咔」一聲自動開鎖了！' },
            { speaker: 'narrator', text: '但同時……牆上那幅《紅衣新娘》畫像好像傳來了指甲抓撓畫布的聲音。' }
          ]);
        }
      },
      {
        id: 'bridal_chest_workshop',
        x: 19,
        y: 3,
        onInteract: (g) => {
          if (!g.flags.altarLit) {
            g.sound.sfxLocked();
            g.say([{ speaker: 'narrator', text: '紅漆嫁妝箱被陰火封住了。旁邊神檯上還缺了一對點燃的龍鳳紅燭。' }]);
          } else if (!g.flags.gotThread) {
            g.flags.gotThread = true;
            g.flags.workshopChase = true;
            g.updateGridTile('workshop', 12, 0, 7);
            g.addItem('crimson_thread');
            g.sound.sfxScare();
            g.triggerFlash('#b81d2a');
            g.playBGM('chase');
            g.say([
              { speaker: 'narrator', text: '你從箱中取出【陰婚紅線】！' },
              { speaker: 'ghost', text: '「邊個准你偷走我條紅線——！！還返俾我！！」' },
              { speaker: 'ming', mood: 'normal', text: '「唔好望後面！畫入面個紅衣新娘衝咗出嚟！快啲向正北面扇門跑！！」' }
            ]);
          } else {
            g.say([{ speaker: 'narrator', text: '嫁妝箱已經空了，快逃！' }]);
          }
        }
      },
      {
        id: 'portrait_warning',
        x: 8,
        y: 5,
        onInteract: (g) => {
          g.say([{ speaker: 'narrator', text: '畫中一名蓋著紅頭紗的新娘正盯著你的方向，畫布下方不斷滴下粘稠的朱砂。' }]);
        }
      },
      {
        id: 'paper_servant',
        x: 19,
        y: 11,
        onInteract: (g) => {
          g.say([{ speaker: 'narrator', text: '一個拿著紙掃把的紙紮女僕，嘴角畫著僵硬的微笑。' }]);
        }
      },
      {
        id: 'workshop_north_exit',
        x: 12,
        y: 0,
        onInteract: (g) => {
          if (!g.flags.workshopChase) {
            g.sound.sfxLocked();
            g.say([{ speaker: 'narrator', text: '這道鐵門被無形的紅絲死死纏住。也許需要先打開右上角的紅漆嫁妝箱拿到【陰婚紅線】？' }]);
          } else {
            g.flags.workshopCleared = true;
            g.flags.workshopChase = false;
            g.sound.sfxUnlock();
            g.say([
              { speaker: 'ming', mood: 'normal', text: '「入去！快啲頂住度門！」' },
              { speaker: 'narrator', text: '你們用力撞開鐵門，隨手搬來長凳卡死門把，將紅衣畫靈的尖嘯隔絕在門外。' }
            ], () => g.warp('bridal_chamber', 12, 13, 'up'));
          }
        }
      }
    ]
  },

  bridal_chamber: {
    id: 'bridal_chamber',
    name: '舊唐樓・大紅花轎房與喜宴廳',
    bgm: 'cursed',
    isCursed: true,
    grid: parseMap([
      '%%%%%%%%%%%%%%%%%%%%%%%%',
      '%,,E,,,C,,,,,,%,,,,,,,M%',
      '%,,,,,,,,,,,,,%,,,,,,,,%',
      '%,,,,,,L,,,,,,%,,,,,,,,%',
      '%,,,,,,,,,,,,%,,,,L,,,,%',
      '%,,%%%%%,,,,,,G,,,,G,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,,,,,,,,,S,,,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,T,,,,%',
      '%,,L,,,,,,,,,,,,,,T,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,W,,,,,,,,,,,,,,G,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%,,,,,,,,,,,,,,,,,,,,,,%',
      '%%%%%%%%%%%%O%%%%%%%%%%%'
    ]),
    solidTiles: [0, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    npcs: [
      {
        id: 'yuet_npc',
        sprite: 'yuet',
        x: 17,
        y: 8,
        dir: 'left',
        condition: (f) => !f.yuetJoined && !f.yuetExposed
      }
    ],
    objects: [
      {
        id: 'chamber_south_door',
        x: 12,
        y: 14,
        onInteract: (g) => {
          g.say([{ speaker: 'narrator', text: '門後依然傳來微弱的抓門聲，絕對不能回頭。' }]);
        }
      },
      {
        id: 'chamber_water',
        x: 3,
        y: 11,
        onInteract: (g) => g.useHealingBasin('chamber_water')
      },
      {
        id: 'chamber_sedan',
        x: 11,
        y: 7,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '一頂比展廳裡更巨大華麗的【大紅花轎】停在唐樓大廳中央，轎門上掛著「陳府迎親」的木牌。' },
            { speaker: 'ming', mood: 'normal', text: '「呢間屋嘅裝修完全係五、六十年代舊唐樓格局，真係好古怪。」' }
          ]);
        }
      },
      {
        id: 'yuet_talk',
        x: 17,
        y: 8,
        condition: (f) => !f.yuetJoined && !f.yuetExposed,
        onInteract: (g) => {
          g.flags.yuetJoined = true;
          g.joinParty('yuet');
          g.say([
            { speaker: 'yuet', mood: 'normal', text: '「呀！終於有人入嚟喇！我叫阿悅，我一個人好驚呀……」' },
            { speaker: 'ching', mood: 'normal', text: '「你著住套裙褂……你都係入嚟睇展覽嘅？」' },
            { speaker: 'yuet', mood: 'normal', text: '「係呀，我好鍾意舊時嘅嫁衣，點知行行下就嚟咗呢度。可以帶埋我一齊走嗎？我對呢間唐樓好熟㗎！」' },
            { speaker: 'ming', mood: 'normal', text: '「（低聲）……佢講對呢度好熟，但對鞋居然一粒塵都無……算啦，先唔好丟低佢一個女仔。」' },
            { speaker: 'narrator', text: '【阿悅】加入了隊伍。去西北面的房間同東北面的大穿衣鏡搵下線索吧！' }
          ]);
        }
      },
      {
        id: 'tonglau_diary',
        x: 3,
        y: 1,
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '梳妝台上放著一本燒焦一半的日記與牆上撕頁日曆。' },
            { speaker: 'narrator', text: '日曆停在：【農曆七月十四】。\n日記寫著：「一九六七年七月十四，鬼節之夜，大火封門，妹妹未過門便已香消玉殞……密碼鎖定於鬼節之期（四位數字 MMDD）。」' },
            { speaker: 'ming', mood: 'normal', text: '「農曆七月十四……換成四位數字即係『0714』？試下開隔離個樟木箱！」' }
          ]);
        }
      },
      {
        id: 'locked_dowry_chest',
        x: 7,
        y: 1,
        onInteract: (g) => {
          if (g.flags.chestUnlocked) {
            g.say([{ speaker: 'narrator', text: '樟木箱已經打開了。' }]);
            return;
          }
          g.openKeypadPuzzle('0714', '樟木嫁妝箱密碼鎖（四位數 MMDD）', () => {
            g.flags.chestUnlocked = true;
            g.addItem('shears');
            g.addItem('newspaper');
            g.sound.sfxUnlock();
            g.say([
              { speaker: 'narrator', text: '「喀嚓！」銅鎖彈開了！裡面有一把冰冷鋒利的【裁剪利剪】，還有一張發黃的【1967年舊剪報】。' },
              { speaker: 'ming', mood: 'normal', text: '「等陣……呢份剪報寫住『1967年西營盤大火，陳家待嫁千金失蹤，現場僅餘半幅婚畫』……」' },
              { speaker: 'yuet', mood: 'normal', text: '「咦？邊個仲睇呢啲舊報紙呀？不如我哋去東北面塊大鏡度睇下有無暗門呀？」' }
            ]);
          });
        }
      },
      {
        id: 'banquet_guests',
        x: [14, 19, 18],
        y: [5, 5, 11],
        onInteract: (g) => {
          g.say([
            { speaker: 'narrator', text: '幾個紙紮賓客圍在喜宴桌旁，面前擺滿了用白紙摺成的燒肉與壽桃。' },
            { speaker: 'ching', mood: 'scared', text: '「總覺得頭先經過嗰陣，佢哋望住嘅方向唔係呢邊……」' }
          ]);
        }
      },
      {
        id: 'full_mirror_reveal',
        x: 22,
        y: 1,
        onInteract: (g) => {
          if (!g.flags.yuetJoined) {
            g.say([{ speaker: 'narrator', text: '一面高大的酸枝木框穿衣鏡。鏡面有點起霧，先去喜宴桌那邊看看那位女孩吧。' }]);
            return;
          }
          if (!g.flags.chestUnlocked) {
            g.say([
              { speaker: 'narrator', text: '鏡子裡映出你們三人的背影……等等，剛剛一瞬間，你好像看到鏡中只有兩個人影？' },
              { speaker: 'ming', mood: 'normal', text: '「（皺眉）阿澄，總覺得有啲唔對路，我哋先去西北面間房搵齊線索同工具再睇下。」' }
            ]);
            return;
          }
          // THE TWIST!
          g.flags.yuetExposed = true;
          g.removePartyMember('yuet');
          g.sound.sfxScare();
          g.triggerFlash('#b81d2a');
          g.say([
            { speaker: 'ming', mood: 'normal', text: '「等陣……阿澄！！你睇塊穿衣鏡入面！！」' },
            { speaker: 'narrator', text: '大穿衣鏡裡清清楚楚映出你與周明的身影——但站在你們身旁的「阿悅」，在鏡中卻是一尊沒有瞳孔、渾身糊滿白紙與紅花布的【紙紮新娘】！！' },
            { speaker: 'ching', mood: 'scared', text: '「阿……阿悅？！你到底係……」' },
            { speaker: 'yuet', mood: 'creepy', text: '「呵呵……被發現咗添。明明只差一步咋嘛……」' },
            { speaker: 'yuet', mood: 'creepy', text: '「我係1967年被困喺畫入面嘅新娘。啲大人話搵唔到新郎唔緊要，只要有個活生生嘅女仔肯代我坐上花轎，我就可以『過門』解脫喇！」' },
            { speaker: 'yuet', mood: 'creepy', text: '「阿澄，佢只係個外人。接過我呢封雙喜金紅包，留低陪我做好姊妹，好唔好？」',
              choices: [
                {
                  label: '「我唔會同你留喺度！」（拒絕並護住紅絨花）',
                  action: () => {
                    g.sound.sfxScare();
                    g.triggerFlash('#b81d2a');
                    g.removePartyMember('ming');
                    g.flags.mingPinned = true;
                    g.say([
                      { speaker: 'yuet', mood: 'creepy', text: '「唔識好歹！咁我就先綁住呢個多事嘅男人，睇你仲點走！！」' },
                      { speaker: 'ming', mood: 'normal', text: '「阿澄小心——！！（紅絲瞬間纏住周明，將佢拖入鏡後嘅裂縫）」' },
                      { speaker: 'narrator', text: '鏡面碎裂成無數紅光，將你與周明一起吞進最後的祭壇深處！' }
                    ], () => g.warp('altar_finale', 9, 13, 'up'));
                  }
                },
                {
                  label: '「好……唔想再咁孤單喇……」 （接過雙喜金紅包）',
                  action: () => g.triggerEnding('ending_c')
                }
              ]
            }
          ]);
        }
      }
    ]
  },

  altar_finale: {
    id: 'altar_finale',
    name: '冥婚祭壇與歸途（終章）',
    bgm: 'chase',
    isCursed: true,
    grid: parseMap([
      '%%%%%%%%%%%%%%%%%%%%',
      '%,,,,,,,,PP,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,Y,,,,rr,,,,Y,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,L,,,rr,,,L,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%,,W,,,,,rr,,,,,,,,%',
      '%,,,,,,,,rr,,,,,,,,%',
      '%%%%%%%%%XX%%%%%%%%%'
    ]),
    solidTiles: [0, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    npcs: [
      {
        id: 'ming_pinned_npc',
        sprite: 'ming',
        x: 4,
        y: 6,
        dir: 'down',
        condition: (f) => f.mingPinned && !f.mingSaved
      }
    ],
    enemies: [
      {
        id: 'yuet_boss',
        sprite: 'enemy_yuet',
        x: 10,
        y: 5,
        homeX: 10,
        homeY: 5,
        mode: 'patrol',
        range: 5.5,
        speed: 2.05
      }
    ],
    objects: [
      {
        id: 'altar_water',
        x: 3,
        y: 12,
        onInteract: (g) => g.useHealingBasin('altar_water')
      },
      {
        id: 'save_ming_spot',
        x: 4,
        y: 6,
        condition: (f) => f.mingPinned && !f.mingSaved,
        onInteract: (g) => {
          g.flags.mingSaved = true;
          g.flags.mingPinned = false;
          g.joinParty('ming');
          g.addItem('lighter');
          g.sound.sfxHeal();
          g.say([
            { speaker: 'narrator', text: '你揮動【裁剪利剪】，一刀剪斷死死纏住周明的陰婚紅線！' },
            { speaker: 'ming', mood: 'normal', text: '「呼……多謝你無拋低我！我隻打火機仲喺度——」' },
            { speaker: 'ming', mood: 'normal', text: '「左右兩邊有兩個發光嘅【同心紅結】柱，用你把剪刀剪斷佢哋，再去最頂燒咗幅《冥嫁圖》！」' }
          ]);
        }
      },
      {
        id: 'knot_left',
        x: 4,
        y: 3,
        onInteract: (g) => {
          if (g.flags.knotLeft) {
            g.say([{ speaker: 'narrator', text: '左側的同心紅結已經被剪斷了。' }]);
            return;
          }
          g.flags.knotLeft = true;
          g.updateGridTile('altar_finale', 4, 3, 2);
          g.sound.sfxUnlock();
          g.triggerFlash('#ffd166');
          g.say([{ speaker: 'narrator', text: '「喀嚓！」你一剪刀剪斷了左側的【同心紅結】，整座祭壇劇烈搖晃起來！' }]);
        }
      },
      {
        id: 'knot_right',
        x: 15,
        y: 3,
        onInteract: (g) => {
          if (g.flags.knotRight) {
            g.say([{ speaker: 'narrator', text: '右側的同心紅結已經被剪斷了。' }]);
            return;
          }
          g.flags.knotRight = true;
          g.updateGridTile('altar_finale', 15, 3, 2);
          g.sound.sfxUnlock();
          g.triggerFlash('#ffd166');
          g.say([{ speaker: 'narrator', text: '「喀嚓！」右側的【同心紅結】應聲斷裂，畫中傳來阿悅痛苦的尖嘯！' }]);
        }
      },
      {
        id: 'true_painting_finale',
        x: [9, 10],
        y: 1,
        onInteract: (g) => {
          if (!g.flags.knotLeft || !g.flags.knotRight) {
            g.say([
              { speaker: 'narrator', text: '《百年好合・冥嫁圖》正被左右兩根柱子上的【同心紅結】保護著！必須先用利剪剪斷左右兩個紅結。' }
            ]);
            return;
          }
          if (g.flags.mingSaved) {
            g.sound.sfxLighter();
            g.triggerFlash('#ff9f1c');
            g.say([
              { speaker: 'ming', mood: 'normal', text: '「阿澄，準備好未？一齊燒咗佢！！」' },
              { speaker: 'yuet', mood: 'creepy', text: '「唔好……唔好燒咗我……我等咗五十九年……」' },
              { speaker: 'narrator', text: '黃銅打火機的火焰舔上畫布，烈火瞬間化作漫天金黃色的紙灰……' }
            ], () => g.triggerEnding('ending_a'));
          } else {
            g.sound.sfxLighter();
            g.triggerFlash('#ff9f1c');
            g.say([
              { speaker: 'narrator', text: '你抓起地上一盞倒下的長明燈，狠狠擲向失去保護的《冥嫁圖》！' },
              { speaker: 'yuet', mood: 'creepy', text: '「呀啊啊——！！你……你竟然連你同伴都唔顧……」' },
              { speaker: 'narrator', text: '火舌迅速吞沒整個祭壇，你在濃煙中獨自朝著刺眼的白光狂奔——' }
            ], () => g.triggerEnding('ending_b'));
          }
        }
      },
      {
        id: 'sealed_finale_back',
        x: [9, 10],
        y: 14,
        onInteract: (g) => {
          g.say([{ speaker: 'narrator', text: '歸途的出口被厚厚的紅紙封住，只有燒毀祭壇最北面的《冥嫁圖》才能破除冥婚契約！' }]);
        }
      }
    ]
  }
};
