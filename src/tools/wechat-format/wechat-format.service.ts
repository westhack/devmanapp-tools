import { marked } from 'marked';

export const defaultTheme = {
  BASE: {
    'text-align': 'left',
    'color': '#3f3f3f',
    'line-height': '1.5',
  },
  BASE_BLOCK: {
    margin: '20px 10px',
  },
  block: {
    h2: {
      'font-size': '140%',
      'text-align': 'center',
      'font-weight': 'normal',
      'margin': '80px 10px 40px 10px',
    },
    h3: {
      'font-weight': 'bold',
      'font-size': '120%',
      'margin': '40px 10px 20px 10px',
    },
    p: {
      'margin': '10px 10px',
      'line-height': '1.6',
    },
    blockquote: {
      'color': 'rgb(91, 91, 91)',
      'padding': '1px 0 1px 10px',
      'background': 'rgba(158, 158, 158, 0.1)',
      'border-left': '3px solid rgb(158,158,158)',
    },
    code: {
      'font-size': '80%',
      'overflow': 'auto',
      'color': '#333',
      'background': 'rgb(247, 247, 247)',
      'border-radius': '2px',
      'padding': '10px',
      'line-height': '1.3',
      'border': '1px solid rgb(236,236,236)',
      'margin': '20px 0',
    },
    image: {
      'border-radius': '4px',
      'display': 'block',
      'margin': '20px auto',
      'width': '100%',
    },
    image_org: {
      'border-radius': '4px',
      'display': 'block',
    },
    ol: {
      'margin-left': '0',
      'padding-left': '20px',
    },
    ul: {
      'margin-left': '0',
      'padding-left': '20px',
      'list-style': 'circle',
    },
    footnotes: {
      'margin': '10px 10px',
      'font-size': '14px',
    },
  },
  inline: {
    listitem: {
      'text-indent': '-20px',
      'display': 'block',
      'margin': '10px 10px',
    },
    codespan: {
      'font-size': '90%',
      'color': '#ff3502',
      'background': '#f8f5ec',
      'padding': '3px 5px',
      'border-radius': '2px',
    },
    link: {
      color: '#ff3502',
    },
    strong: {
      color: '#ff3502',
    },
    table: {
      'border-collapse': 'collapse',
      'margin': '20px 0',
    },
    thead: {
      background: 'rgba(0,0,0,0.05)',
    },
    td: {
      'font-size': '80%',
      'border': '1px solid #dfdfdf',
      'padding': '4px 8px',
    },
    footnote: {
      'font-size': '12px',
    },
  },
};

export const lupengTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#2f2f2f',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#1a1a1a',
      'border-bottom': '2px solid #1a1a1a',
      'padding-bottom': '5px',
    },
    h3: {
      ...defaultTheme.block.h3,
      color: '#1a1a1a',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#576b95',
    },
    strong: {
      color: '#1a1a1a',
    },
  },
};

// 1. 赤时主题（极简中国红）- 适合干货、社科、富有力量感的文章
export const crimsonTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#333333',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#bd3124', // 经典中国红
      'border-bottom': '2px solid #bd3124',
      'padding-bottom': '6px',
      'font-weight': 'bold',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#bd3124',
      'border-left': '4px solid #bd3124',
      'padding-left': '8px',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#555555',
      'background': '#fdf6f5', // 淡淡的红底色
      'border-left': '3px solid #bd3124',
    }
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#bd3124',
    },
    strong: {
      color: '#bd3124',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#bd3124',
      'background': '#fdf6f5',
    }
  },
};

// 2. 松石绿主题（清新文艺）- 适合科技、生活、知识轻享类文章
export const turquoiseTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#3f4e4f', // 深石墨绿文本，比纯黑更柔和
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#2c7a7b', // 优雅的松石绿
      'background': 'rgba(44, 122, 123, 0.05)',
      'padding': '8px 12px',
      'border-radius': '4px',
      'font-weight': 'bold',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#2c7a7b',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#4a5568',
      'background': '#f0f7f7',
      'border-left': '3px solid #2c7a7b',
    }
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#2c7a7b',
    },
    strong: {
      'color': '#2c7a7b',
      'font-weight': 'bold',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#2c7a7b',
      'background': '#f0f7f7',
    }
  },
};

