'use strict';
// 取景框依次为标题、左、上、宽和高，坐标对应 544 × 306 的图录缩略图。
const buildings = [
  {
    id: "01",
    name: "张居正府",
    theme: "双松与碑亭",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "西松高、东松低，朱柱和青绿檐下彩画分开了正堂与配房。影壁两侧敞通，独立第三进尚不明确。",
    review: "两棵松树高低错落，正堂的轮廓也更干净。若要明确分出三进，应把门内的前院拉深，再用隔墙或穿堂接住影壁两侧。",
    reserved: true,
    crops: [["府门与影壁", 187, 193, 166, 94], ["双松与东侧碑亭", 151, 98, 247, 70]],
  },
  {
    id: "03",
    name: "嘉定府",
    theme: "黑金府门与东水阁",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "右侧水园用曲桥串起池岸和双层小阁，左侧正院以黑金门和朱柱定色。大门仍合着，前院也被门屋遮住了一部分。",
    review: "曲桥把水园引向右侧小阁，和左院形成两条游览路线。下一步可打开正门，让进院的路线更直观。",
    reserved: true,
    crops: [["黑漆金饰府门", 140, 190, 131, 91], ["水阁、假山与曲桥", 355, 23, 176, 196]],
  },
  {
    id: "04",
    name: "严嵩旧邸",
    theme: "古槐与井台",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "老槐向左撑开树冠，残漆、苔瓦和石井强化了旧邸的年岁。门屋仍显窄，影壁左端也没有合院。",
    review: "保留西侧古槐和褪色木柱。门屋只占一间，可再确认门面宽度，补齐影壁西侧的短墙。",
    reserved: true,
    crops: [["门前残漆与匾额", 210, 192, 124, 88], ["古槐、井台与老瓦", 88, 0, 240, 185]],
  },
  {
    id: "05",
    name: "夏言旧宅",
    theme: "月洞门与梅斋",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "白墙把右侧书斋和红梅单独框了出来。正院的内门两侧未接实墙，院界还不够清楚。",
    review: "书斋、梅树和月洞门形成东侧小院。建议在内门两侧补短墙，给东南门通往内门的路留足宽度。",
    reserved: true,
    crops: [["东南门", 297, 162, 104, 117], ["梅树与书斋", 353, 54, 152, 161]],
  },
  {
    id: "06",
    name: "王锡爵府",
    theme: "玉兰与青瓷缸",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 940],
    corrected: true,
    focus: "左侧高玉兰下摆石桌，右侧小玉兰退到花架旁，避免两侧对称。前院被倒座遮住较多。",
    review: "高低两株玉兰打破了左右对称。下一步需接上仪门两侧的短墙，核对倒座房后的通道宽度。",
    reserved: true,
    crops: [["东南门与抱鼓石", 370, 179, 100, 108], ["玉兰、花架和青瓷缸", 98, 96, 315, 95]],
  },
  {
    id: "07",
    name: "申时行府",
    theme: "竹帘与漏窗",
    group: "府邸",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "窄院里，白色花墙让前后院一眼可分。左侧蜜黄竹帘和右侧素砖厢房一轻一重。",
    review: "花墙把狭长小院分成前后两段。西廊的竹帘与东侧门洞相互错开，进门后还能望见正堂。",
    reserved: false,
    crops: [["西廊竹帘", 64, 104, 105, 115], ["花墙与偏门", 135, 152, 236, 71]],
  },
  {
    id: "26",
    name: "徐阶府",
    theme: "柳荫荷池",
    group: "府邸",
    prior: "原有参考稿",
    oldTool: "生成工具未核实",
    size: [1673, 940],
    corrected: true,
    focus: "西侧荷池、月洞和小亭沿纵深排开，正堂留在右侧。门洞里看得到砖面，独立影壁仍难辨认。",
    review: "左院的水景和右院的厅堂已经分开。推门望进去还能直接看到院墙，建议在门后补一道素砖影壁。",
    reserved: true,
    crops: [["徐府门匾与入口", 371, 167, 109, 114], ["荷池、月洞与柳荫", 33, 49, 135, 177]],
  },
  {
    id: "08",
    name: "北京民居",
    theme: "枣树下的日常",
    group: "民居",
    prior: "首轮 01",
    oldTool: "Google Flow",
    size: [1673, 940],
    corrected: false,
    focus: "枣树与水缸靠左，晾晒架靠右。蓝布帘下的补丁和不齐的地砖把民居与官宅区分开来。",
    review: "小院保留了朴素的硬山屋顶，门边只点一盏灯。枣树、晾晒架和杂色陶缸已经足够交代住家的日常。",
    reserved: false,
    crops: [["枣树与陶缸", 18, 105, 137, 124], ["布门帘与晾晒架", 185, 83, 171, 90]],
  },
  {
    id: "09",
    name: "六必居",
    theme: "酱坛与吊货窗",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1673, 940],
    corrected: false,
    focus: "石井靠左，红封酱坛围在右院。二层挑窗伸出吊篮，和底下的桶房构成一条运货路线。",
    review: "吊篮与桶房让人能看懂酱坛如何搬运。制贴图时将坛签上的「酱」统一为「醬」，并保持前院入口畅通。",
    reserved: true,
    crops: [["滑轮与吊篮", 329, 44, 127, 113], ["红封酱坛与桶房", 252, 143, 248, 119]],
  },
  {
    id: "10",
    name: "宣武珠宝行",
    theme: "补稿 · 两种门面",
    group: "商铺",
    labels: {old:"A 案", new:"B 案"},
    size: [1774, 887],
    focus: "西铺与东院合为一家。A 在花墙后设验宝轩，B 用显宝亭和敞开的金工作坊展示手艺。",
    review: "两案都在选稿中。规划图的 10 号地块另有两张 Google Flow 同词稿，可按屋顶、东院和柜面并排细看。",
    crops: [["翠瓦宝楼与金匾", 1, 2, 349, 191, "old"], ["金工作坊", 320, 84, 217, 184, "new"]],
  },
  {
    id: "12",
    name: "北坊茶铺",
    theme: "竹席棚下的街茶",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "门挪到右侧，左边敞柜和茶座共用一张竹席棚。青绿短帘和檐边铜壶是辨认小茶铺的标志。",
    review: "竹席棚从敞柜搭到茶座前，入口偏右。素瓦、青帘和小铜壶让它在街面上显得轻巧。",
    reserved: false,
    crops: [["铜壶与茶幌", 419, 114, 105, 149], ["青帘下的茶座", 66, 125, 240, 139]],
  },
  {
    id: "19",
    name: "东市茶馆",
    theme: "二楼说书窗",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "二层大窗露出说书案和茶桌，右边收一片竹帘。临街小炉和铜壶让街面也有看点。",
    review: "楼上敞开两间作说书场，临街茶炉仍在一楼。建议把石阶向左挪到门的中心。",
    reserved: true,
    crops: [["临街茶炉", 384, 186, 90, 90], ["说书案与卷帘", 219, 86, 237, 84]],
  },
  {
    id: "14",
    name: "北坊布铺",
    theme: "靛染小院",
    group: "商铺",
    prior: "首轮 01",
    oldTool: "Google Flow",
    size: [1672, 940],
    corrected: false,
    focus: "低墙让出晾晒区，靛蓝、月白布匹和染缸一起露出来。左偏门旁的量布台贯通右侧两间。",
    review: "晾布架与染缸从低墙上露出来，远看就能认出染坊。台阶需要从柜台前移到左侧门口，外檐补灯笼挂点。",
    reserved: true,
    crops: [["靛蓝染缸与晒架", 36, 70, 146, 189], ["量布台与印花布帘", 285, 154, 207, 111]],
  },
  {
    id: "20",
    name: "东市布货铺",
    theme: "冬布与挑窗",
    group: "商铺",
    prior: "首轮 02",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "低棚下设量布桌，右侧用连排挑窗打开布架。暖赭与姜黄占主色，门口保留一小片蓝白布帘。",
    review: "低棚、偏门和挑窗在高低上错开。暖色布卷铺满柜面，和北坊染布院的蓝白长幅区分得很清楚。",
    reserved: false,
    crops: [["西侧低棚", 20, 141, 148, 131], ["挑窗下的冬布", 266, 154, 217, 111]],
  },
  {
    id: "16",
    name: "北坊药铺",
    theme: "高檐与金葫芦",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "旧稿露出右山墙，新稿把门面转正。金葫芦、黄铜秤、百子柜和青花罐把大药堂与小药铺区分开来。",
    review: "金葫芦和百子柜足以标明药堂。建议撤掉临街木栅栏，留出靠近药柜和候诊廊的空间，檐下补灯笼挂点。",
    reserved: true,
    crops: [["金葫芦与候诊廊", 15, 118, 127, 123], ["百子柜与青花药罐", 246, 145, 202, 106]],
  },
  {
    id: "25",
    name: "宣武南市药材铺",
    theme: "药碾与晒匾",
    group: "商铺",
    prior: "首轮 02",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "旧青布棚下留出一张长凳。药碾、石臼、干草束和四盘药材给小店一个更质朴的轮廓。",
    review: "门边的石臼、屋檐下的药束和布棚旁的长凳，和北坊药堂的整排药柜形成了清楚的区别。",
    reserved: false,
    crops: [["石臼与药碾", 72, 186, 101, 76], ["草药与晒匾", 231, 132, 151, 126]],
  },
  {
    id: "21",
    name: "东市木器铺",
    theme: "锯棚与展厅",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "左边原木梯和锯台，右边浅墙衬出成品家具。低棚瓦面残留几处像刨花的亮斑，后续制图需核清。",
    review: "浅墙让桌椅的轮廓更清楚。制图时应清掉左侧瓦面上的木屑，再调整柱距，为右侧展厅留出更多空间。",
    reserved: true,
    crops: [["锯棚瓦面", 65, 101, 137, 72], ["成品家具与展厅", 206, 158, 276, 96]],
  },
  {
    id: "22",
    name: "东市糕饼铺",
    theme: "蒸灶与礼盒",
    group: "商铺",
    prior: "首轮 02",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "蒸灶向左前方伸出，上方另搭斜雨檐。柜台在中部转折，红灯高低错开，入口让到右边。",
    review: "斜檐下的蒸笼和转角柜台，让两处外摆都朝向街面。右侧台阶还需向右移，与大门对齐。",
    reserved: true,
    crops: [["蒸笼灶", 48, 120, 121, 148], ["礼盒与转角柜台", 166, 138, 230, 116]],
  },
  {
    id: "23",
    name: "宣武南市杂货铺",
    theme: "篾棚与五谷摊",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 941],
    corrected: false,
    focus: "竹篾棚由斜撑托起，左侧多层粮筐和悬挂的干货向街面铺开。右侧门前留出进店空地。",
    review: "斜撑托起竹棚，谷筐、干货和粮斗高低相叠。门口右侧留空，货品再多也看得清入口。",
    reserved: false,
    crops: [["挑棚与斜撑", 6, 101, 117, 101], ["粮筐与干货", 100, 151, 197, 126]],
  },
  {
    id: "24",
    name: "宣武南市当铺",
    theme: "冷砖与一盏灯",
    group: "商铺",
    prior: "二轮",
    oldTool: "Google Flow",
    size: [1672, 940],
    corrected: false,
    focus: "左边加低矮账房，台阶和高柜偏左。右侧留出大片冷色砖墙，只挂一块「當」字牌。",
    review: "低账房靠着高直的山墙，灯光集中在柜口。右侧只留一块「當」字牌，远处也容易认出门面。",
    reserved: false,
    crops: [["账房高窗", 31, 133, 112, 134], ["高柜与「當」字牌", 156, 137, 268, 126]],
  },
];

