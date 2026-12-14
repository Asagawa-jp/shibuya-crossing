# 涩谷夜行 · Shibuya Crossing

[**点击走进涩谷**](https://asagawa-jp.github.io/shibuya-crossing/)　·　[下载单文件离线版](https://github.com/Asagawa-jp/shibuya-crossing/raw/refs/heads/main/docs/index.html)

![在 3D 场景里走到路口另一侧，看向涩谷站前的夜景](docs/night.jpg)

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

下载源码后可直接用浏览器打开 [docs/index.html](docs/index.html)。游戏文件包含脚本、立体声、贴图和引擎，运行时无需联网或申请 API 密钥。修改源码后，用 Python 3.9 或更新版本重新打包。仅使用标准库。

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
| [src/sound.js](src/sound.js) 和 [assets/audio](assets/audio) | 现场声、脚步声及环境混音 |
| [src/motion.js](src/motion.js) 和 [research](research) | 逐帧相机旋转和可复算的测试数据 |

## 镜头怎么跟着实拍走

主镜头以固定站位拍摄，估算眼高 1.62 米，画幅 1920 × 1080，焦距约 1095 像素。用 84 个静态特征点估计每帧的偏航、俯仰和横滚。另外保留 34 个点检验镜头运动，不参与拟合。

[校验脚本](research/check_motion.py) 从 2D 位移记录重新投影相机射线。前 300 帧共有 9,229 个有效观测，验证点位移误差中位数约 0.216 像素。完整 750 帧为 0.244 像素。这一数字只描述相机跟踪，不能代表建筑、人群或整张画面的相似度。原始视频没有放进仓库。

## 素材和许可

- 本项目原创程序代码以 [MIT 许可证](LICENSE) 发布。Three.js 沿用[原作者的 MIT 许可证](vendor/LICENSE)。
- 游戏采用作者拍摄的现场录音，屏幕画面包含从实拍校正的广告和三张经 AI 辅助重绘的画面。同晚拍摄的其他角度也用于参考。素材来源与适用范围见 [素材说明](assets/README.md)。
- 上述代码许可不涵盖录音、广告图像、游戏截图、商标或第三方作品。它们在场景中用于呈现街景。重新发布或制作衍生项目时，请核对相关权利或替换为自己的素材。

**English** · Explore a playable reconstruction of a Tokyo street at night. [Play in your browser](https://asagawa-jp.github.io/shibuya-crossing/) or open `docs/index.html` offline. Move with WASD, look with the mouse, and press P for the 25-second camera replay. The code is MIT-licensed. Media and third-party artwork are excluded.
