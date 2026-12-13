import type { Project } from "@/types";

/**
 * The 駭了沒 entry's count sentence, from the counts fetched at build time
 * (see scripts/fetch-it-threats.mjs). The date is put together by hand, not
 * with Intl, so Node and the browser can never format it differently.
 */
function itThreatsCount(): string {
  const stats = __IT_THREATS_STATS__;
  if (!stats) return "持續收錄中。";
  const [y, m, d] = stats.updated?.split("-").map(Number) ?? [];
  const asOf = y ? `（資料更新至 ${y} 年 ${m} 月 ${d} 日）` : "";
  return `目前收錄 ${stats.incidents} 筆、${stats.companies} 家公司${asOf}。`;
}

/**
 * The works, newest first. Each entry drives both its card on the home page
 * and its own detail route at /work/<id>.
 *
 * Copy follows the house rules in CLAUDE.md: full-width Chinese punctuation,
 * and no em dashes (a colon, a comma, or parentheses instead).
 */
export const projects: Project[] = [
  {
    id: "mouse-rocket-escape",
    title: "啾啾火箭大逃亡",
    tagline: "先放好箭頭再按開始：把每一隻老鼠送進火箭，別讓大嘴貓吃掉。",
    description:
      "啾啾火箭大逃亡（Mouse Rocket Escape）是一款 50 關的網頁益智遊戲。每關給定方向與數量固定的箭頭，先佈置在格子上，再按「開始」讓老鼠從洞口跑出來：老鼠直線奔跑、撞牆右轉，踩到箭頭就轉向；貓的走法一樣，碰到老鼠就吃掉。全部老鼠進了火箭才算過關，有老鼠被吃、貓衝進火箭或老鼠繞圈進不去都算失敗。關卡分簡單、中等、困難三段，介面可切換繁體中文與英文。",
    url: "https://mouse-rocket-escape.pages.dev",
    linkLabel: "前往 mouse-rocket-escape.pages.dev（網頁益智遊戲）",
    ogImage: "https://mouse-rocket-escape.pages.dev/og-image.png",
    year: "2026",
    role: "Design + Build",
    stack: ["HTML5", "JavaScript", "Cloudflare Pages"],
    category: "Web",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "這是一款沒有時間壓力的益智遊戲：先看清楚洞口、火箭和貓的位置與方向，用本關給的箭頭佈置好路線，想好了才按開始。失敗或按停止回到佈置時，箭頭會留在原地，只要找出剛才哪裡出錯，微調一支箭頭再試一次。" },
      { kind: "p", text: "箭頭對貓一樣有效，貓也踩不壞，所以每一關除了替老鼠鋪路，也要想辦法把貓引開。關卡從只有老鼠、一支箭頭的第 1 關「初次逃亡」開始，第 7 關貓咪登場，到第 50 關「最終大逃亡」已經是 20 隻老鼠對上 3 隻貓。" },
      { kind: "ul", items: [
        "50 關分三段：簡單 1 到 15 關、中等 16 到 30 關、困難 31 到 50 關；每段的第一關一開始就能玩，其餘要先通過同難度的上一關",
        "每張關卡卡片先列出老鼠數、貓數與可用的箭頭（例如 ↑×2、←×1），只能用給的這些",
        "手機：選好方向後點格子放箭頭，點已放的箭頭收回，也可以拖曳移動",
        "電腦：滑鼠點放、右鍵收回，方向鍵或 WASD 選方向，空白鍵開始與停止，R 回到佈置，1、2、3 切換速度，M 靜音",
        "介面可切換繁體中文與英文，有獨立的靜音按鈕與玩法說明",
      ]},
      { kind: "p", text: "這款遊戲復刻 SEGA 在 1999 年於 Dreamcast 推出的益智遊戲 ChuChu Rocket! 的玩法：放箭頭引導老鼠進火箭，同時躲開貓。" },
    ],
  },
  {
    id: "buywithwhy",
    title: "敗有理",
    tagline: "「買之前，先搞懂。」：先弄清楚要確認什麼，再決定買不買。",
    description:
      "Buy With Why 是一個買前查證型的選購指南網站：依食品、3C、家居、玩具等品類，整理每類商品下單前該先看的規格、成分、尺寸與使用情境，再搭配選購指南與比較頁（例如濾掛咖啡和即溶咖啡、USB-C 線材的瓦數與速度）。商品卡只寫查得到的事，不知道的規格、變體、價格與庫存一律不公開，導購連結的聯盟關係也寫在站上。",
    url: "https://buywithwhy.com",
    linkLabel: "前往 buywithwhy.com（買前選購指南）",
    repoUrl: "https://github.com/finrod-chen/fins-mart",
    ogImage: "https://buywithwhy.com/brand/og-image.jpg",
    year: "2026",
    role: "Editorial + Build",
    stack: ["Astro", "Cloudflare Workers", "Workers Analytics Engine", "n8n", "Coupang Partners API"],
    category: "Editorial",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "網路上的「推薦清單」大多直接告訴你買哪一個，卻很少說清楚為什麼。敗有理想反過來做：先告訴讀者這類東西下單前要確認哪幾件事，例如燕麥片看標示的哪一行、桌夾要量多厚的桌板、充電器要支援哪一種快充協定，讀者自己就能判斷手上那一件合不合用。" },
      { kind: "p", text: "選品原則寫在站上的「選品方法」：先確認型號、變體、規格來源與推廣資格，再依買家需求評估，沒有實際用過的東西不說是實測。每張商品卡固定寫「適合誰」和「不適合誰」，資料檔在建置時逐筆驗證，缺欄位或連結不合規就直接讓建置失敗。" },
      { kind: "ul", items: [
        "Astro 靜態輸出，部署在 Cloudflare Workers；只有導購點擊與專題頁經過 Worker，其餘都是靜態檔",
        "導購點擊送到自己的端點，記進 Workers Analytics Engine，只收同站來源的請求",
        "商品來源是 n8n 工作流程：從酷澎 API 採集候選、交給 AI 補使用情境與選購提醒，再自動開 GitHub PR，合併後才上線",
        "預覽頁與未啟用索引的建置一律 noindex，只有正式分支會出現在搜尋結果",
      ]},
    ],
  },
  {
    id: "deal-radar",
    title: "全球好康情報中心",
    tagline: "GLOBAL DEAL RADAR：盯官方頁面的優惠雷達，不編造優惠。",
    description:
      "7×24 運作的全球優惠情報看板，收 AI 工具、VPS 與雲端服務、海外銀行與卡片、Crypto、軟體與數位服務等免費額度與折扣。系統定時掃描一份只收官方頁面的監控清單，偵測頁面變更、去除重複、把過期活動自動歸檔，再重建看板。每一條都標明狀態：人工放行才算「已核實」，程式比對過原文的是「AI 預審通過」，其餘一律「待核實」。",
    url: "https://deals.calcnest.tw",
    linkLabel: "前往 deals.calcnest.tw（全球優惠看板）",
    repoUrl: "https://github.com/finrod-chen/global-banefits",
    ogImage: "https://deals.calcnest.tw/og.png",
    year: "2026",
    role: "Design + Build",
    stack: ["Cloudflare Workers", "GitHub Actions", "Node.js", "LLM", "JSON"],
    category: "Tool",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "優惠情報最常見的問題不是太少，是太多而且真假難辨：轉貼的數字沒有出處，活動早就結束了還在流傳。這個看板的原則只有一條：不編造優惠。條目只來自官方頁面或可信來源，查不到官方數字的地方留空，不硬填。" },
      { kind: "p", text: "AI 只負責起草，不負責下結論。掃描發現頁面變更後，LLM 會擷取成草稿，並為每個論點附上頁面原文引文；程式再逐字比對引文是否真的出現在頁面上，同時檢查數字、連結網域與截止日，全部通過才標成「AI 預審通過」。要變成「已核實」，一定要有人看過並放行。" },
      { kind: "ul", items: [
        "資料只有一份：repo 裡的 JSON 是唯一事實來源，看板與 API 都讀它",
        "掃描跑在 GitHub Actions，由 Cloudflare Worker 的排程每 2 小時觸發，GitHub 自己的排程只留作備援",
        "Worker 只負責讀資料畫看板，不存資料；讀不到 GitHub 時沿用上一份並在頁尾標示",
        "分成今日最新、高價值排行、即將截止、已結束檔案等看板，可依價值、截止日或核實時間排序",
      ]},
      { kind: "p", text: "看板上的估算價值大多是推算，頁面上也這樣標示。真的要申請之前，仍應回到每一條附上的官方頁面確認條件。" },
    ],
  },
  {
    id: "it-threats",
    title: "駭了沒",
    tagline: "台灣上市櫃公司資安事件追蹤：每一筆重訊都附報導與查證連結。",
    description:
      `把台灣上市櫃公司在公開資訊觀測站發布的資安重大訊息整理成一張表，從 2026 年 8 月起依公告日期排序，${itThreatsCount()}每一列標出事件類型（公司自身系統、委外平台或供應鏈、疑似待釐清、暗網宣稱未證實），並附上新聞報導與 MOPS、iThome 的查證捷徑，可以用關鍵字搜尋或依類型篩選。`,
    url: "https://it-threats.sryze.cc",
    linkLabel: "前往 it-threats.sryze.cc（上市櫃資安事件追蹤）",
    ogImage: "https://it-threats.sryze.cc/og-image.png",
    year: "2026",
    role: "Editorial + Build",
    stack: ["靜態 HTML", "Vanilla JS", "JSON", "Cloudflare"],
    category: "Editorial",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "上市櫃公司遇到資安事件要發重大訊息，但這些公告散在公開資訊觀測站裡，一家一家查，很難看出這幾個月到底發生了多少事、哪些其實是同一個委外平台出包。駭了沒把它們排成一張時間表，一眼看完。" },
      { kind: "p", text: "整理時最在意的是不要說得比事實多。所以表格的每一列都分清楚：公告日不等於入侵日，母子公司分別公告不等於不同的攻擊，「遭未授權存取」不等於確認個資外洩，暗網上的販售宣稱在公司或主管機關證實前，只標成未證實、僅供追蹤。" },
      { kind: "ul", items: [
        "四種事件類型分開篩選：公司或子公司系統、委外平台與供應鏈、疑似待釐清、暗網宣稱",
        "連結分兩種：綠勾是讀過且內容相符的報導，其餘只是方便回查的搜尋捷徑，不冒充已核對的來源",
        "可以只看已有報導連結的事件，也能用公司名稱、代號或關鍵字搜尋",
        "資料獨立成一份 JSON，頁面是一份靜態 HTML，新增一筆事件不用重新建置",
      ]},
      { kind: "p", text: "資料來源是公開資訊觀測站重大訊息、ICSDA 資安事件時間軸、iThome 與各公司公告，查證連結來自中央社、聯合新聞網、遠見、風傳媒、MoneyDJ 等公開報導。正式引用前，仍應回查 MOPS 的原始重大訊息。" },
    ],
  },
  {
    id: "bob-checklist",
    title: "居家防災包檢點",
    tagline: "一項一項檢點：勾選、秤重、看到期日，不用登入。",
    description:
      "居家防災包的檢點工具：把家裡已經準備好的東西逐項建檔，標成已取得、評估中或暫不需要，再按背包分裝並盯住上限重量。會自動加總花費與總重、提醒 90 天內到期的品項，也能列印成紙本檢點表或用連結把清單分享到另一台裝置。整站是一份靜態 HTML，資料只存在使用者自己的瀏覽器。",
    url: "https://bob.finrod.xyz",
    linkLabel: "前往 bob.finrod.xyz（防災包清單）",
    screenshot: "/screenshots/bob-og.png",
    year: "2026",
    role: "Design + Build",
    stack: ["單檔 HTML", "Vanilla JS", "localStorage", "Cloudflare Pages"],
    category: "Tool",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "防災包的難處不在「要準備什麼」，網路上的清單滿街都是；難的是準備完之後：罐頭什麼時候過期、水放到第幾年、這包揹起來到底幾公斤、上次檢查是什麼時候。清單印出來貼在櫃子上，三個月後就沒人動了。" },
      { kind: "p", text: "所以這個工具不從「建議清單」出發，而是從「你家已經有的東西」出發：先把現有的物資一項一項加進來，填數量、重量、價格、到期日，再決定還缺什麼。缺的先列成評估中，當購物清單用，確定買了再改成已取得。" },
      { kind: "ul", items: [
        "三種狀態：已取得、評估中、暫不需要，各自分開統計，不會互相汙染數字",
        "背包分裝：每個背包設重量上限，即時顯示已裝多少、還剩多少，同一項分到多個背包時重量平均分攤",
        "到期提醒：90 天內到期的品項獨立一欄，換水換電池不用再靠記性",
        "本輪檢點：勾選式的檢查模式，可以只看還沒檢點的項目，下一輪再一鍵清除勾選",
        "列印版：輸出成紙本檢點表，貼在防災包旁邊給家人用",
      ]},
      { kind: "p", text: "資料全部放在瀏覽器的 localStorage，沒有帳號、沒有後端。家裡有什麼、放在哪、值多少錢，這份清單本身就是一份居家財產與行蹤的側寫，不該為了同步而寄到別人的機器上。要換裝置就用「分享清單」，把整份清單編進一條連結自己傳給自己。" },
      { kind: "p", text: "實作上刻意壓到一份靜態 HTML：樣式與邏輯都內嵌，沒有打包流程、沒有框架、沒有 service worker。好處是整站一次載入完就能離線操作，也沒有任何東西會在真的需要用到防災包的那天失效。" },
      { kind: "quote", text: "「防災包最常見的失敗不是沒準備，是準備完就忘了。」" },
    ],
  },
  {
    id: "calcnest",
    title: "算算匯",
    tagline: "「算出智慧，匯聚便利」：日常與專業計算工具的一站整合。",
    description:
      "台灣生活試算工具網站，收錄 36 種計算機與多張速查表：勞健保、薪資實領、特休、資遣費、所得稅、房貸、牌照稅，到工程計算機與單位換算。法定數字依官方公告逐年更新（2027 年，也就是 116 年的新制已上線），所有計算都在瀏覽器本地完成，不上傳任何資料。",
    url: "https://calcnest.tw",
    linkLabel: "前往 calcnest.tw（勞健保、薪資試算）",
    ogImage: "https://calcnest.tw/og/default.png",
    year: "2025",
    role: "Design + Build",
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "WCAG", "SEO"],
    category: "Web",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "算算匯的目標很簡單：把台灣人日常會遇到的計算（勞健保、實領薪資、特休、資遣費、稅額、房貸）收進同一個網址，不用再為了一個數字翻法條、開 Excel。" },
      { kind: "p", text: "幾個核心決策：Next.js 靜態輸出，部署在 Cloudflare Workers，所有運算在瀏覽器本地完成，不送資料回 server；表單與按鈕遵循 WCAG 2.1 AA，鍵盤可達、螢幕閱讀器友善；法定數字集中在少數資料檔，每年只要改一處。" },
      { kind: "ul", items: [
        "勞保、健保、勞退級距按年度存放，試算頁可切換 115 年與 116 年，跨年時自動換到新年度",
        "每個工具是獨立路由，在登記表加一筆，就會出現在首頁、sitemap，也有自己的分享圖",
        "算式引擎自己寫，不用 eval，支援排列組合、n 次方根、雙曲函數與進位轉換",
        "依 Search Console 的實際查詢調整內容，例如在基本工資表加上實領金額，做 2027 勞工新制懶人包",
      ]},
      { kind: "p", text: "下一步計畫：開放第三方貢獻工具 (Markdown-based 元件)，讓同領域的人都能放上自己常用的計算。" },
    ],
  },
  {
    id: "idphoto",
    title: "頭頭是道",
    tagline: "線上證件照小幫手：拍一張、自動去背、照台灣規格排版列印。",
    description:
      "用瀏覽器就能完成一整套證件照流程：開相機拍或上傳一張正面照，自動去背修圖，輸出符合台灣規格的 1 吋與 2 吋，再把它們混排進一張 4×6 相紙，拿去沖印店直接印。整個過程都在本機瀏覽器完成，照片不會上傳到任何伺服器。",
    url: "https://idphoto.finrod.xyz",
    linkLabel: "前往 idphoto.finrod.xyz（線上證件照）",
    ogImage: "https://idphoto.finrod.xyz/og-image.png",
    year: "2026",
    role: "Design + Build",
    stack: ["Vite", "TypeScript", "MediaPipe", "WebAssembly", "Canvas", "Cloudflare Pages"],
    category: "Tool",
    status: "live",
    notes: [
      { kind: "p", text: "起點是一件每隔幾年就要重做一次的雜事：為了換證件去拍一次大頭照，店家收一份錢給你一疊用不完的相片，尺寸還不一定是這次要的那種。這些步驟其實瀏覽器就做得完。" },
      { kind: "p", text: "最重要的一個決定是：照片不離開這台裝置。去背跑的是 MediaPipe 的 WebAssembly 模型，在使用者自己的瀏覽器裡推論，裁切與排版用 Canvas，全程沒有任何一個上傳端點。人臉照片本來就不該為了去背而寄到別人的機器上。" },
      { kind: "ul", items: [
        "三步流程：拍攝、去背修圖、輸出，每一步都能退回去重來",
        "取景框是虛線疊圖，對齊眉毛與雙耳的位置，拍的時候就知道會不會過關",
        "輸出同時給 1 吋與 2 吋，並混排成一張 4×6，沖印店最低消費不會浪費",
        "拍攝頁附上光線、背景、視線高度的提醒，大部分不合格的照片都壞在這幾件事",
      ]},
      { kind: "p", text: "規格的部分寫得保守：頁尾註明尺寸僅供參考，實際以受理機關公告為準。各機關規定會改，工具不該讓人以為它保證過件。" },
    ],
  },
  {
    id: "ff14-calcnest",
    title: "艾歐澤亞助手",
    tagline: "FFXIV 玩家的小工具合輯：時計、掉落、查詢一把抓。",
    description:
      "掛在 calcnest.tw 子網域的 FFXIV 玩家工具集，整合 ET / LT 時鐘、市場價格追蹤、採集定點查詢等常用功能。零登入、可離線，為日常登入的艾歐澤亞冒險者省下切換視窗的時間。",
    url: "https://ff14-tw.xyz",
    linkLabel: "前往 ff14-tw.xyz（FF14 工具箱）",
    ogImage: "https://ff14.calcnest.tw/og-image-compressed.jpg",
    year: "2026",
    role: "Build",
    stack: ["Vite", "React", "PWA"],
    category: "Tool",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "打 FF14 的時候切到桌面查東西很麻煩：開瀏覽器、等載入、找到頁面、再切回遊戲，整套動作十秒起跳。艾歐澤亞助手把所有常用查詢做成 PWA，點開就到位。" },
      { kind: "ul", items: [
        "ET / LT 雙時鐘，切主機時不用再算時差",
        "市場價格追蹤，收藏自己關注的物品",
        "採集定點收藏，標註已經挖完的點位",
      ]},
      { kind: "p", text: "技術上走 Vite + React，PWA service worker 處理離線快取，收藏資料存在 localStorage 讓玩家不登入也能用。下次開分頁時不用重選伺服器或重置時鐘。" },
      { kind: "quote", text: "「能一秒看到答案，就不該花五秒找工具。」" },
    ],
  },
  {
    id: "cinema-of-taiwan",
    title: "光影紀年",
    tagline: "當膠卷成為記憶的載體：一座島嶼，由影像寫成的編年史。",
    description:
      "「Cinema of an Island」，以清領、日治、戰後、近代四個時代為軸的臺灣歷史影視作品資料庫。共收錄 129 部作品，涵蓋 158 年光陰。強調可依時代滑動的時間軸閱讀體驗，讓你看見「為什麼是這部片，在這個年代」。",
    url: "https://cinema-of-taiwan.pages.dev",
    ogImage: "https://cinema-of-taiwan.pages.dev/og-image.jpg",
    year: "2026",
    role: "Design + Build",
    stack: ["Cloudflare Pages", "Astro", "Svelte"],
    category: "Editorial",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "電影資料庫很多，但少有一個是「以時代為單位」閱讀的：大多按年份、按類型、按導演，結果 2020 年的《消失的情人節》跟 1945 年的舞台劇平鋪在一起，看不到時代的脈絡。" },
      { kind: "p", text: "光影紀年的設計選擇是：把時間軸切到「清領 / 日治 / 戰後 / 近代」四個大時代，滑動時是時代而非年份，讓你看見「為什麼是這部片，在這個年代」。共 129 部作品、158 年光陰。" },
      { kind: "ul", items: [
        "以 Cloudflare Pages 託管，部署成本壓到接近零",
        "內容資料用 Markdown 撰寫，寫新片只要加一個 .md",
        "時間軸互動用 Svelte 元件，桌面 / 手機都流暢",
      ]},
      { kind: "p", text: "如果你覺得有片應該被收錄、或時代分類需要再調整，站上提供修正管道，這是個持續長大的公民檔案，不是一次到位的封閉資料庫。" },
    ],
  },
  {
    id: "fifa2026-calcnest",
    title: "2026 國際足總世界盃賽程表",
    tagline: "48 隊 · 104 場 · 39 天：官方賽程正體中文版。",
    description:
      "2026 FIFA 世界盃的賽程一覽，涵蓋小組賽、三十二強、十六強、八強、準決賽、決賽。所有時間已轉為台灣時間 (UTC+8)，並提供 Google 日曆訂閱連結，一鍵加進自己的行事曆。",
    url: "https://fifa2026.calcnest.tw",
    ogImage: "https://fifa2026.calcnest.tw/og-image.png",
    year: "2026",
    role: "Build",
    stack: ["Vite", "Google Calendar API"],
    category: "Web",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "2026 FIFA 是史上第一次 48 隊、104 場的擴容賽事，而且由美加墨三國主辦，對台灣觀眾來說最痛的不是「看哪些比賽」，而是「這場到底是幾點」：國際賽事的官方時間永遠是 UTC 或主辦國時區。" },
      { kind: "p", text: "這個站把所有時間預先換算成台灣時間 (UTC+8)，並以小組賽 / 三十二強 / 十六強 / 八強 / 準決賽 / 決賽 分頁切換，找特定場次不用滑一百多場列表。" },
      { kind: "ul", items: [
        "Google Calendar 訂閱連結，一鍵把所有場次加進自己的行事曆",
        "「距離開幕」倒數器，放在首頁當釘子",
        "Ko-fi 贊助連結放在 footer，純粹個人 side project 維運費用",
      ]},
      { kind: "p", text: "這個站純粹做給身邊想看賽事但又懶得自己轉時區的球迷，不賣東西、不接廣告、不寫球評。資料來源是 FIFA 官方釋出的 .csv，每場都核對過兩次，才進到前端。" },
    ],
  },
  {
    id: "kmt-facts",
    title: "中國國民黨弊案紀錄",
    tagline: "事實查核檔案：公開監督，逐筆比對判決書與新聞報導。",
    description:
      "以流傳網路的「國民黨貪汙一覽表」為底本，逐筆比對中央社、自由時報、聯合新聞網、中時、公視新聞、維基百科等公開資料，對事件陳述進行查核與更正。以「全部 / 判刑定讞 / 審理中 / 無判決定讞 / 指控待查核」分類，1990 年代舊案因無電子化新聞存檔標注「查核資料不足」。公民研究整理，不代表任何政治立場，歡迎提供更正補充。",
    url: "https://kmt-facts.pages.dev",
    ogImage: "https://kmt-facts.pages.dev/og-image.png",
    year: "2026",
    role: "Editorial + Build",
    stack: ["Cloudflare Pages", "Astro"],
    category: "Editorial",
    status: "live",
    featured: true,
    notes: [
      { kind: "p", text: "這份「國民黨貪汙一覽表」在網路流傳多年，但內容良莠不齊：有些是事實、有些是段子、有些年代久遠查無新聞存檔。直接轉傳容易誤導，不傳又可惜這份整理本身。" },
      { kind: "p", text: "這個站把每一筆拉出來，逐筆比對中央社、自由、聯合、中時、公視、維基百科等公開資料，然後依「判刑定讞 / 審理中 / 無判決定讞 / 指控待查核」四類標記，1990 年代無電子化新聞存檔的舊案就誠實寫「查核資料不足」，而不是硬補一個來源。" },
      { kind: "ul", items: [
        "立場聲明：公民研究整理，不代表任何政治立場",
        "歡迎提供更正補充，站上有明確的提交流程",
        "所有引用都附原始連結，任何人都能自己再查一次",
      ]},
      { kind: "p", text: "這個站的精神不是「給結論」，而是「給讀者足夠的原料，讓你自己判斷」。能查到的就標查到，查不到的就明說查不到，這件事本身在當今的資訊環境裡已經不容易。" },
    ],
  },
  {
    id: "long-cat",
    title: "Long Cat",
    tagline: "拉伸到不成比例的貓：3D 列印的桌面寵物，筆架、筷架，看你高興。",
    description:
      "Long Cat 是迷因界知名的「無限拉長貓」，這個 3D 列印版本把它立體化，做成可立在桌面的長形擺飾。長到不科學的身體配上短手短腳，怎麼看都很有事。",
    url: "https://www.tinkercad.com/things/iCBf93WKJvC-long-cat",
    year: "2024",
    role: "Design + 3D Print",
    stack: ["Tinkercad", "PLA", "FDM"],
    category: "Design",
    status: "live",
    screenshot: "/screenshots/long-cat.png",
    hoverEffect: "stretch",
    notes: [
      { kind: "p", text: "Long Cat 是 2000 年代後期日本 2ch 迷因圈的代表作：一隻被刻意拉長到不成比例的貓，「長い」跟「猫」拆開各自萌，合體之後反而有一種莫名的和諧。把這個概念做成桌上立體擺飾，視覺效果比預期好，同事看到都會笑出來。" },
      { kind: "p", text: "設計上有三件事特別處理：身體做得夠長才有迷因感，但要避免列印時頭部因重心不穩倒下，所以肚子底部有內凹的配重槽；眼睛做成圓盤外凸 (不挖洞)，列印不需要支撐，失敗率低；短手短腳刻意維持低多邊形手感，不追求細節，整體才有「Q 版迷因」的氣場。" },
      { kind: "ul", items: [
        "筆架：身體平放，短腿剛好當筆擋，4 隻腳的凹槽各卡一支筆",
        "筷架：一對擺在筷筒口，橫躺當筷枕",
        "名片座：頭部翹起當支點，名片靠著身體立著不倒",
        "純擺飾：立著當桌面公仔，每天上班看到心情好",
        "貓奴禮物：印一隻送朋友，包裝加個小紙箱就是完整迷因",
      ]},
      { kind: "p", text: "印刷設定：PLA / 0.2mm 層高 / 15% 填充 (沒有結構負載，輕量化優先) / 無支撐。整件一體列印，不用組裝，從切片到脫模大約 4 小時。列印方向讓身體平躺、腳朝上，這樣支撐面積最大，不需要任何樹狀支撐。" },
      { kind: "quote", text: "「長いだけじゃない。役に立つ。」（不只是長，還能用。）" },
    ],
  },
  {
    id: "htit-wb32c-v3",
    title: "HTIT-WB32C (V3) 外殼設計",
    tagline: "Heltec V3 LoRa 開發板的分件式 3D 列印外殼，為 Meshtastic 節點設計。",
    description:
      "為 HTIT-WB32C (V3) 開發板設計的 3D 列印外殼，共 4 件式：前板 / 底板 / 背板 / 板架。為了在戶外架設容易，採用可拆式設計，方便更換天線與電池。",
    url: "https://www.tinkercad.com/things/9zt0YS0shMW-heltec-v3-frontplate",
    year: "2024",
    role: "Design + 3D Print",
    stack: ["Tinkercad", "PLA", "FDM"],
    category: "Design",
    status: "live",
    screenshot: "/screenshots/htit-frontplate.png",
    gallery: [
      "/screenshots/htit-frontplate.png",
      "/screenshots/htit-bottom.png",
      "/screenshots/htit-backplate.png",
      "/screenshots/htit-boardholder.png",
    ],
    notes: [
      { kind: "p", text: "Heltec WiFi LoRa 32 (V3) 是 Meshtastic 社群的主力開發板之一，但原廠出貨時不附外殼，裸板的天線接頭與 USB-C 在戶外架設時容易受損或進水。市面上能找到的列印外殼要不是一體式難拆，就是夾具設計太緊，換天線得整顆拔下來。" },
      { kind: "p", text: "這個外殼刻意拆成 4 件：前板 (露出 OLED 與按鈕) / 底板 (固定 PCB) / 背板 (留天線孔與走線槽) / 板架 (嵌入軌道讓整顆外殼能滑入 / 抽出)。需要更換天線時，鬆開 4 顆螺絲就能打開背板，主體不動。" },
      { kind: "ul", items: [
        "前板：露出 OLED 螢幕、PRG 與 RST 按鈕，設計導角方便嵌入",
        "底板：鎖 PCB 鎖點，留 USB-C 與 GPIO 開孔",
        "背板：SMA 天線孔位 + 走線槽，4 顆 M2 螺絲固定",
        "板架：嵌入軌道，讓前 / 底 / 背三件可沿軌道滑動組裝",
      ]},
      { kind: "ul", items: [
        "前板 Tinkercad: https://www.tinkercad.com/things/9zt0YS0shMW-heltec-v3-frontplate",
        "底板 Tinkercad: https://www.tinkercad.com/things/jKZFlDjljza-heltec-v3-botton",
        "背板 Tinkercad: https://www.tinkercad.com/things/c5Hhtnfti4g-heltec-v3-backplate",
        "板架 Tinkercad: https://www.tinkercad.com/things/5HCEkCDXaKL-heltec-v3-boardholder",
      ]},
      { kind: "p", text: "印刷設定：PLA / 0.2mm 層高 / 20% 填充 / 無支撐 (刻意避開需要支撐的懸垂)。前板因為有 OLED 開窗，列印方向要讓窗框朝下，確保開口整齊不翹邊。背板 SMA 孔位公差抓 +0.2mm，讓天線接頭可以直插不用硬轉。" },
      { kind: "p", text: "設計取捨：沒做防水，因為 LoRa 32 V3 本身也沒有防水設計，為外殼單獨做防水是過度工程。實際戶外架設是搭配防水袋，外殼負責「防呆 + 美觀 + 散熱」三件事就夠。" },
    ],
  },
  {
    id: "cat-laser-tower",
    title: "雷射逗貓塔",
    tagline: "隨機亂動的雷射光點：自動逗貓，不用手。",
    description:
      "用 Arduino UNO 加兩個 SG90 servo 做的自動逗貓玩具。兩個 servo 分別控制左右與上下，雷射模組固定在末端，每 2-5 秒隨機抽一個角度，雷射光點在牆上或地板上亂跑，讓貓追蹤捕捉。",
    url: "https://www.tinkercad.com/things/3bbDwoGDltZ-cat-laser-tower?sharecode=ZHVHaFGHaLJ0w8RrscNEKkmBNvlvGYpsjin6tOlP6eQ",
    year: "2026",
    role: "Design + Build",
    stack: ["Tinkercad", "Arduino UNO", "SG90", "5V Laser Module", "Slide Switch"],
    category: "Experiment",
    status: "live",
    featured: true,
    screenshot: "/screenshots/cat-laser-layout.png",
    gallery: [
      "/screenshots/cat-laser-SG90-mount.webp",
      "/screenshots/cat-laser-5V-laser-module.webp",
    ],
    notes: [
      { kind: "p", text: "養貓之後最常做的事是拿雷射筆逗她，但人總不能一直蹲在地上揮，久了手腕也痠。把「隨機亂動」這件事交給 Arduino，讓光點自己跑，人只需要坐著看貓出糗。" },
      { kind: "p", text: "機構很簡單：兩個 SG90 疊成 2 軸雲台，base 負責左右 (0-180° 全範圍)，shoulder 負責上下 (40-140° 安全範圍，避免打到桌面或機構本身)。雷射模組用束帶固定在最上層 servo 的 horn 上，光點跟著手臂走。" },
      { kind: "p", text: "動作策略刻意設計成「貓能追上但無法預測」：每個 cycle 先動左右 → 停 300ms 觀察窗口 → 再動上下 → 停 300ms → 下一輪。間隔時間在 2-5 秒內均勻隨機，每次 X 軸動作至少跳 20°，避免貓看到光點「原地抖動」就失去興趣。" },
      { kind: "ul", items: [
        "6V AA 電池盒獨立供電給兩個 servo，與 UNO 共 GND：servo 抖動電流會拖累 UNO 邏輯",
        "5V 雷射模組從 UNO 5V 取電，透過 LED 限流",
        "滑動開關取代按鈕：保持性、一眼能看出 ON/OFF、不需要 debounce",
        "Serial Monitor 印出每次狀態與角度，除錯時一眼看出哪個 step 卡住",
      ]},
      { kind: "quote", text: "「能讓貓忙 30 分鐘的東西，就值得花一個下午做。」" },
      { kind: "p", text: "下一步考慮換成 ESP32，內建 BLE 之後可以用手機 App 控制節奏；或加 PIR 感測器，貓靠近才啟動、離開自動暫停，更省電也更安靜 (貓不在的時候機器也不會自己跑)。" },
    ],
  },
  {
    id: "name-keyring",
    title: "Name Keyring",
    tagline: "把你的名字刻上吊牌：Tinkercad 上 5 分鐘做好的 3D 列印名牌。",
    description:
      "一個最基礎的 3D 列印練習：直立長方形吊牌、上方挖一個掛繩孔、平面用浮雕字刻上「Name」字樣，紅色 PLA 一體列印，不用支撐、零組裝，印完穿條繩就是鑰匙圈或背包吊飾。",
    url: "https://www.tinkercad.com/things/0KKi3VKiFQg-name-keyring?sharecode=fJEYJPD-rTz90ob0HPTHEMytUCGxQ_0NOPCGOzkoNjA",
    year: "2024",
    role: "Design + 3D Print",
    stack: ["Tinkercad", "PLA", "FDM"],
    category: "Design",
    status: "live",
    screenshot: "/screenshots/name-keyring.png",
    notes: [
      { kind: "p", text: "這是 3D 列印初學者最常見的「Hello World」延伸：不再只印一個方塊，而是把自己的名字刻上去。直立式吊牌比橫式多一點個性，掛在背包側邊時字是直的，比較醒目。" },
      { kind: "p", text: "設計上有兩個重點：文字用 Tinkercad 內建的 Text 物件內嵌 1.5mm，做成「凹刻」而不是「凸字」，列印時不需要支撐，而且觸摸時指尖會感覺到字的輪廓；掛繩孔直徑 4mm，配 3mm 傘繩剛好，也不會因為孔太大讓吊牌頭部顯得單薄。" },
      { kind: "ul", items: [
        "整件一體列印，印完直接穿繩，零組裝",
        "直立式長方形，字在吊牌中央，閱讀方向自然",
        "掛繩孔避開字的筆畫，結構不會被切到",
        "可以印一整組不同人的名字，送人當小禮物",
      ]},
      { kind: "p", text: "印刷設定：PLA / 0.2mm 層高 / 15% 填充 / 無支撐 / 列印方向讓吊牌平躺、文字面朝上，字凹刻的細節才不會被支撐破壞。整件大約 25-30 分鐘就能印完，切片完直接把 Tinkercad 連結附給切片軟體即可。" },
      { kind: "quote", text: "「第一件有自己名字的 3D 列印品，之後就停不下來了。」" },
    ],
  },
  {
    id: "fins-profolio",
    title: "Fins Portfolio",
    tagline: "這個作品集本體：自製模板與部署流程。",
    description:
      "以 Vite + React 打造的作品集框架，介面建立在 Arc 元件庫上，響應式排版、淺色為主並支援深色模式，後續所有作品都會放上來。設計目標是在桌機與行動裝置上都能有乾淨、可閱讀的呈現。",
    screenshot: "/og-image.png",
    year: "2026",
    role: "Design + Build",
    stack: ["Vite", "React", "TypeScript", "Arc", "CSS Modules"],
    category: "Web",
    status: "draft",
    notes: [
      { kind: "p", text: "這個作品集本身也算一個 side project：每次要介紹自己的東西就要重新整理一次，索性寫成可重複使用的模板。" },
      { kind: "p", text: "技術選擇刻意走輕：Vite 開 dev server 不到一秒、HMR 反應即時，改字看效果不用等。版面用 CSS Modules，顏色與尺寸全部走 Arc 的語意 token，換色或調字距一處改全站生效。" },
      { kind: "ul", items: [
        "響應式優先：桌機 1440 寬展開雙欄 grid，手機 390 寬自動堆疊成單欄",
        "克制的版面：細 hairline、同心圓角、規格表風格的資料列",
        "無障礙：focus ring 顯眼、跳轉 anchor 預留 scroll-margin",
      ]},
      { kind: "p", text: "目前這份模板用在自己這個作品集，之後若有人想 fork，README 寫好 build / deploy / 加新作品的流程：從 `projects.ts` 加一筆，push 上去就上線，不需要碰框架設定。" },
    ],
  },
];

/** Helper to lookup a project by id */
export function findProject(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

/** Categories — keep order stable for filter UI */
export const categories: Project["category"][] = [
  "Web",
  "Tool",
  "Editorial",
  "Brand",
  "Design",
  "Experiment",
];