// 3. 暗夜极客（Cyberpunk/Geek）- 适合技术、极客、前沿科技类文章
export const geekTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#222222',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#0f766e', // 深青色
      'text-align': 'left',
      'font-weight': 'bold',
      'border-left': '5px solid #0f766e',
      'padding-left': '10px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#2563eb', // 科技蓝
      'text-align': 'left',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#4b5563',
      'background': '#f3f4f6',
      'border-left': '3px solid #9ca3af',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#2563eb',
    },
    strong: {
      color: '#0f766e',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#db2777', // 亮眼的极客粉
      'background': '#fdf2f8',
    },
  },
};

// 4. 暖阳莫兰迪（温柔文艺）- 适合情感、生活、读书笔记、女性向排版
export const morandiTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#5c534e', // 莫兰迪棕灰，非常柔和
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#8c7a6b', // 烟熏木棕
      'text-align': 'center',
      'border-bottom': '1px dashed #d6ccc2',
      'padding-bottom': '8px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#a38f85',
      'text-align': 'left',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#7e766f',
      'background': '#f5ebe0', // 温暖的奶茶底色
      'border-left': '3px solid #d5bdaf',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#a38f85',
    },
    strong: {
      color: '#8c7a6b',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#8c7a6b',
      'background': '#f5ebe0',
    },
  },
};

// 5. 金沙墨（传统商务）- 适合财经、商业评论、高端访谈、严肃文学
export const luxuryTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#2b2b2b',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#b89753', // 奢华哑光金
      'text-align': 'left',
      'font-weight': 'bold',
      'background': 'linear-gradient(to right, #b89753 0%, #b89753 4px, rgba(184,151,83,0.05) 4px, rgba(184,151,83,0.05) 100%)',
      'padding': '6px 12px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#b89753',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#595959',
      'background': '#faf7f2', // 宣纸微黄底色
      'border-left': '3px solid #b89753',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#b89753',
    },
    strong: {
      'color': '#111111',
      'border-bottom': '1px solid #b89753', // 强化重要字句的视觉
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#b89753',
      'background': '#faf7f2',
    },
  },
};

// 6. 静夜蓝（深邃理性）- 适合产品思考、深度评论、互联网/AI 类文章
export const midnightTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#2d3748',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#1e3a8a', // 深邃蓝
      'text-align': 'left',
      'font-weight': 'bold',
      'border-bottom': '2px solid #1e3a8a',
      'padding-bottom': '6px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#3b5bdb',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#475569',
      'background': '#eef2ff',
      'border-left': '3px solid #3b5bdb',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#3b5bdb',
    },
    strong: {
      color: '#1e3a8a',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#1e3a8a',
      'background': '#eef2ff',
    },
  },
};

// 7. 森野绿（自然疗愈）- 适合健康、户外、亲子、慢生活类文章
export const forestTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#33403a',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#2f6b3d', // 森林绿
      'text-align': 'center',
      'font-weight': 'bold',
      'background': 'rgba(47, 107, 61, 0.06)',
      'padding': '8px 12px',
      'border-radius': '4px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#2f6b3d',
      'border-left': '4px solid #87a878',
      'padding-left': '8px',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#4d5e54',
      'background': '#f2f7ee',
      'border-left': '3px solid #87a878',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#2f6b3d',
    },
    strong: {
      color: '#2f6b3d',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#2f6b3d',
      'background': '#f2f7ee',
    },
  },
};

// 8. 樱粉物语（轻盈可爱）- 适合美妆、萌宠、Vlog、青春向内容
export const sakuraTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#4a3b3f',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#d6336c', // 樱花粉
      'text-align': 'center',
      'font-weight': 'bold',
      'border-bottom': '2px dotted #f3a8c5',
      'padding-bottom': '8px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#e8638a',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#7a5c63',
      'background': '#fff0f5',
      'border-left': '3px solid #f3a8c5',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#e8638a',
    },
    strong: {
      color: '#d6336c',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#d6336c',
      'background': '#fff0f5',
    },
  },
};

// 9. 落日橙（活力创意）- 适合营销、活动招募、创意分享类文章
export const sunsetTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#3a302a',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#d9480f', // 落日橙
      'text-align': 'left',
      'font-weight': 'bold',
      'border-left': '5px solid #f76707',
      'padding-left': '10px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#f76707',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#5c4a3f',
      'background': '#fff4e6',
      'border-left': '3px solid #f76707',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#d9480f',
    },
    strong: {
      color: '#d9480f',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#d9480f',
      'background': '#fff4e6',
    },
  },
};

