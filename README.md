# 涩谷夜行 · Shibuya Crossing

[**点击走进涩谷**](https://chin-usen.github.io/shibuya-crossing/)　·　[下载单文件离线版](https://github.com/Chin-usen/shibuya-crossing/raw/refs/heads/main/docs/index.html)

**纯代码公开版**　建筑、行人、车辆、屏幕图案和立体声环境音均在浏览器内生成。展示片里取自相机的广告画面和街头录音未包含在此版本中，因此听感与部分屏幕内容有差异。

我把在东京拍的一段 25 秒街景交给了 GPT-6.3 Astra，想看看用自然语言描述一个路口，能把它重现到什么程度。核心要求很简单。

> 照着视频，用代码把这个路口搭出来。<br>
> 相机放到我拍摄的位置，跟着原来的镜头动。<br>
> 让我随时能接管镜头，走进去。

这是一个用 Three.js、WebGL 和 Web Audio 做的第一人称街景。建筑、车道、人流和灯光由浏览器实时绘制。你可以跟随原来的镜头，也可以自己走到街角，看看镜头之外的夜景。画面以实拍为参考，尺寸、行人和拍摄范围外的街道含估算与补全。

## 试玩

打开网页后点击「走进涩谷」，或选「回放 25 秒」。等右边的行人灯变绿，按 W 或向前推摇杆，随时离开原机位。移动端建议横屏并使用支持 WebGL 2 的浏览器。

| 动作 | 电脑 | 触屏 |
| --- | --- | --- |
| 走动 | WASD，按住 Shift 加速 | 左侧摇杆 |
| 环视 | 鼠标或方向键，Esc 释放鼠标 | 右侧滑动 |
| 切换地点 | 数字键 1–9、0 | 右上角「街区」 |
| 原机位回放 | P | ▶ |
| 回到起点 | R | ↺ |
| 声音 | M | ♫ |

游戏包含 1,697 名模拟行人和 40 辆车，分布在整片街区。车辆不阻挡玩家。低性能设备上的画面流畅度取决于 GPU 和浏览器。

## 本地运行与修改

下载源码后可直接用浏览器打开 [docs/index.html](docs/index.html)。游戏文件包含程序绘图、合成声音和引擎，运行时无需联网或申请 API 密钥。修改源码后，用 Python 3.9 或更新版本重新打包。仅使用标准库。

```sh
python3 build.py
python3 build.py --check
python3 research/check_motion.py
```

如需本地预览网站，运行 `python3 -m http.server 8080 --directory docs`，访问 http://localhost:8080/ 。仓库的 GitHub Pages 使用 main 分支的 docs 目录。

| 文件 | 内容 |
| --- | --- |
| [src/shell.html](src/shell.html) 和 [src/play.js](src/play.js) | 试玩入口、输入、碰撞和街区跳转 |
| [src/engine.js](src/engine.js) 和 [src/run.js](src/run.js) | 相机、网格合并、纹理和后处理 |
| [src/city.js](src/city.js)、[src/street.js](src/street.js)、[src/district.js](src/district.js) | 建筑、街道、路口时序及周边街区 |
| [src/flow.js](src/flow.js)、[src/stride.js](src/stride.js)、[src/vehicles.js](src/vehicles.js) | 人群、动作和车辆 |
| [src/sound.js](src/sound.js) | 合成脚步、车声与环境声 |
| [src/motion.js](src/motion.js) 和 [research](research) | 逐帧相机旋转和可复算的测试数据 |

## 镜头怎么跟着实拍走

主镜头以固定站位拍摄，估算眼高 1.62 米，画幅 1920 × 1080，焦距约 1095 像素。用 84 个静态特征点估计每帧的偏航、俯仰和横滚。另外保留 34 个点检验镜头运动，不参与拟合。

[校验脚本](research/check_motion.py) 从 2D 位移记录重新投影相机射线。前 300 帧共有 9,229 个有效观测，验证点位移误差中位数约 0.216 像素。完整 750 帧为 0.244 像素。这一数字只描述相机跟踪，不能代表建筑、人群或整张画面的相似度。原始视频没有放进仓库。

## 许可

原创程序代码以 [MIT 许可证](LICENSE) 发布。Three.js 沿用[原作者的 MIT 许可证](vendor/LICENSE)。街景中的文字、商标等第三方权利由各自权利人保留。

**English** · Explore a playable Tokyo street at night. [Play in your browser](https://chin-usen.github.io/shibuya-crossing/) or open `docs/index.html` offline. Move with WASD and look with the mouse. Press P to replay the camera motion. This edition uses procedural artwork and synthesized audio. No source footage, photography or field recordings are included.
