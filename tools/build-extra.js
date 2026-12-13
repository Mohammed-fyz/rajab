// يبني www/extra.js من نصوص content/*.txt
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const META=[
 ['minan','دعاء «اللهم يا ذا المنن السابغة»'],
 ['maani','دعاء «اللهم إني أسألك بمعاني جميع ما يدعوك به ولاة أمرك»'],
 ['rajabiya','الزيارة الرجبية «الحمد لله الذي أشهدنا مشهد أوليائه»'],
 ['hilal','دعاءا رؤية الهلال'],
 ['isha1','دعاء الليلة الأولى بعد العشاء الآخرة'],
 ['layl','دعاء بعد صلاة الليل وبعد الوتر'],
 ['iqbal','دعاء اليوم الأول من رجب (من الإقبال)'],
 ['husain1','زيارة الإمام الحسين (ع) في أول رجب'],
 ['husain15','زيارة الإمام الحسين (ع) في النصف من رجب'],
 ['ummdawud','دعاء أم داود (الاستفتاح)'],
 ['mabath_night','دعاء ليلة المبعث'],
 ['salat12','صلاة اثنتي عشرة ركعة ليلة المبعث ودعاؤها'],
 ['mabath_day','دعاء يوم المبعث'],
 ['salat12b','صلاة اثنتي عشرة ركعة يوم المبعث ودعاؤها'],
 ['amir2','زيارة أمير المؤمنين (ع) ليلة المبعث ويومه'],
 ['amir1','زيارة أمير المؤمنين (ع): «السلام عليك يا أبا الأئمة»'],
 ['abalhasan','زيارة «رحمك الله يا أبا الحسن»'],
];
const PRE={ummdawud:'﴿بعد الصلاة وقراءة السور المذكورة في عمل الاستفتاح، يقول وهو مستقبل القبلة:﴾\n'};
const out={};
for(const [k,t] of META){
  const x=fs.readFileSync(path.join(root,'content',k+'.txt'),'utf8').trim().replace(/\r/g,'');
  out[k]={t,x:(PRE[k]||'')+x,long:1};
}
fs.writeFileSync(path.join(root,'www','extra.js'),
 '// مولَّد من content/*.txt بواسطة tools/build-extra.js — لا تعدّله يدوياً\nwindow.EXTRA_DUAS='+JSON.stringify(out,null,0)+';\n');
console.log('extra.js:',Object.keys(out).length,'نص');