const flowNote = "同一份建筑描述和两张参考图。Flow 的前院偏灰，ImageGen 的绿门、赤柱和双松更醒目。两稿都没有把三进独立院坪完整交代清楚。";

function crop([title,x,y,w,h], side='new') {
  return [title, w/h, 54400/w, -100*x/w, -100*y/h, side];
}
function newArt(b) {
  return {file: b.id+'-new.png', size:b.size, stamp:'新稿 · OpenAI ImageGen' + (b.corrected ? ' · 校字' : '')};
}
function previousArt(b) {
  const reuse = b.prior === '二轮';
  return {
    folder:reuse ? '../beijing-02' : '.', file:b.id+(reuse ? '-new.jpg' : '-old.jpg'),
    stamp:(reuse ? '第二轮' : b.prior)+' · '+b.oldTool
  };
}
const buildingPages = buildings.map(b => ({
  ...b,
  labels:b.labels || {old:'旧稿',new:'新稿'},
  art:b.id === '10' ? {
    old:{folder:'../beijing-plan',file:'jewel-a.png',size:b.size,stamp:'A 案 · OpenAI ImageGen'},
    new:{folder:'../beijing-plan',file:'jewel-b.png',size:b.size,stamp:'B 案 · OpenAI ImageGen'}
  } : {old:previousArt(b), new:newArt(b)},
  details:b.crops.map(c => crop(c,c[5])),
  verdict:b.id === '10' ? '宣武珠宝行 · 两案四稿待选' : 'Antigravity 建议选新稿 · '+(b.reserved ? '有保留意见' : '无保留意见')
}));
const mansion = buildingPages[0];
const flow = {
  ...mansion, theme:'同题比稿', focus:flowNote,
  labels:{old:'Flow',new:'ImageGen'},
  art:{
    old:{file:'01-flow.jpg', size:[1376,768], stamp:'Google Flow · Nano Banana 2.1'},
    new:{...mansion.art.new, stamp:'OpenAI ImageGen'}
  },
  verdict:'Antigravity 建议选 ImageGen 稿',
  review:'ImageGen 稿的「張府」匾额更清楚，正堂背后的两片瓦翼也已去掉。两版仍需明确影壁两侧的院界。'
};
function pairing(name,first,second,oldName,newName,focus) {
  const a = buildings.find(b=>b.id===first), b = buildings.find(b=>b.id===second);
  const side = item => ({...newArt(item),stamp:item.name+' · ImageGen'});
  return {
    id:first, name, theme:'同行对比', focus, labels:{old:oldName,new:newName},
    art:{old:side(a), new:side(b)}, details:[crop(a.crops[0],'old'),crop(b.crops[1])],
    verdict:'两家店的复查意见', review:a.name+'　'+a.review+'\n'+b.name+'　'+b.review
  };
}
const shopPages = [
  pairing('茶铺与茶馆','12','19','茶铺','茶馆','青绿竹篷下是街边歇脚的散座，红蓝帷幔后是二层说书场。'),
  pairing('染布与卖布','14','20','北坊','东市','北坊的靛蓝月白从高架垂下，东市的暖赭姜黄铺满了柜面。'),
  pairing('药堂与草药铺','16','25','药堂','药材','同样卖药，北坊看葫芦和百子柜，南市看药碾、晒匾和旧青布。'),
  pairing('两种街边外摆','22','23','糕饼','杂货','两家都从右边进门。看看左侧突出的蒸灶和篾棚下的粮摊，能否让两家店各有特色。')
];
const view = new URLSearchParams(location.search).get('view');
const album = view === 'flow' ? [flow] : view === 'shops' ? shopPages : buildingPages;
const galleryOverview = buildingPages;
const sectionName = album === buildingPages ? 'compare' : album === shopPages ? 'shops' : 'flow';
document.querySelector('[data-section="'+sectionName+'"]').setAttribute('aria-current','page');
document.body.dataset.section = sectionName;
if (album !== buildingPages) {
  const pager = document.querySelector('.pager');
  pager.hidden = album.length === 1;
  for (const [id,label] of [['back','上一组'],['ahead','下一组']]) {
    const button = document.getElementById(id);
    button.title = label;
    button.setAttribute('aria-label',label);
  }
}
