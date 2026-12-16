
export const groups = [
 {id:'shoulders',fa:'سرشانه',en:'Shoulders',icon:'◉',color:'#8b7cff'},
 {id:'biceps',fa:'جلو بازو',en:'Biceps',icon:'↗',color:'#ffad66'},
 {id:'triceps',fa:'پشت بازو',en:'Triceps',icon:'↘',color:'#f47c9b'},
 {id:'back',fa:'زیر بغل و پشت',en:'Back',icon:'▤',color:'#4dc6b1'},
 {id:'chest',fa:'سینه',en:'Chest',icon:'◇',color:'#5aa9ff'},
 {id:'abs',fa:'شکم',en:'Abs',icon:'▦',color:'#e4c45f'},
 {id:'legs',fa:'پا',en:'Legs',icon:'⌁',color:'#7dce82'}
];
const ex=(id,group,fa,en,target,level='متوسط',sets=3,reps='8–12',gear='دمبل / EZ')=>({id,group,fa,en,target,level,sets,reps,gear});
export const weights = [
 ex('w1','shoulders','نشر جانب دمبل','Dumbbell Lateral Raise','دلتوئید میانی','مبتدی'),
 ex('w2','shoulders','نشر خم دمبل','Bent-Over Dumbbell Reverse Fly','دلتوئید خلفی','متوسط'),
 ex('w3','shoulders','پرس سرشانه دمبل','Dumbbell Shoulder Press','دلتوئید قدامی و میانی','متوسط'),
 ex('w4','biceps','جلو بازو دمبل چکشی','Hammer Curl','براکیالیس و براکیورادیالیس','مبتدی'),
 ex('w5','biceps','جلو بازو دمبل روی میز شیبدار','Incline Dumbbell Curl','سر بلند دوسر بازویی','متوسط'),
 ex('w6','biceps','جلو بازو لاری با EZ','EZ-Bar Preacher Curl','سر کوتاه دوسر بازویی','متوسط'),
 ex('w7','triceps','پشت بازو بالای سر دمبل','Overhead Dumbbell Extension','سر بلند سه‌سر بازویی','مبتدی'),
 ex('w8','triceps','پشت بازو خوابیده EZ','EZ-Bar Skull Crusher','سر میانی و جانبی سه‌سر','متوسط'),
 ex('w9','triceps','پرس دست جمع دمبل روی زمین','Close-Grip Dumbbell Floor Press','سه‌سر بازویی با تأکید کلی','متوسط'),
 ex('w10','back','پارویی تک‌دست دمبل','One-Arm Dumbbell Row','لاتیسیموس، رومبوئید و ذوزنقه‌ای','مبتدی'),
 ex('w11','back','پول‌اور دمبل','Dumbbell Pullover','لاتیسیموس دورسی و دندانه‌ای','متوسط'),
 ex('w12','back','شراگ دمبل','Dumbbell Shrug','ذوزنقه‌ای فوقانی','مبتدی'),
 ex('w13','chest','پرس سینه دمبل روی زمین','Dumbbell Floor Press','سینه میانی و سه‌سر','مبتدی'),
 ex('w14','chest','فلای دمبل روی زمین','Dumbbell Floor Fly','سینه بزرگ؛ تأکید کشش','متوسط'),
 ex('w15','chest','پرس دمبل دست جمع','Close-Grip Dumbbell Press','بخش داخلی حرکتی سینه و سه‌سر','متوسط'),
 ex('w16','abs','کرانچ وزنه‌دار','Weighted Crunch','راست شکمی','مبتدی'),
 ex('w17','abs','چرخش روسی دمبل','Dumbbell Russian Twist','مایل‌های شکمی','متوسط'),
 ex('w18','abs','خم شدن جانبی دمبل','Dumbbell Side Bend','مایل‌های خارجی و داخلی','متوسط'),
 ex('w19','legs','اسکوات جام دمبل','Dumbbell Goblet Squat','چهارسر و سرینی','مبتدی'),
 ex('w20','legs','ددلیفت رومانیایی دمبل','Dumbbell Romanian Deadlift','همسترینگ و سرینی','متوسط'),
 ex('w21','legs','ساق پا ایستاده دمبل','Dumbbell Standing Calf Raise','دوقلو و نعلی ساق','مبتدی'),
 ex('w22','shoulders','نشر جلو دمبل','Dumbbell Front Raise','دلتوئید قدامی','مبتدی'),
 ex('w23','biceps','جلو بازو معکوس EZ','EZ-Bar Reverse Curl','براکیورادیالیس و ساعد','متوسط'),
 ex('w24','legs','اسپلیت اسکوات دمبل','Dumbbell Split Squat','چهارسر و سرینی','متوسط')
];
export const bodyweight = [
 ex('c1','chest','شنا روی دیوار','Wall Push-up','سینه و سه‌سر','آماتور',3,'10–15','بدون وسیله'),
 ex('c2','chest','شنا روی زانو','Knee Push-up','سینه و سه‌سر','مبتدی',3,'8–12','بدون وسیله'),
 ex('c3','chest','شنا استاندارد','Standard Push-up','سینه، سه‌سر و دلتوئید قدامی','متوسط',3,'6–15','بدون وسیله'),
 ex('c4','chest','شنا الماسی','Diamond Push-up','سه‌سر و سینه داخلی','پیشرفته',3,'5–12','بدون وسیله'),
 ex('c5','shoulders','پایک پوش‌آپ','Pike Push-up','دلتوئید قدامی و سه‌سر','متوسط',3,'6–12','بدون وسیله'),
 ex('c6','shoulders','شنا دست باز','Wide Push-up','سینه و دلتوئید قدامی','مبتدی',3,'8–15','بدون وسیله'),
 ex('c7','biceps','جلو بازو خودمقاومتی','Self-Resisted Biceps Curl','دوسر بازویی با مقاومت دست مقابل','آماتور',3,'10–15','بدون وسیله'),
 ex('c8','triceps','شنا دست جمع','Close-Grip Push-up','سه‌سر بازویی','متوسط',3,'6–12','بدون وسیله'),
 ex('c9','back','سوپرمن','Superman Hold','راست‌کننده‌های ستون فقرات','آماتور',3,'20–30 ثانیه','بدون وسیله'),
 ex('c10','back','فرشته معکوس خوابیده','Prone Reverse Snow Angel','ذوزنقه‌ای میانی و خلفی شانه','مبتدی',3,'10–15','بدون وسیله'),
 ex('c11','back','اکستنشن پشت خوابیده','Prone Back Extension','راست‌کننده‌های ستون فقرات','مبتدی',3,'10–15','بدون وسیله'),
 ex('c12','abs','ددباگ','Dead Bug','عضلات عمقی مرکزی','آماتور',3,'8–12 هر سمت','بدون وسیله'),
 ex('c13','abs','کرانچ معکوس','Reverse Crunch','راست شکمی','مبتدی',3,'10–15','بدون وسیله'),
 ex('c14','abs','پلانک','Forearm Plank','ثبات مرکزی و عرضی شکم','متوسط',3,'20–45 ثانیه','بدون وسیله'),
 ex('c15','abs','وی‌آپ','V-up','راست شکمی و خم‌کننده ران','پیشرفته',3,'8–12','بدون وسیله'),
 ex('c16','legs','اسکوات وزن بدن','Bodyweight Squat','چهارسر و سرینی','آماتور',3,'12–20','بدون وسیله'),
 ex('c17','legs','لانج معکوس','Reverse Lunge','چهارسر و سرینی','مبتدی',3,'8–12 هر پا','بدون وسیله'),
 ex('c18','legs','پل باسن','Glute Bridge','سرینی بزرگ و همسترینگ','آماتور',3,'12–20','بدون وسیله'),
 ex('c19','legs','اسکوات تک‌پا تا صندلی فرضی','Assisted Pistol Squat Progression','چهارسر و سرینی','پیشرفته',3,'5–8 هر پا','بدون وسیله'),
 ex('c20','legs','ساق پا تک‌پا','Single-Leg Calf Raise','دوقلو و نعلی ساق','متوسط',3,'12–20 هر پا','بدون وسیله'),
 ex('c21','shoulders','شنا آرچر مقدماتی','Archer Push-up Progression','سینه و سرشانه','پیشرفته',3,'4–8 هر سمت','بدون وسیله'),
 ex('c22','abs','پلانک بغل','Side Plank','مایل‌های شکمی','متوسط',3,'20–40 ثانیه','بدون وسیله')
];
export const days = [
 {name:'روز ۱',type:'وزنه A',kind:'weight',ids:['w1','w5','w7','w10','w13','w16','w19']},
 {name:'روز ۲',type:'کالیستنیکس A',kind:'body',ids:['c5','c7','c8','c10','c3','c12','c16']},
 {name:'روز ۳',type:'وزنه B',kind:'weight',ids:['w2','w6','w8','w11','w14','w17','w20']},
 {name:'روز ۴',type:'کالیستنیکس B',kind:'body',ids:['c6','c21','c4','c11','c2','c14','c17']},
 {name:'روز ۵',type:'وزنه C',kind:'weight',ids:['w3','w4','w9','w12','w15','w18','w21']},
 {name:'روز ۶',type:'کالیستنیکس C',kind:'body',ids:['c1','c7','c8','c9','c13','c18','c20']},
 {name:'روز ۷',type:'حرکات باقی‌مانده',kind:'extra',ids:['w22','w23','w24','c15','c19','c22']}
];