// 10. 极简黑白（克制理性）- 适合纯文字、长文阅读、思辨类内容
export const monoTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#1a1a1a',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#000000',
      'text-align': 'left',
      'font-weight': 'bold',
      'border-bottom': '1px solid #000000',
      'padding-bottom': '6px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#000000',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#444444',
      'background': '#f5f5f5',
      'border-left': '3px solid #000000',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#000000',
      'text-decoration': 'underline',
    },
    strong: {
      color: '#000000',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#000000',
      'background': '#f0f0f0',
    },
  },
};

// 11. 紫罗兰（梦幻创作）- 适合艺术、影评、音乐、设计类内容
export const violetTheme = {
  ...defaultTheme,
  BASE: {
    ...defaultTheme.BASE,
    color: '#3b3142',
  },
  block: {
    ...defaultTheme.block,
    h2: {
      ...defaultTheme.block.h2,
      'color': '#6741d9', // 梦幻紫
      'text-align': 'center',
      'font-weight': 'bold',
      'background': 'rgba(103, 65, 217, 0.06)',
      'padding': '8px 12px',
      'border-radius': '4px',
      'margin': '40px 10px 20px 10px',
    },
    h3: {
      ...defaultTheme.block.h3,
      'color': '#7048e8',
    },
    blockquote: {
      ...defaultTheme.block.blockquote,
      'color': '#5b5267',
      'background': '#f3f0fc',
      'border-left': '3px solid #7048e8',
    },
  },
  inline: {
    ...defaultTheme.inline,
    link: {
      color: '#7048e8',
    },
    strong: {
      color: '#6741d9',
    },
    codespan: {
      ...defaultTheme.inline.codespan,
      'color': '#6741d9',
      'background': '#f3f0fc',
    },
  },
};

export const themes = [
  { label: 'Default', value: 'defaultTheme', theme: defaultTheme },
  { label: 'Lupeng', value: 'lupengTheme', theme: lupengTheme },
  { label: '赤时（极简红）', value: 'crimsonTheme', theme: crimsonTheme },
  { label: '松石绿（清新）', value: 'turquoiseTheme', theme: turquoiseTheme },
  { label: '暗夜极客', value: 'geekTheme', theme: geekTheme },
  { label: '暖阳莫兰迪', value: 'morandiTheme', theme: morandiTheme },
  { label: '金沙墨（商务）', value: 'luxuryTheme', theme: luxuryTheme },
  { label: '静夜蓝（理性）', value: 'midnightTheme', theme: midnightTheme },
  { label: '森野绿（自然）', value: 'forestTheme', theme: forestTheme },
  { label: '樱粉物语（可爱）', value: 'sakuraTheme', theme: sakuraTheme },
  { label: '落日橙（活力）', value: 'sunsetTheme', theme: sunsetTheme },
  { label: '极简黑白', value: 'monoTheme', theme: monoTheme },
  { label: '紫罗兰（创作）', value: 'violetTheme', theme: violetTheme },
];

// Furigana logic
function escapeForRegex(string: string) {
  return string.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
}

function emptyStringFilter(block: string) {
  return block !== '';
}

const kanjiRange = '\\u4e00-\\u9faf';
const kanjiBlockRegex = new RegExp(`[${kanjiRange}]+`, 'g');
const nonKanjiBlockRegex = new RegExp(`[^${kanjiRange}]+`, 'g');
const kanaWithAnnotations = '\\u3041-\\u3095\\u3099-\\u309c\\u3081-\\u30fa\\u30fc';
const furiganaSeperators = '.．。・';
const seperatorRegex = new RegExp(`[${furiganaSeperators}]`, 'g');
const innerRegexString = '(?:[^\\u0000-\\u007F]|\\w)+';

