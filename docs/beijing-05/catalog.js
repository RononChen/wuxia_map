'use strict';
const album = [
  {
    "id": "11",
    "name": "府邸巷字画店",
    "theme": "四层退台",
    "group": "商铺",
    "focus": "楼身如何逐层收窄？从左侧露台向上看，再对比夜灯下的画轴。",
    "review": "Flow 的露台留白更大，二层和顶层的宽度差更明显。ImageGen 把立轴垂在廊前，画店更易辨认，挑檐和灯光也更抢眼。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 露台与挑廊",
        2.11111,
        286.3158,
        -76.3158,
        -124.4444,
        "old"
      ],
      [
        "ImageGen · 露台与挑廊",
        2.11111,
        286.3158,
        -56.8421,
        -118.8889,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "11-new.jpg",
        "stamp": "Google Flow",
        "size": [
          2720,
          1530
        ]
      },
      "new": {
        "file": "11-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          1672,
          941
        ]
      }
    }
  },
  {
    "id": "02",
    "name": "锦衣卫衙门",
    "theme": "纵深四院",
    "group": "官署",
    "focus": "从下往上数影壁、钟碑、正堂和后院，看四段空间能否连读。",
    "review": "Flow 把正堂前的空场留得更宽。ImageGen 的石刻、铜钟和后院格窗更醒目。新图门匾从右往左读，与这次约定的左起字序相反。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 钟碑与院门",
        1.84722,
        128.5714,
        -15.7895,
        -180.5556,
        "old"
      ],
      [
        "ImageGen · 钟碑与院门",
        1.84375,
        130.0847,
        -14.8305,
        -191.4062,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "02-new.jpg",
        "stamp": "Google Flow",
        "size": [
          768,
          1376
        ]
      },
      "new": {
        "file": "02-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          941,
          1672
        ]
      }
    }
  },
  {
    "id": "18",
    "name": "北坊定制轿作",
    "theme": "横向四院",
    "group": "商铺",
    "focus": "从晒木棚、木架、髹漆走到试轿院，观察院与院之间的连接。",
    "review": "Flow 沿街开了几道独立院门。ImageGen 把重心放在东侧台阶和两顶试轿上。四院之间的过门还需逐一落实，平面图里会保留连续通道。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 东侧试轿院",
        0.95402,
        327.7108,
        -209.6386,
        -39.6552,
        "old"
      ],
      [
        "ImageGen · 东侧试轿院",
        0.95604,
        312.6437,
        -208.046,
        -31.8681,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "18-new.jpg",
        "stamp": "Google Flow",
        "size": [
          2720,
          1530
        ]
      },
      "new": {
        "file": "18-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          1672,
          941
        ]
      }
    }
  },
  {
    "id": "17",
    "name": "北坊酒铺",
    "theme": "街角酒坪",
    "group": "商铺",
    "focus": "沿正屋的屋脊向右看，比较斜翼让出的三角酒坪和临街入口。",
    "review": "Flow 让东翼向后折，桌椅铺成开敞的街角。ImageGen 用酒旗和坛子收住折点，正门前的木栏把入口集中在台阶处。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 斜翼与酒坪",
        1.25833,
        180.1325,
        -78.8079,
        -15.8333,
        "old"
      ],
      [
        "ImageGen · 斜翼与酒坪",
        1.25888,
        219.3548,
        -118.1452,
        -20.3046,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "17-new.jpg",
        "stamp": "Google Flow",
        "size": [
          2720,
          1530
        ]
      },
      "new": {
        "file": "17-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          1672,
          941
        ]
      }
    }
  },
  {
    "id": "15",
    "name": "北坊丝绸店",
    "theme": "高楼与验绸轩",
    "group": "商铺",
    "focus": "看左楼的四幅垂帛、右屋的验绸柜台，以及两边的高差。",
    "review": "Flow 留了更多灰砖和素木，四幅彩帛分挂在两侧。ImageGen 在垂帛上加入金纹，用红、青两块店匾区分主铺与验绸轩。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 楼前垂帛",
        2.32353,
        229.5359,
        -35.0211,
        -85.2941,
        "old"
      ],
      [
        "ImageGen · 楼前垂帛",
        2.33333,
        204.5113,
        -24.812,
        -66.6667,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "15-new.jpg",
        "stamp": "Google Flow",
        "size": [
          2720,
          1530
        ]
      },
      "new": {
        "file": "15-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          1672,
          941
        ]
      }
    }
  },
  {
    "id": "13",
    "name": "北坊书籍店",
    "theme": "偏门与藏书阁",
    "group": "商铺",
    "focus": "左边进店，右边翻书。两幅图如何用街边书摊打破正立面的对称？",
    "review": "Flow 用低檐连着右后阁，书架之间能看见店内。ImageGen 连起一排青布帘，阶前摊位更密，圆窗也更亮。",
    "verdict": "同题观察",
    "details": [
      [
        "Flow · 书摊与门帘",
        2.45217,
        192.9078,
        -70.2128,
        -126.9565,
        "old"
      ],
      [
        "ImageGen · 书摊与门帘",
        2.44643,
        198.5401,
        -79.1971,
        -130.3571,
        "new"
      ]
    ],
    "labels": {
      "old": "Flow",
      "new": "ImageGen"
    },
    "art": {
      "old": {
        "folder": "../beijing-03",
        "file": "13-new.jpg",
        "stamp": "Google Flow",
        "size": [
          1376,
          768
        ]
      },
      "new": {
        "file": "13-new.png",
        "stamp": "OpenAI ImageGen",
        "size": [
          1672,
          941
        ]
      }
    }
  }
];
