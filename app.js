/* Speed Self Drive Car Rental — shared script for every page */
{
document.documentElement.classList.add('html-js');
const B=document.body.dataset.base||'', PAGE=document.body.dataset.page||'';
const OWNER='918306556518', OWNER_TXT='083065 56518';
/* SMS gateway: put your own backend URL here (e.g. a small server using MSG91 / Fast2SMS).
   The page POSTs {to, message, owner, ownerMessage}; your server sends the SMS. Never put an SMS API key in this file. */
const SMS_ENDPOINT='';
const DRIVER_PER_DAY=800;
/* Rental plans (owner's rate card): every car has 3 plans for 24 hrs and 3 plans for 12 hrs.
   pl.d = 24-hour prices [Base, Average, Enormous], pl.h = 12-hour prices [Base, Average, Enormous]. */
const PLAN=['Base','Average','Enormous'], KM={d:[150,300,450],h:[90,150,240]}, PLEN={d:'24 hrs',h:'12 hrs'};
const quote=(c,plan,hours,dr)=>{const m=plan[0],i=+plan[1],price=c.pl[m][i],unit=m==='d'?24:12,n=Math.max(1,Math.ceil(hours/unit-1e-6)),drvDays=Math.max(1,Math.ceil(hours/24-1e-6)),rent=price*n,drv=dr?DRIVER_PER_DAY*drvDays:0;
 return{m,i,price,n,rent,drv,drvDays,total:rent+drv,km:KM[m][i]*n,name:`${PLEN[m]} · ${PLAN[i]} plan`,unit:PLEN[m]}};
const CARS=[
 {id:'maruti-swift',n:'Maruti Swift',t:'hatch',c:'#d7261e',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol',tr:'Manual',p:2500,o:3500,gear:'5-speed manual',mi:'16–22 km/l',rc:1,pl:{d:[2000, 2500, 4000],h:[1350, 1800, 2450]},tag:'Best seller',d:'Maruti Suzuki Swift VXI petrol — peppy, easy to park and light on fuel. Perfect for city travel, airport transfers, business trips and outstation journeys.',f:['Air conditioning','Power steering','Bluetooth music','Dual airbags','ABS with EBD','Rear parking sensors']},
 {id:'hyundai-i20',n:'Hyundai i20',t:'hatch',c:'#1f6fd1',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol',tr:'Automatic',p:3200,o:3800,gear:'Automatic',mi:'16–22 km/l',rc:1,pl:{d:[2500, 3500, 4800],h:[2000, 2500, 3000]},tag:'Automatic',d:'Hyundai i20 automatic — a premium hatchback with a roomy cabin and a smooth, clutch-free drive. Great for city travel, airport transfers and family outings.',f:['Automatic gearbox','Air conditioning','Touchscreen infotainment','Android Auto / CarPlay','Dual airbags','Rear camera']},
 {id:'maruti-baleno',n:'Maruti Baleno',t:'hatch',c:'#3a3f4b',cat:'Hatchback',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:3400,o:4000,pl:{d:[2650, 3700, 5100],h:[2100, 2650, 3200]},tag:'Automatic',d:'Spacious hatchback with an automatic gearbox — no clutch work in city traffic.',f:['Automatic gearbox','Air conditioning','Touchscreen infotainment','Airbags','ABS with EBD','Rear camera']},
 {id:'maruti-dzire',n:'Maruti Dzire',t:'sedan',c:'#b8bec7',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Manual',p:3500,o:4500,gear:'5-speed manual',mi:'16–22 km/l',rc:1,pl:{d:[2099, 4199, 5399],h:[1350, 2250, 3600]},tag:'Fuel saver',d:'Maruti Suzuki Dzire VXI — a comfortable, smooth and economical sedan with a big boot. Perfect for city travel, airport transfers, weddings and outstation journeys.',f:['Air conditioning','Bluetooth music','Dual airbags','ABS with EBD','Large boot','Excellent fuel efficiency']},
 {id:'hyundai-verna',n:'Hyundai Verna',t:'sedan',c:'#eef0f3',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:4900,o:6300,pl:{d:[2900, 5850, 7500],h:[1900, 3150, 5000]},tag:'Sporty',d:'Stylish, sporty sedan with a refined automatic — arrive anywhere in comfort.',f:['Automatic gearbox','Climate control','Touchscreen infotainment','6 airbags','Cruise control','Rear camera']},
 {id:'honda-city',n:'Honda City',t:'sedan',c:'#7a1f2b',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Manual',p:5100,o:6500,pl:{d:[3050, 6050, 7800],h:[1950, 3250, 5200]},tag:'Comfort',d:'The classic comfortable sedan with generous rear legroom — a favourite for business trips.',f:['Climate control','Touchscreen infotainment','Airbags','ABS with EBD','Rear AC vents','Large boot']},
 {id:'maruti-ertiga',n:'Maruti Ertiga',t:'muv',c:'#6b7380',cat:'MUV',seats:7,bags:2,fuel:'CNG / Petrol',tr:'Manual',p:3900,o:4800,pl:{d:[2900, 4050, 5300],h:[1950, 2150, 3500]},tag:'Family pick',d:'Seven seats, low running cost and an easy drive — the go-to car for family trips.',f:['7 seats','Roof AC vents','Bluetooth music','Dual airbags','ABS with EBD','CNG + Petrol']},
 {id:'kia-carens',n:'Kia Carens',t:'muv',c:'#1d3557',cat:'MUV',seats:7,bags:3,fuel:'Diesel',tr:'Manual',p:4100,o:5200,pl:{d:[3100, 4350, 5700],h:[2050, 2350, 3700]},tag:'7 seater',d:'Modern 7-seater with a feature-rich cabin and strong diesel engine for outstation runs.',f:['7 seats','Touchscreen infotainment','6 airbags','Rear AC vents','Cruise control','Rear camera']},
 {id:'hyundai-creta',n:'Hyundai Creta',t:'suv',c:'#1e6bff',cat:'SUV',seats:5,bags:3,fuel:'Diesel',tr:'Automatic',p:5500,o:6900,pl:{d:[4600, 5950, 7250],h:[2400, 2900, 4200]},tag:'Trending',d:'India’s favourite SUV — commanding view, plush ride and an effortless automatic.',f:['Automatic gearbox','Panoramic sunroof','Climate control','6 airbags','Cruise control','360° camera']},
 {id:'mahindra-thar',n:'Mahindra Thar',t:'jeep',c:'#c0392b',cat:'SUV',seats:4,bags:1,fuel:'Diesel',tr:'Manual',p:9000,o:11000,pl:{d:[5000, 9000, 11000],h:[3500, 4500, 5500]},tag:'Adventure',d:'The icon of adventure — perfect for Nahargarh drives, desert roads and weekend fun.',f:['4x4 drive','Touchscreen infotainment','Dual airbags','ABS with EBD','Off-road tyres','Hill descent control']},
 {id:'mahindra-scorpio-n',n:'Mahindra Scorpio-N',t:'suv',c:'#0b3d91',cat:'SUV',seats:7,bags:2,fuel:'Diesel',tr:'Automatic',p:8999,o:11000,gear:'Automatic',mi:'12–18 km/l',rc:1,pl:{d:[5000, 8999, 11000],h:[3500, 4500, 5500]},tag:'Automatic',d:'Mahindra Scorpio N automatic (white) — big, bold and powerful with seven seats and a smooth diesel automatic. Made for Rajasthan highways, weddings and family trips.',f:['7 seats','Automatic gearbox','Touchscreen infotainment','6 airbags','Cruise control','Rear AC vents']},
 {id:'toyota-innova-crysta',n:'Toyota Innova Crysta',t:'muv',c:'#e9ebee',cat:'MUV',seats:7,bags:4,fuel:'Diesel',tr:'Manual',p:10100,o:12400,pl:{d:[5650, 10100, 12400],h:[3950, 5050, 6200]},tag:'Wedding fav',d:'Unbeatable comfort for long journeys and weddings — the most trusted people mover in India.',f:['7 captain/bench seats','Rear AC vents','Touchscreen infotainment','7 airbags','Cruise control','Huge boot']},
 {id:'mahindra-xuv700',n:'Mahindra XUV700',t:'suv',c:'#141a26',cat:'Luxury',seats:7,bags:3,fuel:'Diesel',tr:'Automatic',p:11200,o:13800,pl:{d:[6250, 11250, 13750],h:[4400, 5650, 6900]},tag:'Premium',d:'Premium tech-loaded SUV with a powerful automatic — luxury feel on every kilometre.',f:['Automatic gearbox','Panoramic sunroof','Dual-zone climate','7 airbags','Adaptive cruise','360° camera']},
 {id:'toyota-fortuner',n:'Toyota Fortuner',t:'suv',c:'#5b6068',cat:'Luxury',seats:7,bags:3,fuel:'Diesel',tr:'Automatic',p:18000,o:22000,pl:{d:[10000, 18000, 22000],h:[7000, 9000, 11000]},tag:'Luxury',d:'The king of SUVs — make a statement at weddings, events and VIP arrivals.',f:['Automatic gearbox','Leather seats','Climate control','7 airbags','4x4 available','Power tailgate']},
 {id:'maruti-alto-k10',n:'Maruti Alto K10',t:'mini',c:'#e23d3d',cat:'Hatchback',seats:5,bags:1,fuel:'Petrol / CNG',tr:'Manual',p:2000,o:2800,pl:{d:[1600, 2000, 3200],h:[1100, 1450, 1950]},tag:'Lowest price',d:'Small, simple and super light on fuel — the cheapest way to get around Jaipur.',f:['Air conditioning','Power steering','Music system','Dual airbags','ABS with EBD','CNG option']},
 {id:'maruti-wagonr',n:'Maruti WagonR',t:'mini',c:'#2f7d5b',cat:'Hatchback',seats:5,bags:2,fuel:'CNG / Petrol',tr:'Manual',p:2200,o:3000,pl:{d:[1750, 2150, 3450],h:[1150, 1550, 2100]},tag:'Budget pick',d:'Tall-boy design with lots of headroom and an easy drive — a smart budget choice.',f:['Air conditioning','Power steering','Touchscreen music','Dual airbags','ABS with EBD','CNG option']},
 {id:'maruti-celerio',n:'Maruti Celerio',t:'hatch',c:'#f0a12a',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol',tr:'Automatic',p:2200,o:3000,pl:{d:[1750, 2150, 3450],h:[1150, 1550, 2100]},tag:'Automatic',d:'Budget automatic hatchback — no clutch, no stress in city traffic.',f:['Automatic (AMT)','Air conditioning','Touchscreen music','Dual airbags','ABS with EBD','Push-button start']},
 {id:'tata-tiago',n:'Tata Tiago',t:'hatch',c:'#2b6cb0',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol / CNG',tr:'Manual',p:2300,o:3300,pl:{d:[1850, 2350, 3750],h:[1250, 1700, 2300]},tag:'Safe pick',d:'Solid, well-built hatchback with a 4-star safety rating and a comfy ride.',f:['Air conditioning','Touchscreen infotainment','Dual airbags','ABS with EBD','Rear parking sensors','CNG option']},
 {id:'hyundai-grand-i10-nios',n:'Hyundai Grand i10 Nios',t:'hatch',c:'#8a2be2',cat:'Hatchback',seats:5,bags:2,fuel:'Petrol / CNG',tr:'Manual',p:2500,o:3500,pl:{d:[2000, 2500, 4000],h:[1350, 1800, 2450]},tag:'Smooth ride',d:'Refined engine, light controls and a premium cabin for its size.',f:['Air conditioning','Touchscreen infotainment','Android Auto / CarPlay','6 airbags','Rear AC vents','Rear camera']},
 {id:'toyota-glanza',n:'Toyota Glanza',t:'hatch',c:'#c8102e',cat:'Hatchback',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:3400,o:4000,pl:{d:[2650, 3700, 5100],h:[2100, 2650, 3200]},tag:'Toyota trust',d:'Spacious premium hatchback with Toyota reliability and an automatic gearbox.',f:['Automatic gearbox','Head-up display','Touchscreen infotainment','6 airbags','360° camera','Cruise control']},
 {id:'hyundai-exter',n:'Hyundai Exter',t:'suv',c:'#6aa84f',cat:'SUV',seats:5,bags:2,fuel:'Petrol / CNG',tr:'Manual',p:2500,o:2900,pl:{d:[2050, 3250, 4500],h:[1250, 1650, 2300]},tag:'Mini SUV',d:'Compact SUV with a high seat, sunroof and an easy-to-drive size.',f:['Electric sunroof','Touchscreen infotainment','6 airbags','Dashcam','Rear camera','CNG option']},
 {id:'tata-punch',n:'Tata Punch',t:'suv',c:'#d4572a',cat:'SUV',seats:5,bags:2,fuel:'Petrol',tr:'Manual',p:2600,o:3000,pl:{d:[2150, 3450, 4750],h:[1300, 1750, 2400]},tag:'5-star safety',d:'Tough little SUV with high ground clearance and top safety — great on any road.',f:['High ground clearance','Touchscreen infotainment','Dual airbags','ABS with EBD','Rear camera','Cruise control']},
 {id:'hyundai-aura',n:'Hyundai Aura',t:'sedan',c:'#9aa3ad',cat:'Sedan',seats:5,bags:3,fuel:'CNG / Petrol',tr:'Manual',p:3500,o:4500,pl:{d:[2100, 4200, 5400],h:[1350, 2250, 3600]},tag:'Fuel saver',d:'Compact sedan with a roomy boot and low running cost on CNG.',f:['CNG + Petrol','Touchscreen infotainment','6 airbags','Rear AC vents','Rear camera','Large boot']},
 {id:'honda-amaze',n:'Honda Amaze',t:'sedan',c:'#4a5568',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:3900,o:5000,pl:{d:[2350, 4650, 6000],h:[1500, 2500, 4000]},tag:'Comfort',d:'Comfortable compact sedan with a smooth automatic — loved by families.',f:['Automatic (CVT)','Climate control','Touchscreen infotainment','6 airbags','Rear AC vents','Rear camera']},
 {id:'maruti-ciaz',n:'Maruti Ciaz',t:'sedan',c:'#7b2d26',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Manual',p:4700,o:6000,pl:{d:[2800, 5600, 7200],h:[1800, 3000, 4800]},tag:'Big cabin',d:'Huge rear legroom and a plush ride — ideal for long trips and business travel.',f:['Climate control','Touchscreen infotainment','Airbags','ABS with EBD','Rear AC vents','Large boot']},
 {id:'skoda-slavia',n:'Skoda Slavia',t:'sedan',c:'#1d4ed8',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:5800,o:7500,pl:{d:[3500, 7000, 9000],h:[2250, 3750, 6000]},tag:'European',d:'Punchy turbo engine and European build quality — a joy on highways.',f:['Automatic gearbox','Electric sunroof','Ventilated seats','6 airbags','Cruise control','Wireless charging']},
 {id:'vw-virtus',n:'Volkswagen Virtus',t:'sedan',c:'#e5e7eb',cat:'Sedan',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:5800,o:7500,pl:{d:[3500, 7000, 9000],h:[2250, 3750, 6000]},tag:'Premium',d:'Solid German sedan with a refined automatic and a premium feel.',f:['Automatic gearbox','Electric sunroof','Digital cockpit','6 airbags','Cruise control','Rear camera']},
 {id:'maruti-fronx',n:'Maruti Fronx',t:'suv',c:'#b45309',cat:'SUV',seats:5,bags:2,fuel:'Petrol',tr:'Manual',p:3000,o:3500,gear:'5-speed manual',mi:'16–22 km/l',rc:1,pl:{d:[2500, 4000, 5500],h:[1500, 2000, 2800]},tag:'2026 model',d:'Maruti Suzuki Fronx Delta Plus (2026) — a stylish crossover with a smooth petrol engine. Perfect for city travel, business trips and outstation journeys.',f:['Manual gearbox','Touchscreen infotainment','Dual airbags','ABS with EBD','Rear parking sensors','Spacious boot']},
 {id:'hyundai-venue',n:'Hyundai Venue',t:'suv',c:'#0f766e',cat:'SUV',seats:5,bags:2,fuel:'Diesel',tr:'Manual',p:4200,o:5200,gear:'6-speed manual',mi:'20–25 km/l',rc:1,pl:{d:[3500, 4500, 5500],h:[1800, 2200, 3200]},tag:'Diesel',d:'Hyundai Venue diesel — a compact SUV with a strong, frugal diesel engine and a comfortable ride. Ideal for Jaipur and long outstation trips.',f:['Manual gearbox','Electric sunroof','Touchscreen infotainment','Dual airbags','Rear camera','Excellent fuel efficiency']},
 {id:'kia-sonet',n:'Kia Sonet',t:'suv',c:'#991b1b',cat:'SUV',seats:5,bags:2,fuel:'Diesel',tr:'Automatic',p:4200,o:5200,pl:{d:[3500, 4500, 5500],h:[1800, 2200, 3200]},tag:'Loaded',d:'Feature-packed compact SUV with a frugal diesel automatic.',f:['Automatic gearbox','Electric sunroof','Ventilated seats','6 airbags','Bose sound system','360° camera']},
 {id:'maruti-brezza',n:'Maruti Brezza',t:'suv',c:'#3f6212',cat:'SUV',seats:5,bags:3,fuel:'Petrol / CNG',tr:'Manual',p:3500,o:4100,pl:{d:[2950, 4750, 6500],h:[1750, 2350, 3300]},tag:'Family SUV',d:'Practical, roomy and reliable — India’s favourite compact SUV for families.',f:['Electric sunroof','Head-up display','Touchscreen infotainment','6 airbags','360° camera','CNG option']},
 {id:'tata-nexon',n:'Tata Nexon',t:'suv',c:'#0e7490',cat:'SUV',seats:5,bags:3,fuel:'Petrol / Diesel',tr:'Manual',p:3500,o:4100,pl:{d:[2950, 4750, 6500],h:[1750, 2350, 3300]},tag:'5-star safety',d:'Strong, safe and stylish SUV with a smooth ride over Rajasthan roads.',f:['Electric sunroof','Touchscreen infotainment','6 airbags','360° camera','Ventilated seats','Cruise control']},
 {id:'mahindra-xuv-3xo',n:'Mahindra XUV 3XO',t:'suv',c:'#4f46e5',cat:'SUV',seats:5,bags:2,fuel:'Petrol',tr:'Automatic',p:3700,o:4300,pl:{d:[3050, 4900, 6750],h:[1850, 2450, 3450]},tag:'Panoramic roof',d:'Powerful compact SUV with a panoramic sunroof and loads of tech.',f:['Automatic gearbox','Panoramic sunroof','Dual-zone climate','6 airbags','360° camera','Harman sound system']},
 {id:'toyota-hyryder',n:'Toyota Urban Cruiser Hyryder',t:'suv',c:'#334155',cat:'SUV',seats:5,bags:3,fuel:'Strong Hybrid',tr:'Automatic',p:5400,o:6700,pl:{d:[4500, 5750, 7050],h:[2300, 2800, 4100]},tag:'Hybrid',d:'Strong-hybrid SUV with amazing mileage and a silent, smooth drive.',f:['Strong hybrid','Automatic gearbox','Panoramic sunroof','6 airbags','360° camera','Ventilated seats']},
 {id:'maruti-grand-vitara',n:'Maruti Grand Vitara',t:'suv',c:'#57534e',cat:'SUV',seats:5,bags:3,fuel:'Hybrid / Petrol',tr:'Automatic',p:5400,o:6700,pl:{d:[4500, 5750, 7050],h:[2300, 2800, 4100]},tag:'Hybrid',d:'Comfortable mid-size SUV with hybrid efficiency for long road trips.',f:['Hybrid option','Automatic gearbox','Panoramic sunroof','6 airbags','360° camera','Ventilated seats']},
 {id:'kia-seltos',n:'Kia Seltos',t:'suv',c:'#f8fafc',cat:'SUV',seats:5,bags:3,fuel:'Diesel',tr:'Automatic',p:5500,o:6900,pl:{d:[4600, 5950, 7250],h:[2400, 2900, 4200]},tag:'Bestseller',d:'Premium mid-size SUV with a powerful diesel and a rich, comfortable cabin.',f:['Automatic gearbox','Panoramic sunroof','Ventilated seats','6 airbags','Bose sound system','360° camera']},
 {id:'mg-hector',n:'MG Hector',t:'suv',c:'#1f2937',cat:'SUV',seats:5,bags:4,fuel:'Petrol',tr:'Automatic',p:6700,o:8300,pl:{d:[5600, 7200, 8800],h:[2900, 3500, 5100]},tag:'Huge screen',d:'Big, spacious SUV with a giant touchscreen and a calm automatic.',f:['Automatic gearbox','Panoramic sunroof','14-inch touchscreen','6 airbags','360° camera','Ventilated seats']},
 {id:'tata-harrier',n:'Tata Harrier',t:'suv',c:'#9a3412',cat:'SUV',seats:5,bags:4,fuel:'Diesel',tr:'Automatic',p:7200,o:8900,pl:{d:[6000, 7750, 9450],h:[3100, 3800, 5500]},tag:'Bold',d:'Muscular 5-seat SUV with a strong diesel — dominates the highway.',f:['Automatic gearbox','Panoramic sunroof','JBL sound system','7 airbags','360° camera','Ventilated seats']},
 {id:'tata-safari',n:'Tata Safari',t:'muv',c:'#14532d',cat:'SUV',seats:7,bags:3,fuel:'Diesel',tr:'Automatic',p:10600,o:12900,pl:{d:[5900, 10550, 12950],h:[4100, 5300, 6450]},tag:'7 seater',d:'Big 7-seat SUV with captain-chair comfort — made for family road trips.',f:['7 seats','Automatic gearbox','Panoramic sunroof','7 airbags','360° camera','Ventilated seats']},
 {id:'hyundai-alcazar',n:'Hyundai Alcazar',t:'muv',c:'#475569',cat:'SUV',seats:7,bags:3,fuel:'Diesel',tr:'Automatic',p:9700,o:11800,pl:{d:[5400, 9650, 11850],h:[3750, 4850, 5900]},tag:'Captain seats',d:'Premium 6/7-seat SUV with a smooth diesel automatic and lots of comfort.',f:['7 seats','Automatic gearbox','Panoramic sunroof','6 airbags','360° camera','Ventilated seats']},
 {id:'maruti-xl6',n:'Maruti XL6',t:'muv',c:'#7f1d1d',cat:'MUV',seats:6,bags:2,fuel:'Petrol',tr:'Automatic',p:4600,o:5700,pl:{d:[3400, 4800, 6250],h:[2300, 2550, 4100]},tag:'Captain seats',d:'Premium 6-seater with captain chairs in the middle row — relaxed long trips.',f:['6 captain seats','Automatic gearbox','Ventilated seats','6 airbags','360° camera','Rear AC vents']},
 {id:'toyota-rumion',n:'Toyota Rumion',t:'muv',c:'#a3a3a3',cat:'MUV',seats:7,bags:2,fuel:'Petrol + CNG',tr:'Manual',p:4000,o:5000,gear:'5-speed manual',mi:'16–22 km/l',rc:1,pl:{d:[3000, 4199, 5500],h:[2000, 2250, 3600]},tag:'Budget 7 seater',d:'Toyota Rumion — an affordable 7-seater with Toyota trust and low running cost on petrol and CNG. Perfect for family outings, weddings and outstation journeys.',f:['7 seats','Roof AC vents','Touchscreen infotainment','Airbags','ABS with EBD','CNG option']},
 {id:'mahindra-bolero',n:'Mahindra Bolero',t:'box',c:'#f5f5f4',cat:'MUV',seats:7,bags:2,fuel:'Diesel',tr:'Manual',p:3900,o:4800,pl:{d:[2900, 4050, 5300],h:[1950, 2150, 3500]},tag:'Village to city',d:'Rugged and reliable — goes anywhere, from city roads to village tracks.',f:['7 seats','Tough body','Power steering','Air conditioning','Dual airbags','ABS']},
 {id:'mahindra-bolero-neo',n:'Mahindra Bolero Neo',t:'box',c:'#1e3a8a',cat:'MUV',seats:7,bags:2,fuel:'Diesel',tr:'Manual',p:4100,o:5200,pl:{d:[3100, 4350, 5700],h:[2050, 2350, 3700]},tag:'Rugged',d:'Modern take on the tough Bolero with more comfort and features.',f:['7 seats','Touchscreen music','Dual airbags','ABS with EBD','Rear parking sensors','Cruise control']},
 {id:'toyota-innova-hycross',n:'Toyota Innova Hycross',t:'muv',c:'#cbd5e1',cat:'MUV',seats:7,bags:4,fuel:'Strong Hybrid',tr:'Automatic',p:12400,o:15100,pl:{d:[6900, 12350, 15150],h:[4800, 6200, 7550]},tag:'New Innova',d:'The new-age Innova with hybrid power, a panoramic roof and lounge-like seats.',f:['7 seats','Strong hybrid','Automatic gearbox','Panoramic sunroof','6 airbags','Ottoman seats']},
 {id:'toyota-camry',n:'Toyota Camry',t:'sedan',c:'#111827',cat:'Luxury',seats:5,bags:3,fuel:'Hybrid',tr:'Automatic',p:20300,o:24800,pl:{d:[11250, 20250, 24750],h:[7900, 10150, 12400]},tag:'Executive',d:'Silent hybrid luxury sedan — perfect for VIP pick-ups and business guests.',f:['Hybrid','Automatic gearbox','Leather seats','Reclining rear seats','9 airbags','JBL sound system']},
 {id:'mercedes-e-class',n:'Mercedes-Benz E-Class',t:'sedan',c:'#0b0f19',cat:'Luxury',seats:5,bags:3,fuel:'Diesel',tr:'Automatic',p:33800,o:41300,pl:{d:[18750, 33750, 41250],h:[13150, 16900, 20650]},tag:'Wedding star',d:'The ultimate wedding and VIP car — arrive like royalty in the Pink City.',f:['Automatic gearbox','Leather seats','Panoramic sunroof','Ambient lighting','Burmester sound','Rear sunblinds']},
 {id:'bmw-5-series',n:'BMW 5 Series',t:'sedan',c:'#1e40af',cat:'Luxury',seats:5,bags:3,fuel:'Petrol',tr:'Automatic',p:33800,o:41300,pl:{d:[18750, 33750, 41250],h:[13150, 16900, 20650]},tag:'Luxury',d:'Sporty luxury sedan with a plush long-wheelbase rear seat.',f:['Automatic gearbox','Leather seats','Panoramic sunroof','Ambient lighting','Gesture control','Rear entertainment']},
];
const CATS=['All','Hatchback','Sedan','SUV','MUV','Luxury'];
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Number(n).toLocaleString('en-IN');
const store={get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const byId=id=>CARS.find(c=>c.id===id);
const WM={
 'maruti-swift':['Suzuki SWIFT HYBRID MZ 2WD (5AA-ZCEDS-VBZB-ZN).jpg'],
 'hyundai-i20':['2020 Hyundai i20 1.5 Asta (O) Diesel (India) front view.png'],
 'maruti-baleno':['2022 Maruti Suzuki Baleno Alpha (India) front view.jpg','Toyota Glanza.jpg','2022 Maruti Suzuki Baleno Alpha (India) rear view.jpg'],
 'maruti-dzire':['Suzuki Dzire II 1.2 GLX Hybrid Magma Gray Metallic 01.jpg','Suzuki Dzire II 1.2 GLX Hybrid Magma Gray Metallic 02.jpg'],
 'hyundai-verna':['Hyundai Accent 1.5 MPI Smart+ (VI) – f 08032025.jpg','Hyundai Accent 1.5 MPI Smart+ (VI) – h 08032025.jpg'],
 'honda-city':['Honda City 1.5 S 2022.jpg'],
 'maruti-ertiga':['2019 Suzuki Ertiga GL (front), Central Surabaya (cropped).jpg','Suzuki Ertiga 1.5 GL 2022.jpg'],
 'kia-carens':['2022 Kia Carens 1.4 Luxury Plus (India) front view.png','2022 Kia Carens 1.4 Luxury Plus (India) rear view.png'],
 'hyundai-creta':['Hyundai Creta Electric SU2 EV PE (1).jpg'],
 'mahindra-thar':['Mahindra Thar Photoshoot At Perupalem Beach (West Godavari District,AP,India ) Djdavid.jpg','Mahindra Thar SUV in "Red Rage" color at Ashiana Brahmanda, East Singbhum India (Ank Kumar, Infosys limited) 03.jpg'],
 'mahindra-scorpio-n':['2024 Mahindra Scorpio Z8L front.jpg','2024 Mahindra Scorpio Z8L rear.jpg'],
 'toyota-innova-crysta':['2021 Toyota Kijang Innova 2.0 Venturer (Indonesia) front view 02.jpg','2021 Toyota Kijang Innova 2.0 V Luxury (front), Citraland, West Surabaya.jpg'],
 'mahindra-xuv700':['2021 Mahindra XUV700 2.2 AX7 (India) front view.png','2021 Mahindra XUV700 2.2 AX7 (India) rear view.png'],
 'toyota-fortuner':['Toyota Fortuner (AN160) Front.jpg'],
 'toyota-glanza':['Toyota Glanza.jpg'],
 'toyota-rumion':['The Right Front Three Quarter image of the Toyota Rumion (cropped).jpg']
};
const wmName=f=>encodeURIComponent(f.replace(/ /g,'_'));
const wmURL=f=>'https://commons.wikimedia.org/wiki/Special:FilePath/'+wmName(f)+'?width=960';
const wmPage=f=>'https://commons.wikimedia.org/wiki/File:'+wmName(f);
/* ---------- real photos ----------
   Order for every picture: 1) your own file in images/ (cars: images/<car-id>.jpg, places: images/places/<place-id>.jpg)
   2) the lead photo of the matching Wikipedia article (free licence, credited on credits.html)  3) extra Wikimedia Commons photos.
   If none can load (e.g. offline), a plain coloured box with the name is shown. */
const WIKI={'maruti-swift':'Suzuki Swift','hyundai-i20':'Hyundai i20','maruti-baleno':'Suzuki Baleno (2015)','maruti-dzire':'Suzuki Dzire','hyundai-verna':'Hyundai Verna','honda-city':'Honda City','maruti-ertiga':'Suzuki Ertiga','kia-carens':'Kia Carens','hyundai-creta':'Hyundai Creta','mahindra-thar':'Mahindra Thar','mahindra-scorpio-n':'Mahindra Scorpio N','toyota-innova-crysta':'Toyota Innova','mahindra-xuv700':'Mahindra XUV700','toyota-fortuner':'Toyota Fortuner',
 'maruti-alto-k10':'Maruti Suzuki Alto','maruti-wagonr':'Maruti Suzuki Wagon R','maruti-celerio':'Suzuki Celerio','tata-tiago':'Tata Tiago','hyundai-grand-i10-nios':'Hyundai Grand i10 Nios','toyota-glanza':'Toyota Glanza','hyundai-exter':'Hyundai Exter','tata-punch':'Tata Punch','hyundai-aura':'Hyundai Aura','honda-amaze':'Honda Amaze','maruti-ciaz':'Suzuki Ciaz','skoda-slavia':'Škoda Slavia','vw-virtus':'Volkswagen Virtus','maruti-fronx':'Suzuki Fronx','hyundai-venue':'Hyundai Venue','kia-sonet':'Kia Sonet','maruti-brezza':'Suzuki Brezza','tata-nexon':'Tata Nexon','mahindra-xuv-3xo':'Mahindra XUV 3XO','toyota-hyryder':'Toyota Urban Cruiser Hyryder','maruti-grand-vitara':'Suzuki Grand Vitara','kia-seltos':'Kia Seltos','mg-hector':'MG Hector','tata-harrier':'Tata Harrier','tata-safari':'Tata Safari','hyundai-alcazar':'Hyundai Alcazar','maruti-xl6':'Suzuki XL6','toyota-rumion':'Toyota Rumion','mahindra-bolero':'Mahindra Bolero','mahindra-bolero-neo':'Mahindra Bolero Neo','toyota-innova-hycross':'Toyota Innova Hycross','toyota-camry':'Toyota Camry','mercedes-e-class':'Mercedes-Benz E-Class','bmw-5-series':'BMW 5 Series'};
const PLACES={jaipur:'Jaipur','amer':'Amer Fort','old-city':'Hawa Mahal','nahargarh':'Nahargarh Fort','khatu-shyam':'Khatu Shyam Temple','pushkar':'Pushkar Lake','ranthambore':'Ranthambore National Park','salasar':'Salasar Balaji Temple','agra':'Taj Mahal','delhi':'India Gate','chittorgarh':'Chittor Fort','jodhpur':'Mehrangarh','udaipur':'Lake Pichola','mount-abu':'Nakki Lake','jaisalmer':'Jaisalmer Fort','city-palace':'City Palace, Jaipur','desert':'Thar Desert'};
const keyTitle=k=>{const [t,id]=k.split(':');return t==='car'?WIKI[id]:PLACES[id]};
function probe(u){return new Promise(r=>{const im=new Image();im.onload=()=>r(im.naturalWidth>40);im.onerror=()=>r(false);im.src=u})}
async function wikiLoad(){
 const titles=[...new Set([...Object.values(WIKI),...Object.values(PLACES)])];
 const cache=store.get('speed_wiki_v3',null);
 if(cache&&Date.now()-cache.t<3*864e5&&titles.every(t=>t in cache.m))return cache.m;
 const m={};let ok=false;
 for(let i=0;i<titles.length;i+=45){const part=titles.slice(i,i+45);
  try{const r=await fetch('https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail%7Cname&pithumbsize=1100&pilimit=50&titles='+encodeURIComponent(part.join('|')));
   const j=await r.json(),q=j.query||{},fwd={},byT={};ok=true;
   (q.normalized||[]).forEach(n=>fwd[n.from]=n.to);(q.redirects||[]).forEach(n=>fwd[n.from]=n.to);
   Object.values(q.pages||{}).forEach(p=>{if(p.thumbnail)byT[p.title]={s:p.thumbnail.source,f:p.pageimage}});
   part.forEach(t=>{let x=t,g=0;while(fwd[x]&&g++<4)x=fwd[x];m[t]=byT[x]||null});
  }catch(e){}
 }
 if(ok)store.set('speed_wiki_v3',{t:Date.now(),m});
 return m;
}
let WP=null;const RES={};
function resolve(k){
 if(RES[k])return RES[k];
 return RES[k]=(async()=>{
  const [t,id]=k.split(':');
  const local=`${B}images/${t==='car'?'':'places/'}${id}.jpg`;
  if(await probe(local))return{s:local};
  WP=WP||wikiLoad();const m=await WP,w=m[keyTitle(k)];
  if(w&&await probe(w.s))return w;
  if(t==='car')for(const f of (WM[id]||[])){const u=wmURL(f);if(await probe(u))return{s:u,f}}
  return null})();
}
const ph=(k,label,cls)=>`<div class="pimg ${cls||''}" data-photo="${k}" data-alt="${esc(label)}"><span>${esc(label)}</span></div>`;
function fill(root){(root||document).querySelectorAll('[data-photo]:not([data-f])').forEach(el=>{el.dataset.f=1;resolve(el.dataset.photo).then(r=>{if(!r)return;
 const im=new Image();im.alt=el.dataset.alt||'';im.decoding='async';im.onload=()=>{el.classList.add('has');im.classList.add('on')};im.src=r.s;el.appendChild(im)})})}
const fileLink=f=>'https://en.wikipedia.org/wiki/File:'+wmName(f);


/* ---------- car photo set (lead photo + more photos from the car's Wikipedia article) ---------- */
async function carPhotos(c){
 const out=[],seen=new Set(),add=p=>{const k=p.f?wmName(p.f).toLowerCase():p.s;if(seen.has(k))return;seen.add(k);out.push(p)};
 const r=await resolve('car:'+c.id);if(r)add(r);
 try{
  const u='https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&generator=images&gimlimit=80&prop=imageinfo&iiprop=url%7Csize%7Cmime&iiurlwidth=1200&titles='+encodeURIComponent(WIKI[c.id]);
  const j=await (await fetch(u)).json();
  Object.values((j.query||{}).pages||{}).filter(p=>p.imageinfo&&/jpe?g|png|webp/.test(p.imageinfo[0].mime||'')&&p.imageinfo[0].width>=640&&!/logo|icon|emblem|badge|map|flag|chart|diagram|crash|ncap|engine|wordmark|commons|wiki|signature|graph/i.test(p.title))
  .map(p=>{const f=p.title.replace(/^File:/,''),y=+((f.match(/(?:19|20)\d\d/)||[0])[0]);let sc=0;if(/india/i.test(f))sc+=3;if(y>=2020)sc+=2;else if(y>=2016)sc+=1;else if(y&&y<2012)sc-=3;if(/interior|dashboard|cabin|seats?\b|boot|trunk/i.test(f))sc-=1;if(/rear/i.test(f))sc-=.5;return{s:p.imageinfo[0].thumburl||p.imageinfo[0].url,f,sc}})
  .sort((a,b)=>b.sc-a.sc).forEach(p=>{if(out.length<5)add(p)});
 }catch(e){}
 for(const f of (WM[c.id]||[])){if(out.length>=5)break;const u=wmURL(f);if(seen.has(wmName(f).toLowerCase()))continue;if(await probe(u))add({s:u,f})}
 return out;
}
/* ---------- full-screen photo viewer ---------- */
function lightbox(list,start,alt){
 let lb=$('#lb');
 if(!lb){document.body.insertAdjacentHTML('beforeend',`<div id="lb" class="lb" role="dialog" aria-modal="true" aria-label="Car photos"><button class="lbx" aria-label="Close">×</button><button class="lbp" aria-label="Previous photo">‹</button><div class="lbs"></div><button class="lbn" aria-label="Next photo">›</button><div class="lbc"></div></div>`);lb=$('#lb');
  const s=lb.querySelector('.lbs'),upd=()=>{const i=Math.round(s.scrollLeft/s.clientWidth);lb.querySelector('.lbc').textContent=`${i+1} / ${s.children.length}`};
  const close=()=>{lb.classList.remove('on');document.body.style.overflow=''};
  s.addEventListener('scroll',upd,{passive:true});lb._upd=upd;
  lb.querySelector('.lbx').addEventListener('click',close);
  lb.querySelector('.lbp').addEventListener('click',()=>s.scrollBy({left:-s.clientWidth,behavior:'smooth'}));
  lb.querySelector('.lbn').addEventListener('click',()=>s.scrollBy({left:s.clientWidth,behavior:'smooth'}));
  lb.addEventListener('click',e=>{if(e.target.classList.contains('lbslide'))close()});
  document.addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')s.scrollBy({left:-s.clientWidth,behavior:'smooth'});if(e.key==='ArrowRight')s.scrollBy({left:s.clientWidth,behavior:'smooth'})});
 }
 const s=lb.querySelector('.lbs');s.innerHTML=list.map((p,i)=>`<div class="lbslide"><img src="${p.s}" alt="${esc(alt)} photo ${i+1}"></div>`).join('');
 lb.classList.toggle('one',list.length<2);lb.classList.add('on');document.body.style.overflow='hidden';
 requestAnimationFrame(()=>{s.scrollLeft=s.clientWidth*start;lb._upd();lb.querySelector('.lbx').focus()});
}

/* ---------- helpers ---------- */
const pad=n=>String(n).padStart(2,'0');
const dLocal=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dtLocal=d=>`${dLocal(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const fmt=d=>d.toLocaleString('en-IN',{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
let wish=store.get('speed_wish',[]), bookings=store.get('speed_bookings',[]);
function toast(t){const e=$('#toast');if(!e)return;e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2400)}
function badge(){const n=wish.length+bookings.length;$$('.wCount').forEach(e=>{e.textContent=n;e.classList.toggle('on',n>0)})}
const I={seat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="7" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/></svg>',fuel:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18M3 22h12M15 10h2a2 2 0 0 1 2 2v6a2 2 0 0 0 4 0V9l-3-3"/><path d="M6 6h6v4H6z"/></svg>',gear:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="12" cy="19" r="2"/><path d="M6 7v10M18 7v5H6M12 12v5"/></svg>',heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7"/></svg>'};
const url=c=>`${B}cars/${c.id}.html`;
const WA_ICON='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5l-.8-.3zM12 2a10 10 0 0 0-8.6 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2z"/></svg>';
/* one-tap WhatsApp booking message for a car (customer → owner) */
function waCar(c,o){o=o||{};const L=[`🚗 *Car Booking — Speed Self Drive*`,``,`Hello! I want to book this car:`,``,`🚘 Car: ${c.n} (${c.seats} seater, ${c.tr})`,`💰 Rent: ${o.plan||'from '+inr(c.pl.d[0])+' / 24 hrs'}`];
 if(o.from&&o.to)L.push(`📅 Dates: ${o.from} to ${o.to}${o.days?` (${o.days})`:''}`);else L.push(`📅 Dates: please share availability`);
 if(o.dr!==undefined)L.push(`🧑‍✈️ ${o.dr?'With driver':'Self-drive'}`);if(o.total)L.push(`💵 Estimated total: ${inr(o.total)} + GST`);
 L.push(``,`Please confirm. Thank you!`);return `https://wa.me/${OWNER}?text=${encodeURIComponent(L.join('\n'))}`}
function card(c){return `<article class="card rv">
 <div class="ph"><a href="${url(c)}" class="pl" aria-label="${c.n} details">${ph('car:'+c.id,c.n)}</a>
 <span class="tag">${c.tag}</span><span class="seatb">${I.seat}${c.seats} Seater</span><span class="off">${Math.round((1-c.p/c.o)*100)}% off</span>
 <button class="heart ${wish.includes(c.id)?'on':''}" data-w="${c.id}" aria-label="Save ${c.n}">${I.heart}</button></div>
 <div class="cb"><div><h3><a href="${url(c)}">${c.n}</a></h3><div class="cat">${c.seats} Seater · ${c.cat} · ${c.tr}</div></div>
 <div class="specs"><span>${I.seat}${c.seats} seats</span><span>${I.fuel}${c.fuel}</span><span>${I.gear}${c.tr}</span></div>
 <div class="pr"><b>${inr(c.p)}</b><small>/24 hrs</small><s>${inr(c.o)}</s></div><div class="p12">12 hrs from <b>${inr(c.pl.h[0])}</b></div>
 <div class="acts"><a class="btn bl" href="${url(c)}">Details</a><a class="btn bo" href="${B}booking.html#${c.id}">Book now</a><a class="btn bg wab" href="${waCar(c)}" aria-label="Book ${c.n} on WhatsApp" title="Book on WhatsApp">${WA_ICON}</a></div></div></article>`}
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function reveal(){$$('.rv:not(.in)').forEach(el=>io.observe(el))}

/* ---------- shared UI ---------- */
document.addEventListener('click',e=>{
 const w=e.target.closest('[data-w]');if(w){e.preventDefault();const id=w.dataset.w;wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];store.set('speed_wish',wish);$$(`[data-w="${id}"]`).forEach(b=>b.classList.toggle('on',wish.includes(id)));toast(wish.includes(id)?'Saved to your list ♥':'Removed from saved');badge();if(PAGE==='saved')savedPage()}
 if(e.target.closest('[data-menu]')){$('#drawer').classList.add('on');document.body.style.overflow='hidden'}
 if(e.target.closest('[data-close]')){$('#drawer').classList.remove('on');document.body.style.overflow=''}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#drawer')){$('#drawer').classList.remove('on');document.body.style.overflow=''}});
const yr=$('#yr');if(yr)yr.textContent=new Date().getFullYear();
const mqIn=$('#mqIn');if(mqIn){const m=['5.0 ★ on Google','No hidden charges','Doorstep delivery','Jaipur Airport T2 pick-up','Clean & sanitised cars','Self-drive & chauffeur','Weddings · Outstation · Local','Open 24 hours'];mqIn.innerHTML=[...m,...m].map(t=>`<span>${t}</span>`).join('')}
$$('[data-cars]').forEach(el=>{el.innerHTML=el.dataset.cars.split(',').map(id=>byId(id)).filter(Boolean).map(card).join('')});
badge();

/* ---------- auto slider ---------- */
$$('.slider').forEach(sl=>{
 const tr=sl.querySelector('.slides'),n=tr.children.length,dots=sl.querySelector('.sdots');let i=0,hold=false;
 dots.innerHTML=Array.from({length:n},(_,j)=>`<button aria-label="Slide ${j+1}" class="${j?'':'on'}" data-s="${j}"></button>`).join('');
 const go=j=>{i=(j+n)%n;tr.scrollTo({left:tr.clientWidth*i,behavior:'smooth'})};
 const syncS=()=>{i=Math.round(tr.scrollLeft/tr.clientWidth);dots.querySelectorAll('button').forEach((d,j)=>d.classList.toggle('on',j===i));[...tr.children].forEach((s,j)=>s.classList.toggle('cur',j===i))};
 tr.addEventListener('scroll',syncS,{passive:true});syncS();
 dots.addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(b)go(+b.dataset.s)});
 sl.querySelector('.sprev').addEventListener('click',()=>go(i-1));sl.querySelector('.snext').addEventListener('click',()=>go(i+1));
 sl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1)});
 ['mouseenter','touchstart','focusin'].forEach(ev=>sl.addEventListener(ev,()=>hold=true,{passive:true}));
 ['mouseleave','touchend','focusout'].forEach(ev=>sl.addEventListener(ev,()=>{setTimeout(()=>hold=false,2500)},{passive:true}));
 if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{if(!hold&&!document.hidden)go(i+1)},4500);
});

/* ---------- home ---------- */
if(PAGE==='home'){
 const words=['Explore Jaipur in style.','Pick up at Airport Terminal 2.','12-hour plans from ₹'+Math.min(...CARS.map(c=>c.pl.h[0])).toLocaleString('en-IN')+'.','48 cars from Alto to Mercedes.','Rated 5.0 on Google.','Support that never sleeps — 24/7.'];
 let wi=0,ci=0,del=false;const t=$('#typed');
 (function type(){const w=words[wi];ci+=del?-1:1;t.textContent=w.slice(0,ci);let d=del?35:70;if(!del&&ci===w.length){del=true;d=1700}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300}setTimeout(type,d)})();
 const now=new Date(),a=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),b=new Date(now.getFullYear(),now.getMonth(),now.getDate()+2);
 $('#fFrom').value=dLocal(a);$('#fFrom').min=dLocal(now);$('#fTo').value=dLocal(b);$('#fTo').min=dLocal(a);
 /* fix: return date can never be before the pick-up date */
 $('#fFrom').addEventListener('change',()=>{const f=$('#fFrom').value;if(!f)return;const n=new Date(f+'T00:00');n.setDate(n.getDate()+1);$('#fTo').min=f;if(!$('#fTo').value||$('#fTo').value<=f)$('#fTo').value=dLocal(n)});
 $('#finder').addEventListener('submit',e=>{e.preventDefault();if($('#fTo').value<$('#fFrom').value){toast('Return date must be after pick-up date');$('#fTo').focus();return}store.set('speed_pre',{from:$('#fFrom').value,to:$('#fTo').value});const c=$('#fType').value;location.href=`cars.html${c==='All'?'':'#'+c.toLowerCase()}`});
}

/* ---------- cars list ---------- */
if(PAGE==='cars'){
 let cat='All',q='',sort='pop',seat=0,auto=false,lim=12;
 const fromHash=()=>{const h=location.hash.slice(1).toLowerCase();cat=CATS.find(c=>c.toLowerCase()===h)||'All'};
 const chips=()=>{$('#chips').innerHTML=CATS.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c==='All'?'All cars':c}</button>`).join('')};
 const render=()=>{let L=CARS.filter(c=>(cat==='All'||c.cat===cat)&&(c.n+' '+c.cat+' '+c.fuel).toLowerCase().includes(q)&&c.seats>=seat&&(!auto||c.tr==='Automatic'));
  if(sort==='lo')L.sort((a,b)=>a.p-b.p);if(sort==='hi')L.sort((a,b)=>b.p-a.p);if(sort==='seat')L.sort((a,b)=>b.seats-a.seats);
  $('#count').textContent=`${L.length} car${L.length===1?'':'s'} available`;
  $('#grid').innerHTML=L.length?L.slice(0,lim).map(card).join(''):`<div class="empty">No cars match your filters. <button class="btn bl" id="reset" style="margin-top:12px">Clear filters</button></div>`;
  $('#more').hidden=L.length<=lim;$('#more').textContent=`Show more cars (${Math.max(0,L.length-lim)} more)`;fill();reveal()};
 const re=()=>{lim=12;render()};
 fromHash();chips();render();
 window.addEventListener('hashchange',()=>{fromHash();chips();re()});
 $('#more').addEventListener('click',()=>{lim+=12;render()});
 $('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;cat=b.dataset.c;chips();re()});
 $('#q').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();re()});
 $('#sort').addEventListener('change',e=>{sort=e.target.value;re()});
 $('#seat').addEventListener('change',e=>{seat=+e.target.value;re()});
 $('#auto').addEventListener('change',e=>{auto=e.target.checked;re()});
 document.addEventListener('click',e=>{if(e.target.closest('#reset')){cat='All';q='';seat=0;auto=false;$('#q').value='';$('#seat').value='0';$('#auto').checked=false;chips();re()}});
}

/* ---------- car detail ---------- */
if(PAGE==='car'){
 const c=byId(document.body.dataset.car),gal=$('#gal');
 gal.innerHTML=`<div>${ph('car:'+c.id,c.n)}</div>`;
 let cur=[];
 const draw=list=>{cur=list;gal.innerHTML=list.map((p,i)=>`<div class="pimg has zoomable" data-i="${i}"><img class="on" src="${p.s}" alt="${esc(c.n)} photo ${i+1}"></div>`).join('');
  $('#galDots').innerHTML=list.length>1?list.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join(''):'';
  $('#thumbs').style.gridTemplateColumns=`repeat(${Math.max(list.length,3)},1fr)`;
  $('#thumbs').innerHTML=list.length>1?list.map((p,i)=>`<button class="${i?'':'on'}" data-t="${i}" aria-label="Photo ${i+1}"><img src="${p.s}" alt=""></button>`).join(''):'';
  $('#gcount').textContent=`1 / ${list.length}`;$('#gcount').hidden=false;gal.scrollLeft=0};
 carPhotos(c).then(list=>{if(list.length)draw(list)});
 gal.addEventListener('click',e=>{const d=e.target.closest('[data-i]');if(d&&cur.length)lightbox(cur,+d.dataset.i,c.n)});
 const sync=()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);$$('#thumbs button').forEach((b,j)=>b.classList.toggle('on',j===i));$$('#galDots i').forEach((b,j)=>b.classList.toggle('on',j===i));if(cur.length)$('#gcount').textContent=`${i+1} / ${cur.length}`};
 gal.addEventListener('scroll',sync,{passive:true});
 $('#thumbs').addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b)gal.scrollTo({left:gal.clientWidth*+b.dataset.t,behavior:'smooth'})});
 $('#prev').addEventListener('click',()=>gal.scrollBy({left:-gal.clientWidth,behavior:'smooth'}));
 $('#next').addEventListener('click',()=>gal.scrollBy({left:gal.clientWidth,behavior:'smooth'}));
 const now=new Date(),pre=store.get('speed_pre',{}),a=pre.from||dLocal(new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)),b=pre.to||dLocal(new Date(now.getFullYear(),now.getMonth(),now.getDate()+2));
 $('#cFrom').min=dLocal(now);$('#cFrom').value=a<dLocal(now)?dLocal(now):a;$('#cTo').value=b>$('#cFrom').value?b:dLocal(new Date(new Date($('#cFrom').value+'T00:00').getTime()+864e5));$('#cTo').min=$('#cFrom').value;
 /* keep return date after pick-up date */
 $('#cFrom').addEventListener('change',()=>{const f=$('#cFrom').value;if(!f)return;$('#cTo').min=f;if($('#cTo').value<=f){const n=new Date(f+'T00:00');n.setDate(n.getDate()+1);$('#cTo').value=dLocal(n)}calc()});
 let plan=/^[dh][012]$/.test(pre.plan||'')?pre.plan:'d0';
 const cards=()=>{const m=plan[0];$('#pcards').innerHTML=PLAN.map((p,i)=>`<label class="pcard ${plan===m+i?'on':''}"><input type="radio" name="plan" value="${m+i}" ${plan===m+i?'checked':''}><b>${p}</b><span class="pp">${inr(c.pl[m][i])}</span><small>${KM[m][i]} km · ${PLEN[m]}</small></label>`).join('');
  $('#pm24').checked=m==='d';$('#pm12').checked=m==='h';$('#cToWrap').hidden=m==='h'};
 const calc=()=>{const m=plan[0],days=Math.max(1,Math.round((new Date($('#cTo').value)-new Date($('#cFrom').value))/86400000)||1),hours=m==='d'?days*24:12,dr=$('#cd1').checked,q=quote(c,plan,hours,dr);
  $('#cBill').innerHTML=`<div><span>${q.name} (${q.km} km)</span><span></span></div><div><span>${inr(q.price)} × ${q.n} × ${q.unit}</span><span>${inr(q.rent)}</span></div>${dr?`<div><span>Driver × ${q.drvDays} day${q.drvDays>1?'s':''}</span><span>${inr(q.drv)}</span></div>`:''}<div class="t"><span>Total</span><span>${inr(q.total)}</span></div><div><span class="small">GST extra · fuel &amp; toll not included</span><span></span></div>`;
  store.set('speed_pre',{from:$('#cFrom').value,to:$('#cTo').value,dr,plan});
  const dd=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short'});
  const wl=$('#waCar');if(wl)wl.href=waCar(c,{from:dd($('#cFrom').value),to:m==='d'?dd($('#cTo').value):'12 hours',days:m==='d'?`${q.n} × 24 hrs`:'',dr,total:q.total,plan:`${q.name} — ${inr(q.price)} (${KM[m][q.i]} km per ${q.unit})`})};
 $('#pcards').addEventListener('change',e=>{if(e.target.name==='plan'){plan=e.target.value;cards();calc()}});
 $('#pm24').addEventListener('change',()=>{plan='d'+plan[1];cards();calc()});
 $('#pm12').addEventListener('change',()=>{plan='h'+plan[1];cards();calc()});
 ['cFrom','cTo','cd0','cd1'].forEach(i=>$('#'+i).addEventListener('input',calc));cards();calc();
 const sim=CARS.filter(x=>x.id!==c.id&&x.cat===c.cat).sort((a,b)=>Math.abs(a.p-c.p)-Math.abs(b.p-c.p)).slice(0,4);
 $('#similar').innerHTML=sim.map(card).join('');
}

/* ---------- booking ---------- */
function bookingPage(){
 const now=new Date(),pre=store.get('speed_pre',{});
 const a=pre.from?new Date(pre.from+'T10:00'):new Date(now.getFullYear(),now.getMonth(),now.getDate()+1,10),b=pre.to?new Date(pre.to+'T10:00'):new Date(a.getTime()+86400000);
 const sel=byId(location.hash.slice(1))?location.hash.slice(1):'maruti-swift';
 $('#bCar').innerHTML=CATS.slice(1).map(g=>`<optgroup label="${g}">${CARS.filter(c=>c.cat===g).map(c=>`<option value="${c.id}" ${c.id===sel?'selected':''}>${c.n} — from ${inr(c.pl.h[0])}</option>`).join('')}</optgroup>`).join('');
 const plans=()=>{const c=byId($('#bCar').value),v=$('#bPlan').value||(/^[dh][012]$/.test(pre.plan||'')?pre.plan:'d0');
  $('#bPlan').innerHTML=['d','h'].map(m=>`<optgroup label="${PLEN[m]} plans">${PLAN.map((p,i)=>`<option value="${m+i}" ${v===m+i?'selected':''}>${PLEN[m]} · ${p} · ${KM[m][i]} km — ${inr(c.pl[m][i])}</option>`).join('')}</optgroup>`).join('')};
 plans();
 const a2=a<now?new Date(now.getTime()+36e5):a,b2=b>a2?b:new Date(a2.getTime()+864e5);
 $('#bFrom').value=dtLocal(a2);$('#bTo').value=dtLocal(b2);$('#bFrom').min=dtLocal(now);$('#bTo').min=dtLocal(a2);
 /* fix: return must stay after pick-up (old saved dates in the past are moved forward too) */
 $('#bFrom').addEventListener('change',()=>{const f=new Date($('#bFrom').value);if(isNaN(f))return;$('#bTo').min=dtLocal(f);if(!(new Date($('#bTo').value)>f))$('#bTo').value=dtLocal(new Date(f.getTime()+864e5));bill()});
 if(pre.dr)$('#d1').checked=true;
 const calc=()=>{const c=byId($('#bCar').value),f=new Date($('#bFrom').value),t=new Date($('#bTo').value),hours=Math.max(1,(t-f)/36e5||24),dr=$('#d1').checked,q=quote(c,$('#bPlan').value,hours,dr);return{c,f,t,dr,q,days:q.n,rent:q.rent,drv:q.drv,total:q.total}};
 let shown='';
 const bill=()=>{const x=calc();if(shown!==x.c.id){shown=x.c.id;$('#sumImg').innerHTML=ph('car:'+x.c.id,x.c.n);fill($('#sumImg'))}$('#sumName').textContent=x.c.n;$('#sumMeta').textContent=`${x.c.seats} Seater · ${x.c.cat} · ${x.c.fuel} · ${x.c.tr}`;
  $('#bill').innerHTML=`<div><span>${x.q.name} · ${x.q.km} km included</span><span></span></div><div><span>${inr(x.q.price)} × ${x.q.n} × ${x.q.unit}</span><span>${inr(x.rent)}</span></div>${x.dr?`<div><span>Driver × ${x.q.drvDays} day${x.q.drvDays>1?'s':''}</span><span>${inr(x.drv)}</span></div>`:''}<div class="t"><span>Total</span><span>${inr(x.total)}</span></div><div><span class="small">GST extra · fuel &amp; toll not included</span><span></span></div>`;
  store.set('speed_pre',Object.assign(store.get('speed_pre',{}),{plan:$('#bPlan').value}));
  $$('.stp')[1].classList.toggle('on',!!$('#bName').value&&$('#bMob').value.length===10)};
 ['bFrom','bTo','bPlan','d0','d1','bName','bMob'].forEach(i=>$('#'+i).addEventListener('input',bill));
 $('#bCar').addEventListener('change',()=>{history.replaceState(null,'','#'+$('#bCar').value);plans();bill()});
 $('#bMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 bill();
 $('#bf').addEventListener('submit',e=>{e.preventDefault();
  const n=$('#bName').value.trim(),m=$('#bMob').value.trim(),x=calc();
  if(n.length<2){toast('Please enter your full name');$('#bName').focus();return}
  if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');$('#bMob').focus();return}
  if(!(x.t>x.f)){toast('Return time must be after pick-up');$('#bTo').focus();return}
  const id='SPD'+String(Date.now()).slice(-6),loc=$('#bLoc').value,note=$('#bNote').value.trim();
  bookings.unshift({id,n,m,car:x.c.id,cn:x.c.n,plan:x.q.name,from:x.f.getTime(),to:x.t.getTime(),days:x.days,loc,dr:x.dr,total:x.total,at:Date.now()});store.set('speed_bookings',bookings);badge();
  const msg=[`🚗 *New Car Booking — Speed Self Drive*`,``,`Hello! I want to book a car. My details:`,``,`🆔 Booking ID: ${id}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,`🚘 Car: ${x.c.n} (${x.c.seats} seater)`,`📅 Pick-up: ${fmt(x.f)}`,`📅 Return: ${fmt(x.t)}`,`📍 Pick-up location: ${loc}`,`🧑‍✈️ Type: ${x.dr?'With driver':'Self-drive'}`,`📋 Plan: ${x.q.name} — ${inr(x.q.price)} × ${x.q.n} (${x.q.km} km included)`,`💰 Total: ${inr(x.total)} + GST`,...(note?[`📝 Note: ${note}`]:[]),``,`Please confirm my booking. Thank you!`].join('\n');
  const waLink=`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`;
  let waOpened=false;try{waOpened=!!window.open(waLink,'_blank')}catch(err){}
  const cmsg=`Hi ${n}, thank you for choosing Speed Car Rental! Booking ${id}: ${x.c.n} (${x.q.name}), ${fmt(x.f)} to ${fmt(x.t)}. Total ${inr(x.total)} + GST. We will call you to confirm. Help 24/7: ${OWNER_TXT}`;
  let smsNote='Automatic SMS to the customer starts once your SMS gateway is connected.';
  if(SMS_ENDPOINT){smsNote='Sending confirmation SMS to +91 '+esc(m)+'…';fetch(SMS_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({to:'91'+m,message:cmsg,owner:OWNER,ownerMessage:msg})}).then(r=>toast(r.ok?'Confirmation SMS sent to +91 '+m:'SMS could not be sent')).catch(()=>toast('SMS could not be sent'))}
  $$('.stp').forEach(s=>s.classList.add('on'));
  $('#bookMain').innerHTML=`<div class="panel" style="text-align:center;max-width:620px;margin:0 auto"><div class="tick">${I.check}</div><h2 style="font-size:32px">Thank you, ${esc(n)}!</h2><p class="lead" style="margin:10px auto 0">Your booking <b>${id}</b> ${waOpened?'is opening in WhatsApp — just tap <b>Send</b> there.':'is ready. Tap the green button to send it on WhatsApp.'} We’ll call you to confirm.</p>
   <div style="border-radius:18px;overflow:hidden;margin:20px 0;aspect-ratio:17/10;position:relative">${ph('car:'+x.c.id,x.c.n)}</div>
   <div class="bill" style="text-align:left"><div><span>Car</span><span>${esc(x.c.n)}</span></div><div><span>Pick-up</span><span>${fmt(x.f)}</span></div><div><span>Return</span><span>${fmt(x.t)}</span></div><div><span>Location</span><span>${esc(loc)}</span></div><div><span>Type</span><span>${x.dr?'With driver':'Self-drive'}</span></div><div><span>Plan</span><span>${x.q.name} · ${x.q.km} km</span></div><div><span>Mobile</span><span>+91 ${esc(m)}</span></div><div class="t"><span>Total</span><span>${inr(x.total)}</span></div></div>
   <div class="col"><a class="btn bg" href="${waLink}">${waOpened?'Open WhatsApp again':'Send booking on WhatsApp'}</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send booking by SMS</a><a class="btn bl" href="tel:+${OWNER}">Call ${OWNER_TXT}</a><a class="btn bl" href="saved.html">View my bookings</a></div>
   <p class="small">${smsNote}</p></div>`;
  fill($('#bookMain'));scrollTo({top:0,behavior:'smooth'});
 });
}
if(PAGE==='booking')bookingPage();