function addFurigana(text: string, options: any) {
  const replacementFallbackBrackets = options.furiganaFallbackBrackets || '【】';
  const replacementTemplate = `<ruby>$1<rp>${replacementFallbackBrackets[0]}</rp><rt style="line-height:1;font-size:10px;">$2</rt><rp>${replacementFallbackBrackets[1]}</rp></ruby>`;

  const formArray = (options.furiganaForms || '[]:^:()|[]::{}').split('|');
  const regexList = formArray.map((form: string) => {
    let furiganaComponents = form.split(':');
    if (furiganaComponents.length !== 3) {
      furiganaComponents = ['[]', '^', '()'];
    }
    const mainBrackets = furiganaComponents[0];
    const seperator = furiganaComponents[1];
    const furiganaBrackets = furiganaComponents[2];
    return new RegExp(
      `${escapeForRegex(mainBrackets[0])}(${innerRegexString})${escapeForRegex(mainBrackets[1])}${escapeForRegex(seperator)}${escapeForRegex(furiganaBrackets[0])}(${innerRegexString})${escapeForRegex(furiganaBrackets[1])}`,
      'g',
    );
  });

  regexList.forEach((regex: RegExp) => {
    text = text.replace(regex, (match, wordText, furiganaText, offset, mainText) => {
      if (!match.includes('\\') && mainText[offset - 1] !== '\\') {
        if ((!options.furiganaPatternMatching) || wordText.search(kanjiBlockRegex) === -1 || wordText[0].search(kanjiBlockRegex) === -1) {
          return replacementTemplate.replace('$1', wordText).replace('$2', furiganaText);
        }
        else {
          const originalFuriganaText = (` ${furiganaText}`).slice(1);
          const nonKanji = wordText.split(kanjiBlockRegex).filter(emptyStringFilter);
          const kanji = wordText.split(nonKanjiBlockRegex).filter(emptyStringFilter);
          let replacementText = '';
          let lastUsedKanjiIndex = 0;
          if (nonKanji.length === 0) {
            return replacementTemplate.replace('$1', wordText).replace('$2', furiganaText);
          }

          nonKanji.forEach((currentNonKanji: string, index: number) => {
            if (furiganaText === undefined) {
              if (index < kanji.length) {
                replacementText += kanji[index];
              }
              replacementText += currentNonKanji;
              return;
            }
            const splitFurigana = furiganaText.split(new RegExp(`${escapeForRegex(currentNonKanji)}(.*)`)).filter(emptyStringFilter);

            lastUsedKanjiIndex = index;
            replacementText += replacementTemplate.replace('$1', kanji[index]).replace('$2', splitFurigana[0]);
            replacementText += currentNonKanji;

            furiganaText = splitFurigana[1];
          });
          if (furiganaText !== undefined && lastUsedKanjiIndex + 1 < kanji.length) {
            replacementText += replacementTemplate.replace('$1', kanji[lastUsedKanjiIndex + 1]).replace('$2', furiganaText);
          }
          else if (furiganaText !== undefined) {
            return replacementTemplate.replace('$1', wordText).replace('$2', originalFuriganaText);
          }
          else if (lastUsedKanjiIndex + 1 < kanji.length) {
            replacementText += kanji[lastUsedKanjiIndex + 1];
          }
          return replacementText;
        }
      }
      else {
        return match;
      }
    });
  });

  if (!options.furiganaStrictMode) {
    const autoRegexList = (options.furiganaAutoBracketSets || '【】|{}').split('|').map((brackets: string) => {
      return new RegExp(
        `(^|[^${kanjiRange}]|)`
        + `([${kanjiRange}]+)`
        + `([${kanaWithAnnotations}]*)${
          escapeForRegex(brackets[0])
        }((?:[^${escapeForRegex(brackets)}\\u0000-\\u007F]|\\w|[${furiganaSeperators}])+)${
          escapeForRegex(brackets[1])}`,
        'g',
      );
    });

    autoRegexList.forEach((regex: RegExp) => {
      text = text.replace(regex, (match, preWordTerminator, wordKanji, wordKanaSuffix, furiganaText, offset, mainText) => {
        if (!match.includes('\\')) {
          if (options.furiganaPatternMatching) {
            let rubies = [];
            let furigana = furiganaText;
            const stem = (` ${wordKanaSuffix}`).slice(1);
            for (let i = furiganaText.length - 1; i >= 0; i--) {
              if (wordKanaSuffix.length === 0) {
                furigana = furiganaText.substring(0, i + 1);
                break;
              }
              if (furiganaText[i] !== wordKanaSuffix.slice(-1)) {
                furigana = furiganaText.substring(0, i + 1);
                break;
              }
              wordKanaSuffix = wordKanaSuffix.slice(0, -1);
            }

            if (furiganaSeperators.split('').reduce(
              (noSeperator, seperator) => {
                return noSeperator && (!furigana.includes(seperator));
              },
              true,
            )) {
              rubies = [replacementTemplate.replace('$1', wordKanji).replace('$2', furigana)];
            }
            else {
              const kanaParts = furigana.split(seperatorRegex);
              const kanji = wordKanji.split('');
              if (kanaParts.length === 0 || kanaParts.length > kanji.length) {
                rubies = [replacementTemplate.replace('$1', wordKanji).replace('$2', furigana)];
              }
              else {
                for (let i = 0; i < kanaParts.length - 1; i++) {
                  if (kanji.length === 0) {
                    break;
                  }
                  rubies.push(replacementTemplate.replace('$1', kanji.shift()).replace('$2', kanaParts[i]));
                }
                const lastKanaPart = kanaParts.pop();
                rubies.push(replacementTemplate.replace('$1', kanji.join('')).replace('$2', lastKanaPart));
              }
            }

            return preWordTerminator + rubies.join('') + stem;
          }
          else {
            return preWordTerminator + replacementTemplate.replace('$1', wordKanji).replace('$2', furiganaText) + wordKanaSuffix;
          }
        }
        else {
          return match;
        }
      });
    });
  }
  return text;
}

