# Hannah，聖誕快樂！ 🎄

[走進雪夜小鎮](https://waynely-chen.github.io/christmas-wish/)

![雪夜小鎮中央的聖誕樹與樹下的禮物](./preview.jpg)

轉一轉聖誕樹，挑一盒妳喜歡的禮物。十個盒子各有一份驚喜，拆過的會留下小勾勾。

## 怎麼玩

- 左右滑動或拖曳聖誕樹，看看藏在另一面的裝飾。
- 點一下樹下的禮盒，等盒蓋打開後收下禮物。
- 用下方的按鈕改變燈色和雪量、放煙火，或打開聖誕音樂盒。
- 點「走進雪夜」，左手推搖桿散步，右手滑動看風景。迷路時點「看聖誕樹」，左上角的小屋可以回首頁。
- 點一下約克夏「皮皮」或黑貴賓「洪小狗」，牠就會陪妳散步。再點一下，牠會留在原地等妳。兩隻也能一起走！點聖誕老人或馴鹿，就能搭雪橇看煙火。
- 雪人、月亮和聖誕樹都藏了小祕密，試著多點幾下。
- 首頁右上角的「真實版」可以換成更逼真的雪夜村，按下去才會下載約 5 MB 的檔案，拆禮物用的模型（約 1.4 MB）會在背景接著下載。八間小屋也有真實版，走近哪一間才下載哪一間，每間約 1.4 到 2.3 MB。禮物打開後可以左右拖曳轉著看。想換回來，點「原版」就好。

使用鍵盤時，先按 `Tab` 選取聖誕樹，再用左右方向鍵旋轉、`G` 拆禮物、`Enter` 點樹。在小鎮裡，用方向鍵或 `WASD` 移動，拖曳滑鼠轉頭。按 `Esc` 可以關閉照片、結束飛行或離開小鎮。

## 遊玩環境

請用支援 WebGL 2 的瀏覽器開啟[官方網頁](https://waynely-chen.github.io/christmas-wish/)。音樂預設關閉，點選「音樂」後才會播放。重新整理頁面會重設拆禮物進度。

網頁以 Three.js 製作聖誕樹、雪夜小鎮、角色與禮物模型，用 Canvas 繪製雪花和煙火，透過 Web Audio API 合成音樂。從「故事門牌簿」選擇八間回憶小屋，推門後可以自由探索或跟著故事玩小遊戲。小屋以 Blender 建模，同樣用 Three.js 顯示，會趁瀏覽首頁時先在背景下載。`preview.jpg` 是分享連結時使用的預覽圖。

真實版（`real.html`、`real.js`、`rooms.html`、`rooms.js`、`media3d/`）的聖誕樹、村子、八間小屋、角色、禮物和四周的雪山，光影都先用 Blender 光線追蹤算好，再由 Three.js 顯示。

專案使用 Great Vibes 和霞鶩文楷繁體版（LXGW WenKai TC）。第三方程式庫與字型授權條款收錄在 `index.html` 與 `media/FONT-LICENSE.txt`。另見 [meshoptimizer 授權](https://github.com/zeux/meshoptimizer/blob/master/LICENSE.md)。

其他素材：

- 狗叫聲：Freesound [508419](https://freesound.org/s/508419/)、[170015](https://freesound.org/s/170015/)，CC0。
- 月球照片：NASA，公有領域。
- 雪山地形：取自 [Terrain Tiles](https://registry.opendata.aws/terrain-tiles/)，經過調整。
  - © offene Daten Österreichs – Digitales Geländemodell (DGM) Österreich（[CC BY 3.0 AT](https://creativecommons.org/licenses/by/3.0/at/deed.de)）
  - Produced using Copernicus data and information funded by the European Union - EU-DEM layers.
  - SRTM and GMTED2010 data courtesy of the U.S. Geological Survey.

## 著作權

© 2026 Wayne Chen（WayneLY-Chen）。保留所有權利。

歡迎透過官方網頁遊玩。未經權利人事先書面同意，請勿重用、改作、轉載或另行部署本專案的原創內容，商業及非商業用途均同。適用範圍與例外詳見 [LICENSE](./LICENSE)。

