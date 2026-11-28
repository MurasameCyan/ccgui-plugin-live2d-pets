# Live2D 运行模型

本分支维护模型运行资产、预览图及发布配置，与插件 `main` 分支分开。下方预览来自实际模型渲染，点击图片可查看原图。预览图不进入模型 ZIP；ZIP 不是插件安装包，不包含 CMO3／CAN3、PSD／PSB、制作素材或验收文件。

## gpt-little

<a href="previews/gpt-little.png"><img src="previews/gpt-little.png" alt="gpt-little 模型预览：白发龙角角色与云朵伙伴" width="420"></a>

[下载运行包 ZIP](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/download/model-gpt-little-20261128/gpt-little-runtime.zip) · [SHA-256 校验值](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/download/model-gpt-little-20261128/gpt-little-runtime.sha256) · [模型发布页](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/tag/model-gpt-little-20261128)

白发龙角桌宠，附云朵伙伴。运行包共 **16 个文件，约 6.5 MB**：模型入口、MOC3、一张 2048 图集、参数显示信息、十个动作文件及两份插件配置旁文件。ZIP 由 GitHub Actions 校验并生成。

### 导入与动作绑定

1. 解压并保留完整 `gpt-little/` 目录，在插件「我的模型」中浏览并选择 `gpt-little.model3.json`；名称填写 `gpt-little`。
2. 插件 1.0.16 需将 `plugin-animation-map.json`、`plugin-spatial-tap.json` 的对象分别填入该模型条目的 `animationMap`、`spatialTap`，保留 ID、目录授权等其他字段。旁文件不会被此版本自动加载。支持旁文件导入的更新版本可在浏览模型时自动应用。
3. **不要保留旧的 `animationMap.thinking` 覆盖项**：默认任务开始播 Thinking，持续约 30 秒后进入 Working 并循环。显式设置 `["Thinking"]` 会禁止该阶段切换；多组候选也不是顺序播放列表。若希望任务开始即工作，可显式设置 `"thinking": ["Working"]`。
4. 直接修改 `custom-models.jsonc` 后，禁用再启用插件读取新配置；不要卸载，也不必重启 CC GUI。

| 场景 | 动作 |
| --- | --- |
| 空闲 | Idle，6 秒循环 |
| 任务开始 | Thinking，4 秒循环 |
| 任务持续约 30 秒 | Working，3 秒循环 |
| 等审批 | Waiting，4 秒循环 |
| 完成／失败 | Done／Failed，单次播放 |
| 摸头／手／身体／腿 | Done，结束后恢复状态动作 |

`SourceIdle`、`SourceThinking`、`SourceWaiting`、`SourceWorking` 保留完整源时间轴供手动预览；状态组使用循环区间，不自动串接入场段。发饰／腰饰弹簧已经烘焙，不保证任意动作切换时延续源运行器的物理状态。

## ds-h-v3

<a href="previews/ds-h-v3.jpg"><img src="previews/ds-h-v3.jpg" alt="ds-h-v3 模型预览：待机、思考、等待、完成、失败、触摸、跳跃及两种工作姿态" width="100%"></a>

[下载运行包 ZIP](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/download/model-ds-h-v3-20261128/ds-h-v3-runtime.zip) · [SHA-256 校验值](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/download/model-ds-h-v3-20261128/ds-h-v3-runtime.sha256) · [模型发布页](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/tag/model-ds-h-v3-20261128) · [插件与完整说明](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/tree/main)

ds-h-v3 运行包由 GitHub Actions 生成，解压后共 **32 个文件，约 40.8 MB**：

- `ds-h-v3.model3.json` 模型入口。
- `ds-h-v3.moc3` 编译后的模型。
- `ds-h-v3.4096/` 中的 12 张贴图。
- `motions/` 中的 14 个动作文件。
- 物理配置与参数显示信息。
- `plugin-animation-map.json` 与 `plugin-spatial-tap.json` 两份配置旁文件。

本次发布包含已完成的后发连续性、Done 皇冠及鞋子贴合修正，仅同步 MOC3 和一张图集；动作、物理、歌词及其余运行资产保持原样。[2026-10-18 旧版](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/tag/model-ds-h-v3-20261018)保留，不覆盖。

**不包含 CMO/CMO3、CAN3、PSD/PSB 源工程、制作素材、验证文件，也不包含插件或 Cubism Editor。** ZIP 是模型包，不是插件安装包。发布时校验全部入口引用，缺失文件或额外文件都会阻止打包。

### 使用

1. 下载 ZIP，解压并保留完整的 `ds-h-v3/` 目录，不要只复制入口文件。
2. 安装并启用 [Live2D 桌宠插件](https://github.com/MurasameCyan/ccgui-plugin-live2d-pets/releases/latest)。
3. 在插件「我的模型」中授权解压后的 `ds-h-v3/` 目录，入口填写 `ds-h-v3.model3.json`。
4. 将两份旁文件的对象分别应用到模型条目的 `animationMap` / `spatialTap`：身体点击使用 `TapJump`（单跳／双跳），头／手／腿分别使用 `TapHead` / `TapArm` / `TapLeg`，完成使用 `Done`，腿上沿为 `0.82`。支持旁文件导入的插件可自动应用；1.0.16 需在「打开配置文件」中手工合入，并禁用再启用插件。
5. 映射故意不含 `thinking`，沿用默认 Thinking → Working（约 30 秒）及同一工作变体循环。删除旧的 `thinking` 覆盖项，勿将多组选项当作顺序列表；希望直接进入工作姿态时可设为 `["Working"]`。两种工作姿态含循环歌词文本，没有音频。

模型 Release 使用独立的 `model-<name>-<date>` 标签，不替换插件的 latest 发行版。更新运行文件时须在发布工作流中选择目标模型路径及 `MODEL_NAME`，设置新的 `MODEL_RELEASE` 标签；校验支持可选物理文件及两份配置旁文件。已发布版本不覆盖。

## 许可边界

插件代码的 MIT 许可不自动适用于本模型及其素材；使用和再分发须遵守素材权利人的授权。

## English

This branch distributes runtime models separately from the plugin. **gpt-little** contains 16 files, including ten motion clips and two plugin configuration sidecars; its entry is `gpt-little/gpt-little.model3.json`. **ds-h-v3** now contains 32 files, including two sidecars, with body taps mapped to `TapJump` and the leg threshold set to `0.82`. Its existing hair/Done alignment fixes are included; the older release remains available. For plugin 1.0.16, apply the sidecars manually and leave `animationMap.thinking` unset to retain the default Thinking-to-Working transition after about 30 seconds. No editor projects, source artwork, validation files, plugin installation files, or Cubism Editor are included. The plugin license does not automatically license the model artwork.
