# 蜂蜜熊 iOS 版（Honey Bear for iOS）

一只原创的蜂蜜熊桌宠，用 Capacitor 把 KuroCat 的网页引擎包成 iPhone App。
iOS 不允许悬浮在别的 App 上，也不允许监听全局键盘，所以所有互动都在 App 里：

- 摸头：手指在小熊头上来回滑
- 点鼻子 / 下巴 / 肚子：会有不同反应
- 点画面里的键盘：小熊按那个键
- 在底部输入框打字（中英文都可以）：小熊跟着拍键盘
- 右上角可以切换 蜂蜜熊 / 小黑猫 / 布偶猫，或者关声音

相关文件：`src/honeyBear.ts`（小熊外观）、`ios.html` + `src/iosEntry.ts` + `src/ios.css`（App 页面）、`capacitor.config.ts`、`ios/`（Xcode 工程）。

## 在 Mac 上跑起来

需要：Xcode（App Store 免费下载）、Node.js 20+（https://nodejs.org）。

```bash
git clone https://github.com/maxg33888/kurocat.git
cd kurocat
git checkout honey-bear-ios
npm install
npm run ios:sync     # 打包网页并复制进 iOS 工程
npm run ios:open     # 用 Xcode 打开
```

只想先在浏览器看效果：`npm run dev:ios-web`。

## 装到自己的 iPhone

1. iPhone 用数据线连 Mac，iPhone 上「设置 → 隐私与安全性 → 开发者模式」打开（iOS 16+）。
2. Xcode 左侧点 **App**（蓝色图标）→ **Signing & Capabilities**：
   - Team：选你的 Apple ID（没有就点 Add Account 登录）
   - Bundle Identifier：改成独一无二的，比如 `com.你的名字.honeybear`
3. 顶部选择你的 iPhone，按 ▶︎ 运行。
4. 第一次打开如果提示「不受信任的开发者」：iPhone 上「设置 → 通用 → VPN 与设备管理」里信任你的 Apple ID。

## 给朋友装

| 方式 | 费用 | 朋友那边 | 限制 |
| --- | --- | --- | --- |
| 免费 Apple ID 直装 | 免费 | 手机要拿到你的 Mac 前用数据线装 | 7 天后失效，要重新装 |
| **TestFlight（推荐）** | Apple 开发者账号 99 美元/年 | 装 TestFlight App，点你发的链接就能装 | 每个版本 90 天有效，更新时重新上传即可 |
| Ad Hoc 安装包 | 同上 99 美元/年 | 你先登记她手机的 UDID，再发 .ipa 给她 | 比较繁琐 |

TestFlight 步骤（有开发者账号后）：Xcode 菜单 **Product → Archive** → **Distribute App → TestFlight & App Store** 上传 →
在 App Store Connect 的 TestFlight 页面建一个「外部测试」组，生成公开链接发给朋友。外部测试第一次会有 Apple 的简单审核（一般一天内）。

## 改小熊的样子

编辑 `src/honeyBear.ts` 里的颜色和形状参数（耳朵、眼睛、腮红、胖瘦等），然后 `npm run ios:sync` 再在 Xcode 里 ▶︎。

## 关于版权

小熊是原创形象，没有使用迪士尼的小熊维尼造型、配色或名字。如果以后要上架 App Store，也请保持原创，不要加 "Winnie the Pooh" 名字或迪士尼的红衣服造型。
