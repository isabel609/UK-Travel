// ===== 行程資料 =====
// 在 GitHub 上改完這個檔案後，把 VERSION 加 1，已開過網頁的瀏覽器才會載入新資料
// （會覆蓋該瀏覽器裡自己的修改，所以改之前建議先用網頁的「匯出備份」）
const KEY='ukSilverstone2027';
const VERSION=1;

// 地圖座標（概略位置，可自行微調）。mapPlaces 裡的名稱要和這裡一致才會畫在地圖上
const PLACES={
'桃園國際機場第二航廈':[25.0777,121.2328],
'Edinburgh Airport':[55.9500,-3.3725],
'Sixt Edinburgh Airport':[55.9486,-3.3680],
'43 Minto Street Edinburgh':[55.9390,-3.1745],
'The Ivy On The Square Edinburgh':[55.9544,-3.1926],
'Lake Road Windermere LA23 2EQ':[54.3787,-2.9078],
'Lake Windermere':[54.3640,-2.9190],
'50 Granville Street Birmingham B1 2LJ':[52.4752,-1.9087],
'33 Ablett Close Oxford OX4 1XH':[51.7385,-1.2330],
'Bicester Village Park and Ride':[51.8995,-1.1465],
'Silverstone Circuit':[52.0733,-1.0147],
'Point A Hotel Liverpool Street':[51.5180,-0.0790],
'Sixt London Liverpool Street':[51.5188,-0.0805],
'London Stansted Airport':[51.8860,0.2389]
};

