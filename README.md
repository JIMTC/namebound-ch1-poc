# 寄名｜多一副碗筷
第一章〈第三位客人〉手機直式網頁原型。[開始試玩](https://jimtc.github.io/namebound-ch1-poc/)

點場景調查，用地名移動。點道具選取，再點物件使用。選單可開關聲音和互動標示。
單一進度保存在目前瀏覽器。清除網站資料或使用私密瀏覽可能失去紀錄。靜音也能通關。

劇情依逐句劇本 v03。改台詞請找 `game.js` 內的 `play(...)`：`#` 換圖片、`@` 換表情、`!` 放音效、`（）` 寫動作、`人名：` 寫台詞。

## 素材
- `vo/` 為 AI 合成語音（Google Gemini 3.8 Flash TTS，虛構聲線，不是真人錄音），試音階段，目前只有第一章部分台詞。
封面與 `art/` 內插圖為本專案以 AI 圖像工具製作，僅供本試玩版呈現。走廊影子與陽台草圖以程式繪製，少數特寫由既有圖片拼合修補（檔名以 X_ 開頭）。
- `sfx/` 為真人錄音剪輯，來自共用音效庫（stephan、chocoholic、thore，pdsounds.org 經 Wikimedia Commons，公有領域）。其餘音效由 `sound.js` 即時合成，可用同名檔替換。
- rain.wav 剪自 ezwa 的 [Rain (1)](https://commons.wikimedia.org/wiki/File:Rain_(1).ogg)（pdsounds.org，公有領域），取 8～35 秒，去低頻轟聲與高頻嘶聲、攤平音量、接成 23 秒無縫循環。共用音效庫編號 `amb_rain`。
- 影子音效來自 Freesound，授權皆為 CC0 1.0，剪輯並調整音量後使用：
  - crack1：[Bone Cracking.wav](https://freesound.org/people/bewareofkites20/sounds/147993/)，bewareofkites20
  - crack2～4：[Bone Breaks (celery snaps)](https://freesound.org/people/ericnorcross81/sounds/574752/)，ericnorcross81
  - heart：[heartbeat-60bpm.wav](https://freesound.org/people/loudernoises/sounds/332821/)，loudernoises
  - breath：[Creepy Breath2](https://freesound.org/people/Tommi3426/sounds/353150/)，Tommi3426
  - drag：[R18-34-Drag Body Across Floor.wav](https://freesound.org/people/craigsmith/sounds/481862/)，craigsmith
  - whisper：[Ghost Whispers](https://freesound.org/people/IENBA/sounds/656439/)，IENBA
  - scream：[Jumpscare](https://freesound.org/people/qubodup/sounds/814050/)，qubodup
  - scream：[Woman Scream Distorted](https://freesound.org/people/courtneyeck/sounds/673427/)，courtneyeck
