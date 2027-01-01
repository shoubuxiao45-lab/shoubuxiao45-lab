<p align="center">
  <a href="CAMPUS.md"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/whale-mobile.webp"><img width="98.5%" src="assets/nocturne/whale.webp" alt="DmQ · 我把三座校园搬进了浏览器。点击星空下的鲸鱼，漫游三维校园。"></picture></a><br>
  <a href="https://github.com/mingqian-lab/mahoyo-cover"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/guitar-mobile.webp"><img width="49%" src="assets/nocturne/guitar.webp" alt="魔夜翻唱 · 用自己的录音制作翻唱"></picture></a>
  <a href="https://github.com/mingqian-lab/mahoyo-voice-chat"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/voice-mobile.webp"><img width="49%" src="assets/nocturne/voice.webp" alt="魔夜对话 · 在本地用中文和日语聊天"></picture></a><br>
  <a href="https://github.com/mingqian-lab/snowfall-nocturne"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/witch-mobile.webp"><img width="49%" src="assets/nocturne/witch.webp" alt="雪夜回响 · 探索第一人称魔术冒险"></picture></a>
  <a href="https://mingqian-lab.github.io/monogatari-quiz-web/"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/quiz-mobile.webp"><img width="49%" src="assets/nocturne/quiz.webp" alt="物语问答 · 挑战 30 道物语系列冷知识题"></picture></a><br>
  <a href="https://mingqian-lab.github.io/first-pr-finder/"><picture><source media="(max-width: 767px)" srcset="assets/nocturne/sword-mobile.webp"><img width="98.5%" src="assets/nocturne/sword.webp" alt="First PR Finder · 寻找第一个开源任务"></picture></a>
</p>

<p align="center">
  <a href="https://mingqian-lab.github.io/TLYZ-3D/">跟黑猫逛一中</a>　·　<a href="https://github.com/mingqian-lab/AHU-Longhe-3D">安大龙河</a>　·　<a href="https://github.com/mingqian-lab/AHU-Qingyuan-3D">安大磬苑</a>
</p>

<details>
<summary>翻翻我的开发笔记</summary>

### 三维校园是怎么搭的？

拿铜陵一中的辅礽图书馆举个例子。我把尺寸、位置和朝向写进 [建筑参数](https://github.com/mingqian-lab/TLYZ-3D/blob/main/TLYZ-3D/data/buildings/fureng.json)，用 [Python 脚本](https://github.com/mingqian-lab/TLYZ-3D/blob/main/TLYZ-3D/scripts/fureng.py) 生成楼体，在 Blender 里检查，再用 Three.js 做成能走进去的校园。[这里有从图纸到拱廊的过程](https://github.com/mingqian-lab/TLYZ-3D/tree/main/TLYZ-3D/review/fureng)。

### 我参与过的开源项目

- [Qgis2threejs](https://github.com/minorua/Qgis2threejs/pull/439) · 双击地形，镜头会平滑地靠近你点的地方。
- [Exploralytics](https://github.com/JpCurada/exploralytics/pull/9) · 画相关性图时，正值和负值的柱子可以分别选色。
- [Quartile](https://github.com/yigit-art/quartile/pull/37) · 直接读写压缩表格，文件截断时会报错，免得把半张表当成完整数据。

### 还有什么能玩？

- [铜陵一中](https://github.com/mingqian-lab/TLYZ-3D) · 三维校园源码与离线版
- [物语系列检定](https://mingqian-lab.github.io/Monogatari-Series-Trivia/) · 另一套 30 题挑战
- [第一次提 PR](https://github.com/mingqian-lab/first-pr-finder/blob/main/docs/first-pr.md) · 从修好两处模型下载链接开始

</details>
