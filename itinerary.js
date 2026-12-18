// 你的兩週旅行。trip.html 每 1.5 秒讀一次這個檔案，存檔後頁面會自己更新。
// 格式寫在 README.md。「window.ITINERARY =」後面必須是一個 JSON 物件（鍵名加雙引號、最後一項後面不加逗號）。
// 台北石佛遍路：只排日據時代石佛（台北新四國八十八所、台北西國三十三所）相關的行程，大致照番號順序走。
// 石佛位置多為非官方資料（taiwanwalking、Spectral Codex、部落格），金額是估計，經緯度多為估計值。
window.ITINERARY = {
  "title": "我的兩週台北石佛遍路",
  "country": "TW",
  "start_date": "某月某日",
  "length_days": 14,
  "rates_to_twd": { "JPY": 0.2045, "KRW": 0.0249, "TWD": 1 },
  "rates_date": "2026-12-15",
  "days": [
    {
      "day": 1,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:30", "end": "09:50", "kind": "transit", "name": "捷運板南線：台北車站 → 西門", "lat": 25.0421, "lng": 121.5081, "cost": 20, "currency": "TWD", "walk_km": 0.3 },
        { "start": "10:05", "end": "11:30", "kind": "sight", "name": "臺北天后宮（新四國第 1、2 番，原新高野山弘法寺）", "lat": 25.0420, "lng": 121.5040, "cost": 0, "currency": "TWD", "walk_km": 0.8, "wikivoyage": "Taipei", "note": "https://www.google.com/maps/search/?api=1&query=%E5%8F%B0%E5%8C%97%E5%A4%A9%E5%90%8E%E5%AE%AE+%E5%8F%B0%E5%8C%97 遍路起點（打ち始め）：成都路 51 號，第 1、2 番在中庭石像群中，另有弘法大師像。約 06:00–21:45（非官方）。經緯度是估計值。" }
      ]
    },
    {
      "day": 2,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:00", "end": "09:15", "kind": "transit", "name": "捷運淡水信義線：台北車站 → 圓山", "lat": 25.0714, "lng": 121.5201, "cost": 20, "currency": "TWD", "walk_km": 0.3 },
        { "start": "09:30", "end": "10:50", "kind": "sight", "name": "臨濟護國禪寺（新四國第 11、12、13、16、18、75、78、79、80 番）", "lat": 25.0735, "lng": 121.5226, "cost": 0, "currency": "TWD", "walk_km": 0.8, "wikivoyage": "Taipei", "note": "https://www.google.com/maps/search/?api=1&query=%E8%87%A8%E6%BF%9F%E8%AD%B7%E5%9C%8B%E7%A6%AA%E5%AF%BA+%E5%8F%B0%E5%8C%97 9 尊石佛排在「南無阿彌陀佛」石碑上方的廣場、八角亭前。前門常關，走圓山站側的左門。部落格寫 08:30–11:00、13:00–17:00，11:00 前離開。經緯度是估計值。" }
      ]
    },
    {
      "day": 3,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:00", "end": "09:30", "kind": "transit", "name": "計程車：台北車站 → 正願禪寺", "lat": 25.0900, "lng": 121.5330, "cost": 300, "currency": "TWD", "walk_km": 0.2, "note": "捷運劍南路站走上去要 30 到 40 分鐘上坡，部落格建議搭計程車。車資是估的。" },
        { "start": "09:40", "end": "10:40", "kind": "sight", "name": "正願禪寺（新四國第 19、22、28、34、36、37、38 番）", "lat": 25.0900, "lng": 121.5330, "cost": 0, "currency": "TWD", "walk_km": 0.5, "wikivoyage": "Taipei", "note": "https://www.google.com/maps/search/?api=1&query=%E6%AD%A3%E9%A1%98%E7%A6%AA%E5%AF%BA+%E5%8F%B0%E5%8C%97 北安路 745 巷 43 號；7 尊沿牆排列，另有弘法大師像 2 尊、文殊菩薩像 1 尊。入口在停車場最裡面。開門時間查不到，早上去。經緯度是估計值（誤差可能數百公尺）。" },
        { "start": "11:00", "end": "11:30", "kind": "transit", "name": "計程車：正願禪寺 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 300, "currency": "TWD", "walk_km": 0.2, "note": "車資是估的。" }
      ]
    },
    {
      "day": 4,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:30", "end": "10:10", "kind": "transit", "name": "捷運：台北車站 → 新北投", "lat": 25.1369, "lng": 121.5030, "cost": 35, "currency": "TWD", "walk_km": 0.3 },
        { "start": "10:30", "end": "12:00", "kind": "sight", "name": "北投文物館（新四國第 40、66、69 番）", "lat": 25.1355, "lng": 121.5095, "cost": 120, "currency": "TWD", "walk_km": 1.5, "wikivoyage": "Beitou", "note": "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%8A%95%E6%96%87%E7%89%A9%E9%A4%A8+%E5%8F%B0%E5%8C%97 第 40 番和弘法大師像、第 66 番在入口前戶外；第 69 番在館內（2025 年 4 月起展出，要門票）。官方：週二到週日 10:00–18:00，週一休館。從新北投站上坡約 15 到 20 分鐘。經緯度是估計值。" },
        { "start": "12:15", "end": "12:45", "kind": "sight", "name": "北投龍雲寺（新四國第 81 番）", "lat": 25.1355, "lng": 121.5100, "cost": 0, "currency": "TWD", "walk_km": 0.8, "wikivoyage": "Beitou", "note": "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%8A%95%E9%BE%8D%E9%9B%B2%E5%AF%BA+%E5%8F%B0%E5%8C%97 幽雅路杏林巷 3 之 6 號；入口常關，要按對講機說明來意，能不能參觀不確定。經緯度是估計值。" },
        { "start": "13:30", "end": "14:10", "kind": "transit", "name": "捷運：新北投 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 35, "currency": "TWD", "walk_km": 0.8 }
      ]
    },
    {
      "day": 5,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:00", "end": "09:45", "kind": "transit", "name": "計程車：台北車站 → 陽明路一段", "lat": 25.1470, "lng": 121.5488, "cost": 450, "currency": "TWD", "walk_km": 0.2, "note": "大眾運輸路線查不到，所以搭計程車。車資是估的。" },
        { "start": "09:55", "end": "10:30", "kind": "sight", "name": "新四國第 45 番（岩屋寺不動明王）與弘法大師石佛", "lat": 25.1470, "lng": 121.5488, "cost": 0, "currency": "TWD", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=%E9%99%BD%E6%98%8E%E8%B7%AF%E4%B8%80%E6%AE%B523%E8%99%9F+%E5%8C%97%E6%8A%95%E5%8D%80+%E5%8F%B0%E5%8C%97 陽明路一段 23 號建築後方崖壁，緊鄰私人住宅：安靜參拜、不越界、不供香火。兩個來源對能不能自由參拜說法不同。" },
        { "start": "10:45", "end": "11:30", "kind": "sight", "name": "新四國第 48、55 番（格致路 113 號空地）", "lat": 25.1400, "lng": 121.5500, "cost": 0, "currency": "TWD", "walk_km": 1.5, "note": "https://www.google.com/maps/search/?api=1&query=%E6%A0%BC%E8%87%B4%E8%B7%AF113%E8%99%9F+%E5%A3%AB%E6%9E%97%E5%8D%80+%E5%8F%B0%E5%8C%97 從空地外看；進入要家主許可，歸屬不確定。附近有狗會吠。第 48 番旁有弘法大師石佛，第 55 番石祠部分破損。經緯度是估計值（誤差大）。" },
        { "start": "12:00", "end": "12:45", "kind": "transit", "name": "計程車：格致路 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 450, "currency": "TWD", "walk_km": 0.2, "note": "車資是估的。" }
      ]
    },
    {
      "day": 6,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "08:30", "end": "08:45", "kind": "transit", "name": "捷運淡水信義線：台北車站 → 劍潭", "lat": 25.0846, "lng": 121.5250, "cost": 20, "currency": "TWD", "walk_km": 0.3 },
        { "start": "09:00", "end": "10:00", "kind": "transit", "name": "303 區公車：劍潭 → 下過溪", "lat": 25.1422, "lng": 121.5702, "cost": 30, "currency": "TWD", "walk_km": 0.4, "note": "約每小時一班，30 到 60 分鐘；末班車沒查到，出發前查好回程班次。" },
        { "start": "10:15", "end": "10:45", "kind": "sight", "name": "新四國第 51 番（石手寺藥師如來）", "lat": 25.1422, "lng": 121.5702, "cost": 0, "currency": "TWD", "walk_km": 0.4, "note": "https://www.google.com/maps/search/?api=1&query=%E5%B9%B3%E8%8F%81%E8%A1%9710%E5%B7%B79%E8%99%9F+%E5%A3%AB%E6%9E%97%E5%8D%80+%E5%8F%B0%E5%8C%97 平菁街 10 巷 9 號的戶外小祠；兩個來源對是公有還是私人宅院說法不同，安靜參拜，避開清晨和夜間。" },
        { "start": "11:15", "end": "12:00", "kind": "sight", "name": "新四國第 64 番（前神寺）", "lat": 25.1485, "lng": 121.5566, "cost": 0, "currency": "TWD", "walk_km": 2.5, "note": "https://www.google.com/maps/search/?api=1&query=%E8%8F%81%E5%B1%B1%E8%B7%AF99%E5%B7%B777%E8%99%9F+%E5%A3%AB%E6%9E%97%E5%8D%80+%E5%8F%B0%E5%8C%97 菁山路 99 巷 77 號路邊小祠，面向私人住宅：只從路邊看，會有狗，不能燒香供品。從第 51 番步行約 1.5 公里（直線），實際路線要用地圖確認。" },
        { "start": "13:00", "end": "14:30", "kind": "transit", "name": "公車或計程車：菁山路 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 60, "currency": "TWD", "walk_km": 0.5, "note": "山區公車班次少，趕不上就改搭計程車；日落前回到市區。" }
      ]
    },
    {
      "day": 7,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "10:00", "end": "10:40", "kind": "transit", "name": "計程車：台北車站 → 櫻崗溫泉會館", "lat": 25.1600, "lng": 121.5300, "cost": 400, "currency": "TWD", "walk_km": 0.2, "note": "去程大眾運輸查不到，所以搭計程車。車資是估的。" },
        { "start": "10:50", "end": "12:30", "kind": "sight", "name": "櫻崗溫泉會館（新四國第 70 番）", "lat": 25.1600, "lng": 121.5300, "cost": 200, "currency": "TWD", "walk_km": 0.5, "note": "https://www.google.com/maps/search/?api=1&query=%E6%AB%BB%E5%B4%97%E6%BA%AB%E6%B3%89%E6%9C%83%E9%A4%A8+%E5%8F%B0%E5%8C%97 行義路 300 巷 3 號，石佛在館內：付費入浴（平日約 NT$200）或向櫃台請求參拜許可，許可是否統一不確定。經緯度是估計值（誤差大）。" },
        { "start": "13:00", "end": "14:00", "kind": "transit", "name": "公車：行義路三 → 石牌，再搭捷運回台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 35, "currency": "TWD", "walk_km": 0.5, "note": "可搭 536、612、S8、508 等到石牌站（部落格資料）。" }
      ]
    },
    {
      "day": 8,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "08:30", "end": "09:15", "kind": "transit", "name": "捷運：台北車站 → 竹圍", "lat": 25.1370, "lng": 121.4597, "cost": 40, "currency": "TWD", "walk_km": 0.3 },
        { "start": "09:30", "end": "09:55", "kind": "transit", "name": "1510 公車：竹圍 → 西雲寺", "lat": 25.1000, "lng": 121.4400, "cost": 15, "currency": "TWD", "walk_km": 0.5, "note": "竹圍站 1 號出口上車（2011 年部落格資料）；班次出發前要查。入口在縣道 107 線 1K 處，要走上坡。" },
        { "start": "10:05", "end": "12:30", "kind": "sight", "name": "西雲寺與禮佛古道（西國三十三所第 1、2、3、6、7、9 番）", "lat": 25.1000, "lng": 121.4400, "cost": 0, "currency": "TWD", "walk_km": 3.0, "note": "https://www.google.com/maps/search/?api=1&query=%E8%A5%BF%E9%9B%B2%E7%A6%AA%E5%AF%BA+%E6%96%B0%E5%8C%97 1926 年設的觀音石像。第 6 番最完整；第 1 番只見基座、第 9 番在韜園圍牆內，都要隔牆看；第 2 番是後來重塑。逐番現況是 2004、2011 年的部落格資料。經緯度是估計值（誤差可能近一公里）。" },
        { "start": "13:00", "end": "14:30", "kind": "transit", "name": "1510 公車＋捷運：西雲寺 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 55, "currency": "TWD", "walk_km": 0.5, "note": "公車末班車沒查到，所以提早下山。" }
      ]
    },
    {
      "day": 9,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "08:30", "end": "09:30", "kind": "transit", "name": "捷運＋橘 20 公車：台北車站 → 凌雲寺", "lat": 25.0990, "lng": 121.4440, "cost": 50, "currency": "TWD", "walk_km": 0.5, "note": "從觀音山站搭橘 20 或 785（非官方資料）；班次出發前要查。" },
        { "start": "09:45", "end": "12:30", "kind": "sight", "name": "凌雲禪寺（西國三十三所第 17、19–28 番）", "lat": 25.0990, "lng": 121.4440, "cost": 0, "currency": "TWD", "walk_km": 2.5, "note": "https://www.google.com/maps/search/?api=1&query=%E5%87%8C%E9%9B%B2%E7%A6%AA%E5%AF%BA+%E6%96%B0%E5%8C%97 舊凌雲禪寺前有第 24、26、27、28 番；第 20、21 番在步道入口和報恩亭後；第 22、23 番在大士殿內，要寺方許可。開山院前庭有「台北西國三十三所靈場建設紀念碑」和花山院法皇石像，但開山院不對外開放，只從外面看。開放時間要先打電話確認。經緯度是估計值。" },
        { "start": "13:30", "end": "14:30", "kind": "transit", "name": "橘 20 公車＋捷運：凌雲寺 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 50, "currency": "TWD", "walk_km": 0.5, "note": "公車班次少、末班車沒查到，所以提早下山。" }
      ]
    },
    {
      "day": 10,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:30", "end": "10:05", "kind": "transit", "name": "捷運淡水信義線：台北車站 → 關渡", "lat": 25.1255, "lng": 121.4672, "cost": 35, "currency": "TWD", "walk_km": 0.3 },
        { "start": "10:25", "end": "11:30", "kind": "sight", "name": "關渡宮古佛洞（無番號藥師如來石佛）", "lat": 25.1170, "lng": 121.4620, "cost": 0, "currency": "TWD", "walk_km": 1.5, "wikivoyage": "Taipei", "note": "https://www.google.com/maps/search/?api=1&query=%E9%97%9C%E6%B8%A1%E5%AE%AE+%E5%8F%B0%E5%8C%97 據說形狀和第 88 番相似，是不是新四國的石佛未確認，可以當成文化路徑的待查項目。經緯度是估計值。" },
        { "start": "12:00", "end": "12:35", "kind": "transit", "name": "捷運淡水信義線：關渡 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 35, "currency": "TWD", "walk_km": 0.3 }
      ]
    },
    {
      "day": 11,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "09:00", "end": "09:45", "kind": "transit", "name": "台鐵：台北車站 → 桃園", "lat": 24.9892, "lng": 121.3135, "cost": 50, "currency": "TWD", "walk_km": 0.3, "note": "時間和票價是推估，出發前用地圖 App 查。" },
        { "start": "10:00", "end": "10:25", "kind": "transit", "name": "計程車：桃園站 → 南僑桃園生活體驗園區", "lat": 25.0200, "lng": 121.3750, "cost": 300, "currency": "TWD", "walk_km": 0.2, "note": "大眾運輸路線沒查，所以先寫計程車；車資是估的。" },
        { "start": "10:30", "end": "12:00", "kind": "sight", "name": "南僑桃園生活體驗園區（新四國第 61 番）", "lat": 25.0200, "lng": 121.3750, "cost": 0, "currency": "TWD", "walk_km": 1.0, "note": "https://www.google.com/maps/search/?api=1&query=%E5%8D%97%E5%83%91%E6%A1%83%E5%9C%92%E7%94%9F%E6%B4%BB%E9%AB%94%E9%A9%97%E5%9C%92%E5%8D%80+%E6%A1%83%E5%9C%92 龜山區興邦路 35 號，石佛在戶外草坪，保存良好，入場免費（非官方）。開放時間、公休日和要不要預約都還沒查，出發前一定要確認。經緯度是估計值（誤差可能很大）。" },
        { "start": "12:30", "end": "13:45", "kind": "transit", "name": "計程車＋台鐵：南僑 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 350, "currency": "TWD", "walk_km": 0.3, "note": "時間和費用是推估。" }
      ]
    },
    {
      "day": 12,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "08:30", "end": "09:30", "kind": "transit", "name": "捷運＋公車：台北車站 → 凌雲路登山口", "lat": 25.0920, "lng": 121.4480, "cost": 50, "currency": "TWD", "walk_km": 0.5, "note": "部落格說登山口在「觀音山站」附近，可搭橘 20 或 785；路線和站名出發前用地圖 App 查。經緯度是估計值。" },
        { "start": "09:45", "end": "12:30", "kind": "sight", "name": "凌雲路步道（尋找西國三十三所第 11–16 番）", "lat": 25.0960, "lng": 121.4460, "cost": 0, "currency": "TWD", "walk_km": 3.5, "note": "https://www.google.com/maps/search/?api=1&query=凌雲路+五股+新北 探查日：第 11 到 16 番可能在從登山口到凌雲禪寺的步道上，但 2004、2011 年的兩份部落格都沒見到，可能找不到。找到的話記下位置，是文化路徑的新資料。山路帶水和防滑鞋。經緯度是估計值。" },
        { "start": "13:30", "end": "14:30", "kind": "transit", "name": "橘 20 公車＋捷運：凌雲寺 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 50, "currency": "TWD", "walk_km": 0.5, "note": "公車班次少、末班車沒查到，所以提早下山。" }
      ]
    },
    {
      "day": 13,
      "base": "台北",
      "stay": { "name": "台北市中正區", "lat": 25.03, "lng": 121.52, "cost": 2800, "currency": "TWD" },
      "items": [
        { "start": "10:00", "end": "11:30", "kind": "sight", "name": "國立臺灣博物館（西國三十三所第 18 番六臂如意輪觀音）", "lat": 25.0428, "lng": 121.5150, "cost": 30, "currency": "TWD", "walk_km": 1.0, "wikivoyage": "Taipei", "note": "https://www.google.com/maps/search/?api=1&query=國立臺灣博物館+台北 第 18 番石像已從凌雲禪寺一帶移到臺灣博物館，但現在有沒有展出、在哪個館，都不確定。出發前打電話問館方，沒展出就把這天當補訪日。週一休館。" }
      ]
    },
    {
      "day": 14,
      "base": "台北",
      "items": [
        { "start": "09:00", "end": "09:40", "kind": "transit", "name": "捷運：台北車站 → 新北投", "lat": 25.1369, "lng": 121.5030, "cost": 35, "currency": "TWD", "walk_km": 0.3 },
        { "start": "10:00", "end": "11:30", "kind": "sight", "name": "北投普濟寺（新四國第 83、88 番，結願）", "lat": 25.1382, "lng": 121.5085, "cost": 0, "currency": "TWD", "walk_km": 1.2, "wikivoyage": "Beitou", "note": "https://www.google.com/maps/search/?api=1&query=%E5%8C%97%E6%8A%95%E6%99%AE%E6%BF%9F%E5%AF%BA+%E5%8F%B0%E5%8C%97 遍路終點（結願）：原真言宗鐵真院。第 88 番 2019 年在陽明山被找到，2023 年請回本堂左側小祠；第 83 番（聖觀音）2026 年發現後移來。約 08:00 或 09:00–17:00（兩篇部落格說法不同）。從新北投站上坡約 15 分鐘。" },
        { "start": "12:00", "end": "12:40", "kind": "transit", "name": "捷運：新北投 → 台北車站", "lat": 25.0478, "lng": 121.5170, "cost": 35, "currency": "TWD", "walk_km": 0.3, "note": "旅程結束。" }
      ]
    }
  ]
};