function handleEscapedSpecialBrackets(text: string) {
  return text.replace(/\\([【】])/g, '$1');
}

export class WxRenderer {
  private opts: any;
  private footnotes: any[] = [];
  private footnoteindex: number = 0;
  private styleMapping: any = null;
  private FONT_FAMILY_MONO = 'Operator Mono, Consolas, Monaco, Menlo, monospace';

  constructor(opts: any) {
    this.opts = opts;
  }

  private COPY(base: any, extend: any) {
    return { ...base, ...extend };
  }

  private buildTheme(themeTpl: any) {
    const mapping: any = {};
    const base = this.COPY(themeTpl.BASE, {
      'font-family': this.opts.fonts,
      'font-size': this.opts.size,
    });
    const base_block = this.COPY(base, {
      margin: '20px 10px',
    });
    for (const ele in themeTpl.inline) {
      if (Object.prototype.hasOwnProperty.call(themeTpl.inline, ele)) {
        const style = themeTpl.inline[ele];
        if (ele === 'codespan') {
          style['font-family'] = this.FONT_FAMILY_MONO;
        }
        mapping[ele] = this.COPY(base, style);
      }
    }
    for (const ele in themeTpl.block) {
      if (Object.prototype.hasOwnProperty.call(themeTpl.block, ele)) {
        const style = themeTpl.block[ele];
        if (ele === 'code') {
          style['font-family'] = this.FONT_FAMILY_MONO;
        }
        mapping[ele] = this.COPY(base_block, style);
      }
    }
    return mapping;
  }

  private S(tokenName: string) {
    const arr: string[] = [];
    const dict = this.styleMapping[tokenName];
    if (!dict) {
      return '';
    }
    for (const key in dict) {
      arr.push(`${key}:${dict[key]}`);
    }
    return `style="${arr.join(';')}"`;
  }

  private addFootnote(title: string, link: string) {
    this.footnoteindex += 1;
    this.footnotes.push([this.footnoteindex, title, link]);
    return this.footnoteindex;
  }

  public buildFootnotes() {
    const footnoteArray = this.footnotes.map((x) => {
      if (x[1] === x[2]) {
        return `<code style="font-size: 90%; opacity: 0.6;">[${x[0]}]</code>: <i>${x[1]}</i><br/>`;
      }
      return `<code style="font-size: 90%; opacity: 0.6;">[${x[0]}]</code> ${x[1]}: <i>${x[2]}</i><br/>`;
    });
    return `<h3 ${this.S('h3')}>References</h3><p ${this.S('footnotes')}>${footnoteArray.join('\n')}</p>`;
  }

  public setOptions(newOpts: any) {
    this.opts = this.COPY(this.opts, newOpts);
  }

  public hasFootnotes() {
    return this.footnotes.length !== 0;
  }