/* ---------- saved & bookings ---------- */
function savedPage(){
 const W=CARS.filter(c=>wish.includes(c.id));
 $('#bkList').innerHTML=bookings.length?bookings.map(b=>{const c=byId(b.car)||CARS[0];return`<div class="li"><a class="mini" href="cars/${c.id}.html">${ph('car:'+c.id,c.n)}</a><div style="flex:1"><b>${esc(b.cn)}</b><small>${esc(b.id)} · ${fmt(new Date(b.from))} → ${fmt(new Date(b.to))}</small><br><small>${b.dr?'With driver':'Self-drive'} · ${esc(b.loc||'')}</small></div><b style="white-space:nowrap;color:var(--blue2)">${inr(b.total)}</b></div>`}).join('')+`<button class="btn bl" id="clr">Clear booking history</button>`:`<div class="panel" style="text-align:center"><p class="lead" style="margin:0 auto 14px">No bookings yet.</p><a class="btn bo" href="cars.html">Browse cars</a></div>`;
 $('#wGrid').innerHTML=W.length?W.map(card).join(''):`<div class="empty">Tap the ♥ on any car to save it here.<br><a class="btn bl" style="margin-top:12px" href="cars.html">Explore the fleet</a></div>`;
 fill();reveal();
 const cl=$('#clr');if(cl)cl.addEventListener('click',()=>{bookings=[];store.set('speed_bookings',[]);badge();savedPage()});
}
if(PAGE==='saved')savedPage();

