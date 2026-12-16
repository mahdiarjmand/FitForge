
export const groups = [
  {id:'shoulders',fa:'سرشانه',en:'Shoulders',icon:'◉'},
  {id:'biceps',fa:'جلو بازو',en:'Biceps',icon:'↗'},
  {id:'triceps',fa:'پشت بازو',en:'Triceps',icon:'↘'},
  {id:'back',fa:'زیر بغل',en:'Back',icon:'▤'},
  {id:'chest',fa:'سینه',en:'Chest',icon:'◇'},
  {id:'abs',fa:'شکم',en:'Abs',icon:'▦'},
  {id:'legs',fa:'پا',en:'Legs',icon:'⌁'}
];

const W = (id,g,fa,en,target,level='متوسط') => ({
  id, group:g, fa, en, target, level,
  equipment:'دمبل / EZ',
  type:'weight'
});

const C = (id,g,fa,en,target,level='متوسط') => ({
  id, group:g, fa, en, target, level,
  equipment:'بدون تجهیزات',
  type:'body'
});

export const weights = [
  W('w1','shoulders','نشر جانب دمبل','Dumbbell Lateral Raise','دلتوئید میانی','مبتدی'),
  W('w2','shoulders','نشر خم دمبل','Bent Over Reverse Fly','دلتوئید خلفی'),
  W('w3','shoulders','پرس سرشانه دمبل','Dumbbell Shoulder Press','دلتوئید قدامی و میانی'),
  W('w4','biceps','جلو بازو چکشی','Hammer Curl','براکیالیس و براکیورادیالیس','مبتدی'),
  W('w5','biceps','جلو بازو میز شیبدار','Incline Dumbbell Curl','سر بلند دوسر بازویی'),
  W('w6','biceps','جلو بازو لاری EZ','EZ Bar Preacher Curl','سر کوتاه دوسر بازویی'),
  W('w7','triceps','پشت بازو بالای سر','Overhead Dumbbell Extension','سر بلند سه سر','مبتدی'),
  W('w8','triceps','پشت بازو خوابیده EZ','EZ Bar Skull Crusher','سر میانی و جانبی سه سر'),
  W('w9','triceps','پرس دست جمع دمبل','Close Grip Dumbbell Press','سه سر بازویی'),
  W('w10','back','پارویی تک دست دمبل','One Arm Dumbbell Row','لاتیسیموس و رومبوئید','مبتدی'),
  W('w11','back','پول اور دمبل','Dumbbell Pullover','لاتیسیموس دورسی'),
  W('w12','back','شراگ دمبل','Dumbbell Shrug','ذوزنقه‌ای فوقانی'),
  W('w13','chest','پرس سینه دمبل روی زمین','Dumbbell Floor Press','سینه بزرگ','مبتدی'),
  W('w14','chest','فلای دمبل روی زمین','Dumbbell Floor Fly','سینه بزرگ'),
  W('w15','chest','پرس دمبل دست جمع','Close Grip Dumbbell Press','سینه و سه سر'),
  W('w16','abs','کرانچ وزنه دار','Weighted Crunch','راست شکمی','مبتدی'),
  W('w17','abs','چرخش روسی','Dumbbell Russian Twist','عضلات مایل شکمی'),
  W('w18','abs','خم شدن جانبی دمبل','Dumbbell Side Bend','عضلات مایل شکمی'),
  W('w19','legs','اسکوات جام','Goblet Squat','چهارسر و سرینی','مبتدی'),
  W('w20','legs','ددلیفت رومانیایی','Romanian Deadlift','همسترینگ و سرینی'),
  W('w21','legs','ساق پا ایستاده','Standing Calf Raise','دوقلو و نعلی ساق','مبتدی'),
  W('w22','shoulders','نشر جلو دمبل','Dumbbell Front Raise','دلتوئید قدامی'),
  W('w23','biceps','جلو بازو معکوس EZ','EZ Bar Reverse Curl','براکیورادیالیس و ساعد'),
  W('w24','legs','اسپلیت اسکوات دمبل','Dumbbell Split Squat','چهارسر و سرینی')
];

