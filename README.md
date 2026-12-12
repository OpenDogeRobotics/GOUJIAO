# 精品大狗不可能不教（《狗叫教程》）

> OpenDoge 全栈开源四足机器人中文教程。

---

## OpenDoge 是什么

OpenDoge（OpenDog V1.1）是一台 **12 自由度小型四足机器人**，也是一套把「造一台、训一只、跑起来」全部开源的全栈工程：

**SolidWorks 结构 → URDF/MJCF 描述 → mjlab 强化学习训练 → ONNX 导出 → 非 ROS C++17 实机部署 → 浏览器仿真**

它不是开箱即用的商业整机，而是教育级的全栈整合——从零件、模型、训练到部署，每一层都能拿到源码、都能修改。代价是自己装配和调试，收益是真正理解每一个环节。

### 机器人规格

| 项目 | 参数 |
|------|------|
| 型号 | OpenDoge / OpenDog V1.1 |
| 构型 | 12 DoF：4 条腿 ×（hip / thigh / calf），足端固定 |
| 整机质量 | ≈ 4.6 kg（V1.1 MJCF 建模值） |
| 站立高度 | ≈ 0.16 m |
| 关节驱动 | 12 × EL05（RobStride）6 N·m；小腿 1.5:1 减速，关节侧 9 N·m |
| 机载计算 | Orange Pi 5（RK3588S） |
| 传感与通信 | DM-IMU-L1、赤乌 CHIWU 4 × CAN（SocketCAN，1 Mbps）、Xbox 兼容手柄 |
| 结构工艺 | 3D 打印（PLA / PETG / 尼龙）或 CNC 铝；足端 TPU / 橡胶 |

### 六个子仓库

| 顺序 | 仓库 | 职责 |
|------|------|------|
| 1 | [OpenDoge_origin](https://github.com/OpenDogeRobotics/OpenDoge_origin) | 项目总览、开发计划、跨仓库契约 |
| 2 | [OpenDoge_hardware](https://github.com/OpenDogeRobotics/OpenDoge_hardware) | 机械 CAD / STEP / 3MF、器件资料 |
| 3 | [OpenDoge_description](https://github.com/OpenDogeRobotics/OpenDoge_description) | URDF、STL、MJCF、RViz / MuJoCo 模型 |
| 4 | [OpenDoge_train](https://github.com/OpenDogeRobotics/OpenDoge_train) | mjlab 训练、baseline、Viser、ONNX 导出 |
| 5 | [OpenDoge_deploy](https://github.com/OpenDogeRobotics/OpenDoge_deploy) | C++17 实机运行时、CAN、systemd、Web 控制台 |
| 6 | [OpenDogeRobotics.github.io](https://github.com/OpenDogeRobotics/OpenDogeRobotics.github.io) | 浏览器仿真（MuJoCo WASM + ONNX Runtime Web） |

### 训练 / 部署契约

- **观测**：48 维 —— `base_lin_vel(3) + base_ang_vel(3) + projected_gravity(3) + joint_pos_rel(12) + joint_vel_rel(12) + last_action(12) + command(3)`
- **动作**：12 维，`target = default_pos + 0.25 × action`
- **默认姿态**：`(hip 0, thigh 0.8, calf -1.6)` × 4
- **PD**：`Kp=12`，`Kd=0.5`（训练/仿真）/ `0.8`（实机抑制振动）
- **频率**：策略 100 Hz → 目标 200 Hz → CAN 200 Hz
- **策略网络**：MLP 48→512→256→128→12（ELU）
- 旧 49 维策略与当前 48 维运行时不兼容，仅作历史保留

### 项目状态（2026-11）

- ✅ 机械 V1.1、URDF/MJCF、mjlab 训练主线、Sim2Sim、48 维部署运行时、浏览器仿真
- 🟡 实机 RL 行走调试中（高频振荡、CAN 反馈时序、IMU 噪声）
- ⬜ 完整 BOM 与装配文档整理中

---

## 《狗叫教程》讲什么

本仓库是配套的中文教程站，共 **30 篇内容**（教程首页 + 29 篇章节），按学习顺序分为五章：

| 章节 | 篇数 | 内容 |
|------|------|------|
| 快速入门 | 9 | 行业全景、知识地图、学习路线、项目选型、六仓库 clone、工具链、仿真首次运行 |
| 硬件篇 | 5 | 系统架构、机械结构、执行器、传感器、硬件拓扑 |
| 软件篇 | 5 | 软件架构、通信协议、ROS 集成、固件源码精读 |
| 控制算法 | 5 | 运动学、步态规划、平衡控制与状态估计、MPC/WBC |
| AI 与具身智能 | 5 | 强化学习、模仿学习、训练调参、视觉感知 |

教程强调**可复现**：命令、代码和参数都对应 OpenDoge 当前主线（mjlab 1.6 + RSL-RL PPO、非 ROS C++17 部署），旧 Isaac Gym / ROS2 / 49 维内容会明确标注为历史版本。

- 只想先体验：打开[在线仿真器](https://opendogerobotics.github.io/)，浏览器里直接跑策略；
- 想跟着教程操作：打开[OpenDoge 教程网站](https://opendogerobotics.github.io/GOUJIAO/)；
- 想从零学：从 `content/docs/01-quick-start/` 开始按顺序阅读；
- 想直接上手训练：看 `05-ai` 与 `OpenDoge_train` 仓库。

---

## 本地运行

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

AI 问答为可选功能，需在 `.env.local` 配置 `OPENROUTER_API_KEY`；站内搜索和文档阅读不依赖它。

---

## 相关链接

- 教程仓库：<https://github.com/OpenDogeRobotics/GOUJIAO>
- 教程网站：<https://opendogerobotics.github.io/GOUJIAO/>
- 项目总览：[OpenDoge_origin](https://github.com/OpenDogeRobotics/OpenDoge_origin)
- 在线仿真器：<https://opendogerobotics.github.io/>
- 问题反馈：欢迎提交 Issue / PR，附上系统、命令、完整报错和相关仓库的 commit

---

## 许可

教程仓库暂未附带独立 `LICENSE`，引用、转载或商用内容前请联系维护者确认授权。OpenDoge 各子仓库按各自许可证发布（训练/部署/仿真为 Apache-2.0，description 为 BSD，硬件资料使用前请阅读 `OpenDoge_hardware` 仓库说明）。
