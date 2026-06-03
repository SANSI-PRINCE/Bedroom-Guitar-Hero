<<<<<<< HEAD
# Guitar Musical Engine v2

这个版本解决两个问题：

1. `index.html` 可以直接双击打开并运行。
2. 同时保留 `core/` 和 `exercises/` 的模块化源码目录，方便后续继续拆分。

## 当前使用方式

直接双击：

```text
index.html
```

即可运行当前随机发射练习。

## 目录说明

```text
guitar-musical-engine-v2/
├─ index.html                    可直接双击运行的完整版本
├─ styles.css                    后续模块化开发用
├─ main.js                       后续模块化开发入口
├─ core/
│  ├─ theory.js                  音级、调外音、音程
│  ├─ fretboard.js               弦、品、坐标
│  └─ renderer.js                SVG 渲染占位
└─ exercises/
   └─ degreeLaunch.js            随机发射练习占位
```

## 为什么 index.html 不是目录？

`index.html` 是网页入口文件，不是文件夹目录。真正的目录是整个 `guitar-musical-engine-v2/` 文件夹。

如果你想看代码结构，请在 VS Code 中打开整个文件夹，而不是只打开 `index.html`。
=======
# Bedroom-Guitar-Hero
This is a great tool for guitar player to learn more about their instruments.
>>>>>>> 55e316730a2b76949f4b8c8ffdce575c2337d4a9