  public getRenderer() {
    this.footnotes = [];
    this.footnoteindex = 0;

    this.styleMapping = this.buildTheme(this.opts.theme);
    const renderer = new marked.Renderer();

    // Register Furigana
    renderer.text = (text: string) => {
      const options = {
        furigana: true,
        furiganaForms: '[]:^:()|[]::{}',
        furiganaFallbackBrackets: '【】',
        furiganaStrictMode: false,
        furiganaAutoBracketSets: '【】|{}',
        furiganaPatternMatching: true,
      };
      return handleEscapedSpecialBrackets(addFurigana(text, options));
    };

    renderer.heading = (text: string, level: number) => {
      if (level < 3) {
        return `<h2 ${this.S('h2')}>${text}</h2>`;
      }
      else {
        return `<h3 ${this.S('h3')}>${text}</h3>`;
      }
    };
    renderer.paragraph = (text: string) => {
      return `<p ${this.S('p')}>${text}</p>`;
    };
    renderer.blockquote = (text: string) => {
      return `<blockquote ${this.S('blockquote')}>${text}</blockquote>`;
    };
    renderer.code = (text: string, infostring: string | undefined) => {
      text = text.replace(/</g, '&lt;');
      text = text.replace(/>/g, '&gt;');

      const lines = text.split('\n');
      const codeLines: string[] = [];
      const numbers: string[] = [];
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        codeLines.push(`<code><span class="code-snippet_outer">${line || '<br>'}</span></code>`);
        numbers.push('<li></li>');
      }
      const lang = infostring || '';
      return '<section class="code-snippet__fix code-snippet__js">'
        + `<ul class="code-snippet__line-index code-snippet__js">${numbers.join('')}</ul>`
        + `<pre class="code-snippet__js" data-lang="${lang}">${
          codeLines.join('')
        }</pre></section>`;
    };
    renderer.codespan = (text: string) => {
      return `<code ${this.S('codespan')}>${text}</code>`;
    };
    renderer.listitem = (text: string) => {
      return `<span ${this.S('listitem')}><span style="margin-right: 10px;"><%s/></span>${text}</span>`;
    };
    renderer.list = (text: string, ordered: boolean) => {
      const segments = text.split('<%s/>');
      if (!ordered) {
        text = segments.join('•');
        return `<p ${this.S('ul')}>${text}</p>`;
      }
      text = segments[0];
      for (let i = 1; i < segments.length; i++) {
        text = `${text + i}.${segments[i]}`;
      }
      return `<p ${this.S('ol')}>${text}</p>`;
    };
    renderer.image = (href: string, title: string, text: string) => {
      return `<img ${this.S(this.opts.stretchImage !== false ? 'image' : 'image_org')} src="${href}" title="${title}" alt="${text}"/>`;
    };
    renderer.link = (href: string, title: string, text: string) => {
      if (href.indexOf('https://mp.weixin.qq.com') === 0) {
        return `<a href="${href}" title="${title || text}" ${this.S('wx_link')}>${text}</a>`;
      }
      else if (href === text) {
        return text;
      }
      else {
        if (this.opts.useReferences !== false) {
          const ref = this.addFootnote(title || text, href);
          return `<span ${this.S('link')}>${text}<sup>[${ref}]</sup></span>`;
        }
        else {
          return `<a href="${href}" title="${title || text}" ${this.S('link')}>${text}</a>`;
        }
      }
    };
    renderer.strong = (text: string) => {
      return `<strong ${this.S('strong')}>${text}</strong>`;
    };
    renderer.em = (text: string) => {
      return `<strong ${this.S('strong')}>${text}</strong>`;
    };
    renderer.table = (header: string, body: string) => {
      return `<table ${this.S('table')}><thead ${this.S('thead')}>${header}</thead><tbody>${body}</tbody></table>`;
    };
    renderer.tablecell = (text: string) => {
      return `<td ${this.S('td')}>${text}</td>`;
    };
    renderer.hr = () => {
      return '<hr style="border-style: solid;border-width: 1px 0 0;border-color: rgba(0,0,0,0.1);-webkit-transform-origin: 0 0;-webkit-transform: scale(1, 0.5);transform-origin: 0 0;transform: scale(1, 0.5);">';
    };
    return renderer;
  }
}