/* ---------- contact ---------- */
if(PAGE==='contact'){
 $('#cMob').addEventListener('input',e=>e.target.value=e.target.value.replace(/\D/g,'').slice(0,10));
 $('#cf').addEventListener('submit',e=>{e.preventDefault();const n=$('#cName').value.trim(),m=$('#cMob').value.trim(),s=$('#cSub').value,t=$('#cMsg').value.trim();
  if(n.length<2){toast('Please enter your name');return}if(!/^[6-9]\d{9}$/.test(m)){toast('Enter a valid 10-digit mobile number');return}
  const msg=[`💬 *New Enquiry — Speed Self Drive*`,``,`📌 Subject: ${s}`,`👤 Name: ${n}`,`📱 Mobile: +91 ${m}`,...(t?[`📝 ${t}`]:[]),``,`Please call me back. Thank you!`].join('\n');let op=false;try{op=!!window.open(`https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}`,'_blank')}catch(err){}
  $('#cOut').innerHTML=`<div class="panel" style="margin-top:14px;text-align:center"><div class="tick" style="width:64px;height:64px">${I.check}</div><b>Message ready, ${esc(n)}!</b><p class="small">${op?'WhatsApp is opening — just tap Send.':'Tap below to send it to us.'}</p><div class="col"><a class="btn bg" href="https://wa.me/${OWNER}?text=${encodeURIComponent(msg)}">Send on WhatsApp</a><a class="btn bb" href="sms:+${OWNER}?body=${encodeURIComponent(msg)}">Send by SMS</a></div></div>`});
}

