# 武侠地图 · 原画对照册

[第三轮 · 六栋建筑新旧对照](https://rononchen.github.io/wuxia_map/beijing-03/)　·　[总览长图](https://rononchen.github.io/wuxia_map/beijing-03/overview.jpg)　·　[第二轮 · 十八栋建筑](https://rononchen.github.io/wuxia_map/)

## 第三轮

对照六栋建筑的上轮选稿和第三轮新稿。字画店和锦衣卫以首轮选稿为基准，另外四栋以二轮稿为基准。原画用于讨论，各图的比例和俯角有所不同。

| 建筑 | 看点 |
| --- | --- |
| [府邸巷字画店](https://rononchen.github.io/wuxia_map/beijing-03/#b11) | 四层退台、挑廊与露台 |
| [锦衣卫衙门](https://rononchen.github.io/wuxia_map/beijing-03/#b02) | 纵深四院，竖稿自下往上看 |
| [北坊定制轿作](https://rononchen.github.io/wuxia_map/beijing-03/#b18) | 横向四院，从晒木到试轿 |
| [北坊酒铺](https://rononchen.github.io/wuxia_map/beijing-03/#b17) | 东翼斜折与街角酒坪 |
| [北坊丝绸店](https://rononchen.github.io/wuxia_map/beijing-03/#b15) | 高楼垂帛与低檐验绸轩 |
| [北坊书籍店](https://rononchen.github.io/wuxia_map/beijing-03/#b13) | 偏门、书摊与半层藏书阁 |

## 第二轮

收录六座府邸、一座衙门与十一间商铺的两轮游戏概念原画，共 36 张。每一组都保留了首轮选稿和二轮原画。评语供讨论，未作最终选定。

| 府邸 | 庭院看点 |
| --- | --- |
| [张居正府](https://rononchen.github.io/wuxia_map/#b01) | 双松中庭与透空屏门 |
| [嘉定府](https://rononchen.github.io/wuxia_map/#b03) | 水石、曲桥和东阁 |
| [严嵩旧邸](https://rononchen.github.io/wuxia_map/#b04) | 西庭古槐与井台 |
| [夏言旧宅](https://rononchen.github.io/wuxia_map/#b05) | 月洞门与梅竹书斋 |
| [王锡爵府](https://rononchen.github.io/wuxia_map/#b06) | 双玉兰与宽庭 |
| [申时行府](https://rononchen.github.io/wuxia_map/#b07) | 花墙、偏门与竹帘西廊 |

也可以从[锦衣卫衙门](https://rononchen.github.io/wuxia_map/#b02)或[六必居](https://rononchen.github.io/wuxia_map/#b09)开始。

## 看图

- 选择并排、滑动或单轮查看。点击画面放大，两轮切换时保留放大倍数与位置。
- 用键盘左右键切换建筑，放大时左右键切换版本。按 Esc 关闭放大图。
- 用「复制链接」分享当前建筑和查看方式。「局部与评语」展示当期新稿的建筑细节和选稿意见。

## 发布维护

GitHub Pages 使用 `main` 分支的 `/docs` 目录。站点使用相对路径，无需构建、外部字体或第三方脚本。本地预览可在仓库根目录运行 `python3 -m http.server --directory docs --bind 127.0.0.1 8000`。

- 各期目录下的 `catalog.js` 保存建筑编号、文字和局部取景位置。编号沿用原画编号，与浏览顺序独立。
- `original/` 保留 JPEG 原图。第三轮的 `previous` 字段复用 `beijing-02` 中相同编号的旧图或新图，字画店的首轮选稿单独存放。
- `preview/` 为宽度不超过 1440 像素的 WebP，`thumb/` 为图录缩略图。锦衣卫新稿沿用 768 × 1376 的原始竖幅。

后续对照册按期放在独立目录，保留原有分享地址。发布内容只包含对照图、公开图注与页面文件。
