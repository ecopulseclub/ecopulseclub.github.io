// 每位成员一行，复制 Alison 这一行并修改。照片填写文件名，例如 "alison.jpg"。
const members = [
  {name:"Alison (Ziqi) Ji", role:"Founder & President", roleCN:"创始人兼社长", chapter:"US", photo:"alison.jpg", bio:"", bioCN:""},
  {name:"Olivia (Yiran) Wang", role:"President", roleCN:"社长", chapter:"CN", photo:"olivia.jpg", bio:"", bioCN:""},
  {name:"Frank (Zitian) Qin", role:"Vice President", roleCN:"副社长", chapter:"US", photo:"frank.jpg", bio:"", bioCN:""},
  {name:"Owen (Yichen) Yang", role:"Vice President", roleCN:"副社长", chapter:"CN", photo:"owen.jpg", bio:"", bioCN:""},
  {name:"Mercy Shao", role:"Member", roleCN:"社员", chapter:"US", photo:"mercy.jpg", bio:"", bioCN:""},
  {name:"Cathy (Cunyue) Cai", role:"Member", roleCN:"社员", chapter:"CN", photo:"cathy.jpg", bio:"", bioCN:""},
  {name:"Lemi Wu", role:"Member", roleCN:"社员", chapter:"US", photo:"lemi.jpg", bio:"", bioCN:""},
  {name:"Jasmine Liu", role:"Member", roleCN:"社员", chapter:"US", photo:"jasmine.jpg", bio:"", bioCN:""},
]

// 最新活动放在最上面。复制下方示例行，去掉开头的 // 即可启用。
const activities = [
  // {date:"YYYY-MM-DD", title:"Activity title", titleCN:"活动名称", text:"Description", textCN:"活动简介", photos:["a.jpg","b.jpg"]},
]

// 活动创意，独立于上方的实际活动记录。
const ideas = [
  {date:"2026-10-10", chapter:"US", title:"A cleanup along the trail", titleCN:"步道清洁小队", text:"Pick a short stretch of trail in Irvine. Collect litter in pairs and tally wrappers, bottles and other items to see what turns up most often.", textCN:"在尔湾选一段步道，两人一组捡拾垃圾。把包装袋、饮料瓶和其他垃圾分类计数，看看哪一类最常见。"},
  {date:"2026-10-16", chapter:"CN", title:"Where does the rain go?", titleCN:"雨水流向哪里？", text:"Draw the schoolyard on the board. Ask classmates to trace the route a bottle cap might take from the playground to a storm drain on a rainy day.", textCN:"在黑板上画出校园平面图，请同学们用箭头标出下雨时，一个瓶盖可能怎样从操场一路漂到雨水口。"},
  {date:"2026-10-24", chapter:"US", title:"Two water samples, side by side", titleCN:"两杯水的对照观察", text:"Compare tap water and pond water using pH strips and a black-and-white pattern behind each cup. Record what the strips show and how clearly you can see the pattern.", textCN:"取自来水和池塘水各一杯，用试纸测量 pH 值，再把同一张黑白图案放在杯后，记录透过水看图案的清晰程度。"},
  {date:"2026-11-07", chapter:"US", title:"What’s left after lunch?", titleCN:"午餐后的包装调查", text:"Save the clean packaging from one lunch. Sort it by material and choose one disposable item to swap for a reusable one next time.", textCN:"把一顿午餐留下的干净包装按材质分组，挑出一件下次可以省掉的一次性用品，例如用自己的餐盒代替外卖盒。"},
  {date:"2026-11-13", chapter:"CN", title:"Which bin would you choose?", titleCN:"这件垃圾投哪一桶？", text:"Show the class pictures of used tissues, bottles and batteries. Vote on each one, then check the answers against Beijing’s sorting guide.", textCN:"把用过的纸巾、饮料瓶和电池做成图片题，让同学们举手投票，再对照北京的垃圾分类指南讲解容易选错的题。"},
  {date:"2026-11-21", chapter:"US", title:"A map of shade on campus", titleCN:"校园树荫地图", text:"Walk the same route at morning break and lunchtime. Mark the shade on two copies of a campus map and compare where it moves.", textCN:"上午课间和午休时各沿同一条路线走一次，在两张校园地图上标出阴凉处，叠起来看看哪些地方两次都有树荫。"},
  {date:"2026-12-04", chapter:"CN", title:"How small is a microplastic?", titleCN:"微塑料有多小？", text:"Draw a five-millimeter line on a classroom ruler diagram. Use it as a scale to explain how a larger piece of plastic can break into tiny fragments.", textCN:"在课堂上用直尺画出 5 毫米长的线段，让同学们直观看到这个尺度，再用示意图讲解大块塑料如何逐渐碎裂成细小颗粒。"},
  {date:"2026-12-12", chapter:"US", title:"Back to the trail", titleCN:"步道回访", text:"Return to the same stretch of trail with the original tally sheet. Compare the two counts and note where litter has collected again.", textCN:"带着上次的分类记录表走回同一段步道，按相同标准再次计数，在地图上圈出又出现垃圾的位置。"}
]