/* ---------- photo credits ---------- */
if(PAGE==='credits'){
 const rows=[...CARS.map(c=>['car:'+c.id,c.n,`cars/${c.id}.html`]),...Object.keys(PLACES).map(k=>['place:'+k,PLACES[k],'destinations.html'])];
 Promise.all(rows.map(r=>resolve(r[0]))).then(rs=>{const out=rows.map((r,i)=>[r,rs[i]]).filter(x=>x[1]&&x[1].f);
  $('#credits').innerHTML=out.length?out.map(([r,p])=>`<tr><td><a href="${r[2]}">${esc(r[1])}</a></td><td style="overflow-wrap:anywhere"><a href="${fileLink(p.f)}">${esc(p.f)}</a></td></tr>`).join(''):'<tr><td colspan="2">Photo sources appear here on the live website.</td></tr>'});
}

/* ---------- counters ---------- */
const co=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;const el=x.target,to=+el.dataset.count;let i=0;const st=()=>{i++;el.textContent=(to%1?(to*i/30).toFixed(1):Math.round(to*i/30))+(el.dataset.suf||'');if(i<30)requestAnimationFrame(st)};st();co.unobserve(el)}),{threshold:.6});
$$('[data-count]').forEach(el=>co.observe(el));
fill();reveal();

