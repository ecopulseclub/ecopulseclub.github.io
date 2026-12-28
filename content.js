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
  {name:"Pengyun Ding", role:"Member", roleCN:"社员", chapter:"CN", photo:"ding.jpg", bio:"", bioCN:""},
  {name:"Aurora (Xiaoman) Hu", nameCN:"Aurora（胡小曼）", role:"Member", roleCN:"社员", chapter:"US", photo:"aurora.jpg", bio:"", bioCN:""},
  {name:"Sophia (Yunqi) Zhao", role:"Member", roleCN:"社员", chapter:"US", photo:"sophia.jpg", bio:"", bioCN:""},
  {name:"Falcon (Siyuan) Ding", nameCN:"Falcon（丁思源）", role:"Member", roleCN:"社员", chapter:"CN", photo:"falcon.jpg", bio:"", bioCN:""},
]

// 最新活动放在最上面。复制下方示例行，去掉开头的 // 即可启用。
const activities = [
  // {date:"YYYY-MM-DD", title:"Activity title", titleCN:"活动名称", text:"Description", textCN:"活动简介", photos:["a.jpg","b.jpg"]},
]

// 中美两地的活动回顾。
const ideas = [
  {date:"2026-10-10", chapter:"US", title:"A cleanup along the trail", titleCN:"步道清洁小队", text:"We picked up litter along a trail in Irvine and sorted what we found by type.", textCN:"我们在尔湾的一段步道上捡拾垃圾，并按种类整理了捡到的物品。"},
  {date:"2026-10-16", chapter:"CN", title:"Where does the rain go?", titleCN:"雨水流向哪里？", text:"In class, we traced how rainwater could carry a discarded bottle cap from the playground to a storm drain.", textCN:"课堂上，我们以一个丢在操场上的瓶盖为例，讨论它可能怎样随雨水流进雨水口。"},
  {date:"2026-10-24", chapter:"US", title:"Two water samples, side by side", titleCN:"两杯水的对照观察", text:"We compared tap water and pond water, looking at pH and how clearly we could see through each sample.", textCN:"我们对比了自来水和池塘水的 pH 值，也观察了两杯水的清澈程度。"},
  {date:"2026-11-07", chapter:"US", title:"What’s left after lunch?", titleCN:"午餐后的包装调查", text:"We sorted lunch packaging by material and discussed which single-use items we could replace with reusable ones.", textCN:"我们把午餐留下的包装按材质分类，讨论哪些一次性用品可以换成能反复使用的物品。"},
  {date:"2026-11-13", chapter:"CN", title:"Which bin would you choose?", titleCN:"这件垃圾投哪一桶？", text:"Classmates discussed where to put used tissues, bottles and batteries, then checked their answers against Beijing’s waste sorting guide.", textCN:"同学们讨论了用过的纸巾、饮料瓶和电池该投进哪个垃圾桶，再对照北京的垃圾分类指南核对答案。"},
  {date:"2026-11-21", chapter:"US", title:"A map of shade on campus", titleCN:"校园树荫地图", text:"We mapped the shade along one campus route in the morning and again at lunchtime to see how it shifted.", textCN:"我们在上午和午休时沿同一条校园路线走了两遍，在地图上标出树荫，比较它的位置变化。"},
  {date:"2026-12-04", chapter:"CN", title:"How small is a microplastic?", titleCN:"微塑料有多小？", text:"We used a five-millimeter line to illustrate the scale of microplastics and discussed how larger pieces of plastic break into fragments.", textCN:"我们用一条 5 毫米长的线段帮助同学们直观了解微塑料的大小，并讨论大块塑料如何逐渐碎裂。"},
  {date:"2026-12-12", chapter:"US", title:"Back to the trail", titleCN:"步道回访", text:"We revisited the trail from our October cleanup and compared the litter we found on the two visits.", textCN:"我们回到十月清理过的步道，比较了两次沿途发现的垃圾。"}
]