const AB1='https://maps.app.goo.gl/pNfFVnT5kNpWuseR8',WM='https://maps.app.goo.gl/7g8WvNbi7Fj2ebaV7',BH='https://maps.app.goo.gl/TW4LmRoWs13ruSbM7',OX='https://maps.app.goo.gl/g4RLcH6yfXhbu1KMA',LN='https://maps.app.goo.gl/oBfUpovMZWgLCDJf6';
const BIC=['bicester 停車 + 搭接駁車','已買停車位 + shuttle bus 的票'];
const initial={todos:[
{text:'6/24 晚上 9:15 土耳其航空開放線上報到'},{text:'預定機場接送'},{text:'買 SIM 卡／eSIM'},{text:'換國際駕照'},{text:'Sixt 網站認證駕照'},{text:'請假 6/28 - 7/7（共 8 天）'},
{text:'大獎賽 Park & Ride（Bicester 接駁點）登記車牌號碼',note:'官方會寄連結給你更新車牌號碼'},{text:'確認 F1 門票'},{text:'確認喬治 T-shirt 有收到'},{text:'確認行李是否直掛到 Edinburgh Airport'}],days:[
{date:'6/25',week:'五',title:'啟程｜桃園 → 伊斯坦堡',mapPlaces:['桃園國際機場第二航廈'],events:[['21:15','桃園機場第二航廈 → Istanbul Airport','TK 25']]},
{date:'6/26',week:'六',title:'抵達愛丁堡・皇家哩大道',mapPlaces:['Edinburgh Airport','Sixt Edinburgh Airport','43 Minto Street Edinburgh','The Ivy On The Square Edinburgh'],events:[
['04:35','抵達 Istanbul Airport',''],['04:35 - 07:15','等轉機',''],['07:15 - 09:45','Istanbul Airport → Edinburgh Airport','TK 1343'],['10:00 - 12:00','領行李 + 逛機場',''],
['12:00 - 13:00','Sixt Edinburgh Airport 取車','在機場租車中心裡／Skoda Scala／帶台灣駕照、國際駕照、護照、信用卡現場付款\nhttps://maps.app.goo.gl/zHGk8p8HULayXYiC8'],
['13:00 - 13:30','前往 Airbnb','43 Minto Street, Edinburgh EH9 2BR\n'+AB1],['13:30 - 14:30','Check-in + 休整',''],
['14:30 - 15:30','英式下午茶時間','Love, Peace and Coffee｜9:00-18:00，鬆餅很厲害，£10-20\nhttps://maps.app.goo.gl/fuqgNbKJ5hb5Kedw9\nClarinda\'s Tearoom｜9:30-16:30，樸實英國日常風，£10-20\nhttps://maps.app.goo.gl/aaZAgB258ZhWqSTb7\nThe Dome｜9:00-00:00，華麗建築風、很熱門，£20-70\nhttps://maps.app.goo.gl/B92LAj8jAU1KqW4e6\nThe Willow Tea Rooms｜9:00-17:30，經典英式下午茶，可在 Google 預約當月座位，看得到愛丁堡城堡，£20-30\nhttps://maps.app.goo.gl/XLYGMgCkSx9BXy759\nWaterstones｜9:00-19:00，書店兼咖啡廳，看得到愛丁堡城堡，£10-20\nhttps://maps.app.goo.gl/o78R3AARwcbaRS7p8'],
['下午','瑪莉金街導覽','已可預約 guided-tour，明年的主題特色導覽還沒公佈'],
['晚上','晚餐｜The Ivy On The Square Edinburgh','8:30-00:00／3 個月前可用 Google 預約／燻鮭魚、炸魚薯條、煙燻牛肉塔塔、龍蝦義大利麵\nhttps://maps.app.goo.gl/FJaYd9RKM49AMoN76']]},
{date:'6/27',week:'日',title:'愛丁堡自由行',mapPlaces:['43 Minto Street Edinburgh'],events:[['全天','愛丁堡','Airbnb：43 Minto Street, Edinburgh EH9 2BR\n'+AB1]]},
{date:'6/28',week:'一',title:'愛丁堡 → 溫德米爾',mapPlaces:['43 Minto Street Edinburgh','Lake Road Windermere LA23 2EQ'],events:[['10:00','退房',''],['16:00','Check-in Airbnb','Lake Road, Windermere, England LA23 2EQ\n'+WM]]},
{date:'6/29',week:'二',title:'溫德米爾湖區',mapPlaces:['Lake Road Windermere LA23 2EQ','Lake Windermere'],events:[['全天','湖區','Airbnb：Lake Road, Windermere LA23 2EQ\n'+WM]]},
{date:'6/30',week:'三',title:'溫德米爾 → 伯明罕',mapPlaces:['Lake Road Windermere LA23 2EQ','50 Granville Street Birmingham B1 2LJ'],events:[['10:00','退房',''],['15:00','Check-in Airbnb','50 Granville Street, Broadwalk, West Midlands B1 2LJ\n'+BH]]},
{date:'7/1',week:'四',title:'伯明罕 → 牛津',mapPlaces:['50 Granville Street Birmingham B1 2LJ','33 Ablett Close Oxford OX4 1XH'],events:[['11:00','退房',''],['白天','伯明罕 & 牛津',''],['16:00','Check-in Airbnb','33 Ablett Close, Oxford OX4 1XH\n'+OX]]},
{date:'7/2',week:'五',title:'銀石｜練習賽 Day 1',mapPlaces:['Bicester Village Park and Ride','Silverstone Circuit','33 Ablett Close Oxford OX4 1XH'],events:[['早上',BIC[0],BIC[1]],['白天','Silverstone 練習賽',''],['晚上','返回牛津 Airbnb','33 Ablett Close, Oxford OX4 1XH\n'+OX]]},
{date:'7/3',week:'六',title:'銀石｜練習賽＋排位賽',mapPlaces:['Bicester Village Park and Ride','Silverstone Circuit','33 Ablett Close Oxford OX4 1XH'],events:[['早上',BIC[0],BIC[1]],['白天','Silverstone 練習賽 + 排位賽',''],['晚上','返回牛津 Airbnb','33 Ablett Close, Oxford OX4 1XH\n'+OX]]},
{date:'7/4',week:'日',title:'銀石｜正賽 → 倫敦',mapPlaces:['33 Ablett Close Oxford OX4 1XH','Bicester Village Park and Ride','Silverstone Circuit','Point A Hotel Liverpool Street'],events:[['10:00','退房',''],['早上',BIC[0],BIC[1]],['白天','Silverstone 車手遊行 + 正賽',''],['15:00','Check-in Hotel','Point A Hotel Liverpool Street\n'+LN]]},
{date:'7/5',week:'一',title:'倫敦・還車',mapPlaces:['Sixt London Liverpool Street','Point A Hotel Liverpool Street'],events:[['12:00','Sixt London Liverpool Street 還車','https://maps.app.goo.gl/iepNQHvpMsHGFcy46'],['下午','倫敦自由行','Hotel：Point A Hotel Liverpool Street\n'+LN]]},
{date:'7/6',week:'二',title:'倫敦 → 回程',mapPlaces:['Point A Hotel Liverpool Street','London Stansted Airport'],events:[['11:00','退房',''],['17:50 - 23:40','London Stansted Airport → Istanbul Airport','TK 1244']]},
{date:'7/7',week:'三',title:'抵達台灣',mapPlaces:['桃園國際機場第二航廈'],events:[['01:40 - 17:55','Istanbul Airport → 桃園機場第二航廈','TK 24']]}]};