/* ---------- installable web app (PWA) — Design & Developed by www.zvyii.com ---------- */
(()=>{
 if('serviceWorker' in navigator&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register(B+'sw.js').catch(()=>{}));
 const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const ua=navigator.userAgent,isIOS=/iphone|ipad|ipod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1);
 const isSafari=isIOS&&!/crios|fxios|edgios|opios/i.test(ua),isAndroid=/android/i.test(ua);
 let deferred=null;
 const SNOOZE_KEY='speed_app_popup', snoozed=()=>Date.now()<store.get(SNOOZE_KEY,0);
 const ICON=`${B}icons/icon-192.png`;
 const shareIc='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/></svg>';
 const steps=()=>isIOS
  ?(isSafari?`<ol class="apSteps"><li>Tap the <b>Share</b> button ${shareIc} at the bottom of Safari</li><li>Scroll down and tap <b>Add to Home Screen</b> ➕</li><li>Tap <b>Add</b> — the Speed Cars app is now on your phone</li></ol>`
    :`<ol class="apSteps"><li>Copy this page link and open it in <b>Safari</b></li><li>Tap <b>Share</b> ${shareIc} → <b>Add to Home Screen</b></li><li>Tap <b>Add</b></li></ol>`)
  :`<ol class="apSteps"><li>Tap the browser menu <b>⋮</b> (top right)</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b></li><li>Tap <b>Install</b> — the Speed Cars app is now on your ${isAndroid?'phone':'computer'}</li></ol>`;
 function close(snoozeDays){const el=$('#appPop');if(!el)return;el.classList.remove('on');document.body.classList.remove('apOpen');setTimeout(()=>el.remove(),300);if(snoozeDays)store.set(SNOOZE_KEY,Date.now()+snoozeDays*864e5)}
 function popup(view){
  let el=$('#appPop');if(el)el.remove();
  const main=`<ul class="apPts"><li><span>⚡</span>Book a car in seconds</li><li><span>🚗</span>See all 48 cars &amp; plans</li><li><span>📋</span>Your bookings in one place</li><li><span>📶</span>Works on slow internet</li></ul>
   <button class="btn bo apGo" data-ap-go>📲 Download App — Free</button><button class="apLater" data-ap-later>Maybe later</button>`;
  const how=`<h4 class="apHow">Install in 3 easy steps</h4>${steps()}<button class="btn bo apGo" data-ap-later>Got it</button>`;
  document.body.insertAdjacentHTML('beforeend',`<div id="appPop" class="ap" role="dialog" aria-modal="true" aria-labelledby="apT"><div class="apBg" data-ap-later></div>
   <div class="apCard"><button class="apX" aria-label="Close" data-ap-later>×</button>
    <div class="apTop"><img src="${ICON}" alt="Speed Cars app" width="84" height="84"><b id="apT">Download the Speed Cars App</b><small>Free · No Play Store needed · Less than 1 MB</small><div class="apStars">★★★★★ <span>5.0 rated on Google</span></div></div>
    <div class="apBody">${view==='how'?how:main}</div></div></div>`);
  el=$('#appPop');document.body.classList.add('apOpen');requestAnimationFrame(()=>el.classList.add('on'));
  el.querySelectorAll('[data-ap-later]').forEach(b=>b.onclick=()=>close(1));
  const go=el.querySelector('[data-ap-go]');
  if(go)go.onclick=async()=>{
   if(deferred){deferred.prompt();const r=await deferred.userChoice.catch(()=>({}));deferred=null;if(r.outcome==='accepted')close(3650);else close(1);return}
   popup('how')};
  setTimeout(()=>{const f=el.querySelector('.apGo');if(f)f.focus()},350);
 }
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#appPop'))close(1)});
 /* Chrome / Edge / Samsung Internet give a one-tap install prompt (needs HTTPS) */
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
 addEventListener('appinstalled',()=>{deferred=null;close(3650);const bar=$('#appBar');if(bar)bar.remove();store.set(SNOOZE_KEY,Date.now()+3650*864e5);toast('App installed! Find "Speed Cars" on your home screen 🎉')});
 /* show the popup on screen by itself: once a day, until the app is installed */
 if(standalone)$$('.instLink').forEach(a=>a.remove());
 else if(!snoozed()&&PAGE!=='booking'){
  /* SEO-safe (Google "intrusive interstitials" rule): the first page a visitor lands on (e.g. from Google)
     only gets a small banner that does not cover the content. The big popup comes from the 2nd page they open. */
  let pv=0;try{pv=+(sessionStorage.getItem('speed_pv')||0)+1;sessionStorage.setItem('speed_pv',pv)}catch(e){pv=2}
  if(pv>=2)setTimeout(()=>{if(!$('#appPop')&&!$('#drawer.on'))popup('main')},2500);
  else setTimeout(()=>{if($('#appBar')||$('#appPop'))return;
   document.body.insertAdjacentHTML('beforeend',`<div id="appBar" class="abar" role="region" aria-label="Get our app"><img src="${ICON}" alt="" width="40" height="40"><div><b>Speed Cars App</b><small>Free · book in seconds</small></div><button class="btn bo" data-install>Download</button><button class="abX" aria-label="Close">×</button></div>`);
   const bar=$('#appBar');requestAnimationFrame(()=>bar.classList.add('on'));
   bar.querySelector('.abX').onclick=()=>{bar.remove();store.set(SNOOZE_KEY,Date.now()+864e5)};
  },2500);
 }
 /* "Download App" links in the menu, header and footer */
 document.addEventListener('click',e=>{const a=e.target.closest('[data-install]');if(!a)return;e.preventDefault();
  const d=$('#drawer');if(d&&d.classList.contains('on')){d.classList.remove('on');document.body.style.overflow=''}
  const bar=$('#appBar');if(bar)bar.remove();popup('main')});
})();
}