export const bodyweight = [
  C('c1','chest','شنا روی دیوار','Wall Push Up','سینه و سه سر','آماتور'),
  C('c2','chest','شنا روی زانو','Knee Push Up','سینه و سه سر','مبتدی'),
  C('c3','chest','شنا استاندارد','Standard Push Up','سینه و سه سر','متوسط'),
  C('c4','chest','شنا الماسی','Diamond Push Up','سه سر و سینه','پیشرفته'),
  C('c5','shoulders','پایک پوش آپ','Pike Push Up','دلتوئید قدامی','متوسط'),
  C('c6','shoulders','شنا دست باز','Wide Push Up','سینه و سرشانه','مبتدی'),
  C('c7','biceps','جلو بازو خودمقاومتی','Self Resisted Biceps Curl','دوسر بازویی','آماتور'),
  C('c8','triceps','شنا دست جمع','Close Grip Push Up','سه سر بازویی','متوسط'),
  C('c9','back','سوپرمن','Superman Hold','راست کننده ستون فقرات','آماتور'),
  C('c10','back','فرشته معکوس خوابیده','Prone Reverse Snow Angel','ذوزنقه‌ای میانی','مبتدی'),
  C('c11','back','اکستنشن پشت خوابیده','Prone Back Extension','راست کننده ستون فقرات','مبتدی'),
  C('c12','abs','ددباگ','Dead Bug','عضلات عمقی مرکزی','آماتور'),
  C('c13','abs','کرانچ معکوس','Reverse Crunch','راست شکمی','مبتدی'),
  C('c14','abs','پلانک','Forearm Plank','ثبات مرکزی','متوسط'),
  C('c15','abs','وی آپ','V Up','راست شکمی','پیشرفته'),
  C('c16','legs','اسکوات وزن بدن','Bodyweight Squat','چهارسر و سرینی','آماتور'),
  C('c17','legs','لانج معکوس','Reverse Lunge','چهارسر و سرینی','مبتدی'),
  C('c18','legs','پل باسن','Glute Bridge','سرینی و همسترینگ','آماتور'),
  C('c19','legs','پیشرفت اسکوات تک پا','Pistol Squat Progression','چهارسر و سرینی','پیشرفته'),
  C('c20','legs','ساق پا تک پا','Single Leg Calf Raise','عضلات ساق','متوسط'),
  C('c21','shoulders','شنا آرچر','Archer Push Up','سینه و سرشانه','پیشرفته'),
  C('c22','abs','پلانک بغل','Side Plank','عضلات مایل شکمی','متوسط')
];

export const days = [
  {
    name:'روز اول',
    type:'وزنه A',
    kind:'weight',
    ids:['w1','w5','w7','w10','w13','w16','w19']
  },
  {
    name:'روز دوم',
    type:'کالیستنیکس A',
    kind:'body',
    ids:['c5','c7','c8','c10','c3','c12','c16']
  },
  {
    name:'روز سوم',
    type:'وزنه B',
    kind:'weight',
    ids:['w2','w6','w8','w11','w14','w17','w20']
  },
  {
    name:'روز چهارم',
    type:'کالیستنیکس B',
    kind:'body',
    ids:['c6','c21','c4','c11','c2','c14','c17']
  },
  {
    name:'روز پنجم',
    type:'وزنه C',
    kind:'weight',
    ids:['w3','w4','w9','w12','w15','w18','w21']
  },
  {
    name:'روز ششم',
    type:'کالیستنیکس C',
    kind:'body',
    ids:['c1','c7','c8','c9','c13','c18','c20']
  },
  {
    name:'روز هفتم',
    type:'حرکات باقی مانده',
    kind:'extra',
    ids:['w22','w23','w24','c15','c19','c22']
  }
];
