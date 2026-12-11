import {
  Activity,
  Brain,
  Code2,
  Cog,
  Cpu,
  FileText,
  Gamepad2,
  GitBranch,
  Globe,
  HardDrive,
  Monitor,
  Network,
  Rocket,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  Figure,
  Flow,
  LayerStack,
  NodeBox,
  VArrow,
  type Layer,
} from './diagram-kit';

export function DataFlow() {
  return (
    <Figure
      title="一次 Sim2Sim 控制流"
      caption="MuJoCo 状态 → 48 维观测 → ONNX 策略 → 12 维动作 → PD → 关节力矩。"
    >
      <Flow
        steps={[
          {
            title: 'MuJoCo 状态',
            detail: '仿真器提供 base 状态、IMU、关节位置/速度。',
            tone: 'slate',
            tags: ['MuJoCo', '200 Hz'],
          },
          {
            title: '48 维观测',
            detail: 'base_lin_vel + base_ang_vel + projected_gravity + 关节项 + last_action + command。',
            tone: 'sky',
            tags: ['48-D', '本体感知'],
          },
          {
            title: 'ONNX 策略网络',
            detail: 'MLP 48→512→256→128→12（ELU），归一化嵌入模型。',
            tone: 'purple',
            tags: ['100 Hz', 'ONNX Runtime'],
          },
          {
            title: '12 维动作',
            detail: '目标 = 默认姿态 + 0.25 × 动作，按关节符号映射。',
            tone: 'emerald',
            tags: ['action_scale=0.25', 'clip 到关节限位'],
          },
          {
            title: 'PD 控制器',
            detail: '训练/仿真 Kd=0.5；实机当前 Kd=0.8 抑制振动。',
            tone: 'amber',
            tags: ['Kp=12', '200 Hz 目标'],
          },
          {
            title: 'MuJoCo 关节力矩',
            detail: 'PD 输出力矩，物理积分后进入下一帧。',
            tone: 'rose',
            tags: ['200 Hz CAN', '安全监控'],
          },
        ]}
      />
    </Figure>
  );
}

export function SystemArchitecture() {
  return (
    <Figure
      title="OpenDoge 六仓库协作"
      caption="硬件与描述提供模型，训练导出 ONNX，部署和浏览器仿真消费同一份策略。"
    >
      <div className="flex flex-col items-stretch">
        <div className="grid gap-3 sm:grid-cols-2">
          <NodeBox
            title="OpenDoge_hardware"
            detail="V1.1 CAD / STEP / 3MF、EL05、CHIWU、Orange Pi 5 资料。"
            tone="sky"
            icon={Wrench}
            tags={['409 parts', 'V1.1']}
          />
          <NodeBox
            title="OpenDoge_description"
            detail="URDF / MJCF / STL，RViz/Gazebo 可视化。"
            tone="emerald"
            icon={FileText}
            tags={['URDF', 'MJCF']}
          />
        </div>
        <VArrow />
        <NodeBox
          title="OpenDoge_train (mjlab)"
          detail="PPO + 课程学习 + 域随机化；6 个任务、4 个 baseline。"
          tone="purple"
          icon={Brain}
          tags={['mjlab 1.6', 'RSL-RL', 'Viser']}
        />
        <VArrow label="opendoge-export" />
        <NodeBox
          title="ONNX 策略"
          detail="48 维输入 / 12 维输出，归一化参数嵌入模型。"
          tone="amber"
          icon={GitBranch}
          tags={['48-D', '·onnx']}
        />
        <VArrow />
        <div className="grid gap-3 sm:grid-cols-2">
          <NodeBox
            title="OpenDoge_deploy (C++)"
            detail="ONNX CPU、4×CAN、安全阻尼、systemd 守护。"
            tone="rose"
            icon={Terminal}
            tags={['100/200/200 Hz', 'SocketCAN']}
          />
          <NodeBox
            title="OpenDogeRobotics.github.io"
            detail="MuJoCo WASM + ONNX Runtime Web + Three.js。"
            tone="sky"
            icon={Globe}
            tags={['浏览器', '零安装']}
          />
        </div>
        <VArrow />
        <NodeBox
          title="OpenDoge V1.1 实机"
          detail="12× EL05、Orange Pi 5、DM-IMU-L1、Xbox 手柄。"
          tone="slate"
          icon={Cpu}
          tags={['≈4.6 kg', '12 DoF']}
        />
      </div>
    </Figure>
  );
}

export function CloneOrder() {
  return (
    <Figure
      title="六个仓库的克隆顺序"
      caption="先读 origin；硬件按需；description 与 train 可并行；deploy 与浏览器仿真最后接入。"
    >
      <div className="flex flex-col items-center">
        <div className="w-full max-w-sm">
          <NodeBox
            title="1. OpenDoge_origin"
            detail="项目总览、开发计划、跨仓库契约。"
            tone="amber"
            icon={GitBranch}
            tags={['先读 README', '30 min']}
          />
        </div>
        <VArrow />
        <div className="grid w-full gap-3 sm:grid-cols-3">
          <NodeBox
            title="2. hardware"
            detail="机械 / CAD / 器件资料（按需）。"
            tone="sky"
            icon={Wrench}
            tags={['V1.1', '409 parts']}
          />
          <NodeBox
            title="3. description"
            detail="URDF / MJCF / STL。"
            tone="emerald"
            icon={FileText}
            tags={['ROS 1', 'RViz']}
          />
          <NodeBox
            title="4. train"
            detail="默认 mjlab 分支，训练 / baseline / 导出。"
            tone="purple"
            icon={Brain}
            tags={['mjlab', 'ONNX']}
          />
        </div>
        <VArrow />
        <div className="w-full max-w-md">
          <NodeBox
            title="5. OpenDoge_deploy"
            detail="非 ROS C++ 运行时、Sim2Sim、CAN、安全状态机。"
            tone="rose"
            icon={Terminal}
            tags={['C++17', '48-D']}
          />
        </div>
        <VArrow />
        <div className="grid w-full gap-3 sm:grid-cols-2">
          <NodeBox
            title="V1.1 实机"
            detail="EL05 × 12、CHIWU 4×CAN、DM-IMU-L1。"
            tone="slate"
            icon={Cpu}
            tags={['dry → damping → policy']}
          />
          <NodeBox
            title="6. 浏览器仿真器"
            detail="MuJoCo WASM + ONNX Runtime Web。"
            tone="sky"
            icon={Globe}
            tags={['零安装', '演示']}
          />
        </div>
      </div>
    </Figure>
  );
}

export function RepoDependencies() {
  return (
    <Figure
      title="仓库依赖关系"
      caption="描述包与硬件资料是底座，训练产出 ONNX，部署和浏览器仿真各自消费。"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NodeBox
          title="OpenDoge_hardware"
          detail="实机制造 / 器件资料。"
          tone="sky"
          icon={Wrench}
        />
        <NodeBox
          title="OpenDoge_description"
          detail="URDF / MJCF / STL。"
          tone="emerald"
          icon={FileText}
        />
      </div>
      <VArrow />
      <NodeBox
        title="OpenDoge_train (mjlab)"
        detail="训练 → 评估 → opendoge-export。"
        tone="purple"
        icon={Brain}
        tags={['PPO', 'baseline', 'ONNX']}
      />
      <VArrow label="ONNX 策略" />
      <div className="grid gap-3 sm:grid-cols-2">
        <NodeBox
          title="OpenDoge_deploy"
          detail="Sim2Sim → dry → damping → policy → 实机。"
          tone="rose"
          icon={Terminal}
          tags={['MuJoCo', 'SocketCAN']}
        />
        <NodeBox
          title="OpenDogeRobotics.github.io"
          detail="浏览器演示与快速对比。"
          tone="sky"
          icon={Monitor}
          tags={['WASM', 'ORT Web']}
        />
      </div>
    </Figure>
  );
}

const runtimeLayers: Layer[] = [
  {
    level: '输入层',
    title: '命令 / IMU / CAN',
    description:
      '手柄 bridge 写命令文件，IMU bridge 写 IMU 状态文件，CAN 反馈来自 12 个 EL05。',
    tags: ['/tmp/opendoge_command.state', '/tmp/opendoge_imu.state', 'can0–can3'],
    tone: 'sky',
    icon: Gamepad2,
  },
  {
    level: '运行时',
    title: 'opendoge_deploy（C++17 单进程）',
    description:
      '100 Hz 48 维观测 + ONNX；200 Hz 目标更新；200 Hz CAN 运控帧；状态机与安全检查。',
    tags: ['100 Hz 推理', '200 Hz 目标', '200 Hz CAN', 'DampingFault'],
    tone: 'purple',
    icon: Cpu,
  },
  {
    level: '输出层',
    title: '12× EL05 + 状态',
    description:
      '4 路 CAN 各带一条腿；状态 JSON 每秒输出；退出时阻尼 burst / COMM_STOP。',
    tags: ['EL05 q/dq/tau/kp/kd', 'watchdog 0x7028', 'systemd'],
    tone: 'emerald',
    icon: Network,
  },
];

export function RuntimeLayers() {
  return (
    <Figure
      title="非 ROS 运行时数据流"
      caption="输入是文件与 SocketCAN，运行时是单进程 C++，输出是 12 个电机的运控帧。"
    >
      <LayerStack layers={runtimeLayers} />
    </Figure>
  );
}

export function HardwareTopology() {
  return (
    <Figure
      title="V1.1 整机拓扑"
      caption="Orange Pi 5 通过 CHIWU 4×CAN 连接四条腿；IMU、手柄和电源是独立输入。"
    >
      <div className="grid gap-5 lg:grid-cols-[1.55fr_1fr]">
        <div className="flex flex-col">
          <NodeBox
            title="Orange Pi 5（RK3588S）"
            detail="Ubuntu + opendoge_deploy。"
            tone="purple"
            icon={Cpu}
            tags={['USB', 'systemd']}
          />
          <VArrow label="USB" />
          <NodeBox
            title="CHIWU 4×CAN"
            detail="原生 SocketCAN，经典 CAN 1 Mbps。"
            tone="sky"
            icon={Network}
            tags={['can0', 'can1', 'can2', 'can3']}
          />
          <VArrow label="每条腿 3 个电机" />
          <div className="grid grid-cols-2 gap-3">
            {[
              { leg: 'FL 左前', can: 'can0', ids: '1 / 2 / 3' },
              { leg: 'FR 右前', can: 'can1', ids: '4 / 5 / 6' },
              { leg: 'RL 左后', can: 'can2', ids: '7 / 8 / 9' },
              { leg: 'RR 右后', can: 'can3', ids: '10 / 11 / 12' },
            ].map((item) => (
              <NodeBox
                key={item.leg}
                title={item.leg}
                detail={`${item.can} · 电机 ${item.ids}`}
                tone="emerald"
                icon={Cog}
                tags={['hip', 'thigh', 'calf']}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <NodeBox
            title="DM-IMU-L1"
            detail="USB 虚拟串口 921600，安装在 base_link 中心。"
            tone="amber"
            icon={Activity}
            tags={['gyro', 'projected_gravity']}
          />
          <NodeBox
            title="Xbox 兼容 2.4G 手柄"
            detail="写入命令文件：vx / vy / yaw_rate / active / estop。"
            tone="sky"
            icon={Gamepad2}
            tags={['/tmp/opendoge_command.state']}
          />
          <NodeBox
            title="电池 / DC-DC"
            detail="以 OpenDoge_hardware 最新 BOM 为准。"
            tone="slate"
            icon={HardDrive}
            tags={['BOM 待发布']}
          />
        </div>
      </div>
    </Figure>
  );
}

const hardwareLayers: Layer[] = [
  {
    level: 'Layer 1.5',
    title: '主控层',
    description: 'Orange Pi 5（RK3588S），Ubuntu，运行 opendoge_deploy。',
    tags: ['ONNX 推理', 'CAN', '安全状态机'],
    tone: 'purple',
    icon: Cpu,
  },
  {
    level: 'Layer 1.4',
    title: '通信网关层',
    description: 'CHIWU 4×CAN，原生 SocketCAN，经典 CAN 1 Mbps。',
    tags: ['can0–can3', '每条腿一路'],
    tone: 'sky',
    icon: Network,
  },
  {
    level: 'Layer 1.3',
    title: '传感层',
    description: 'DM-IMU-L1 六轴 IMU，USB 虚拟串口 921600 bps。',
    tags: ['projected_gravity', 'base_ang_vel'],
    tone: 'amber',
    icon: Activity,
  },
  {
    level: 'Layer 1.2',
    title: '驱动层',
    description: '12× EL05 / RobStride，6 N·m；小腿 1.5:1，关节侧约 9 N·m。',
    tags: ['q/dq/tau/kp/kd', '位置/速度/力矩'],
    tone: 'emerald',
    icon: Cog,
  },
  {
    level: 'Layer 1.1',
    title: '机械结构层',
    description: '409 个 SolidWorks 零件，12 DOF，整机约 4.6 kg，站立高度约 0.16 m。',
    tags: ['PLA/PETG/尼龙', 'CNC 铝', 'TPU 足端'],
    tone: 'slate',
    icon: Wrench,
  },
];

export function HardwareLayers() {
  return (
    <Figure
      title="硬件五层架构"
      caption="从机械结构到主控，每一层都有明确接口和 V1.1 规格。"
    >
      <LayerStack layers={hardwareLayers} />
    </Figure>
  );
}

export function SignalFlow() {
  return (
    <Figure
      title="关键信号流"
      caption="命令、IMU 和 CAN 反馈进入运行时，48 维观测经策略和 PD 变成 CAN 运控帧。"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <NodeBox
          title="12 个 EL05"
          detail="CAN 帧：q / dq / tau / kp / kd。"
          tone="emerald"
          icon={Cog}
          tags={['can0–can3']}
        />
        <NodeBox
          title="DM-IMU-L1"
          detail="USB 虚拟串口，gyro + projected_gravity。"
          tone="amber"
          icon={Activity}
          tags={['921600']}
        />
        <NodeBox
          title="Xbox 手柄"
          detail="命令文件：vx / vy / yaw_rate / estop。"
          tone="sky"
          icon={Gamepad2}
          tags={['文件输入']}
        />
      </div>
      <VArrow />
      <NodeBox
        title="SocketCAN + 串口 + 文件输入"
        detail="opendoge_deploy 在推理前 drain CAN 并重读 IMU，减少观测年龄。"
        tone="slate"
        icon={Terminal}
        tags={['非阻塞 drain', 'staleness 检查']}
      />
      <VArrow />
      <div className="rounded-xl border border-fd-border bg-fd-secondary p-3">
        <p className="mb-3 text-sm font-semibold text-fd-foreground">
          opendoge_deploy（C++17 单进程）
        </p>
        <Flow
          horizontal
          steps={[
            {
              title: '48 维观测',
              detail: '本体感知',
              tone: 'sky',
              tags: ['100 Hz'],
            },
            {
              title: 'ONNX 推理',
              detail: 'MLP 48→12',
              tone: 'purple',
              tags: ['CPU'],
            },
            {
              title: 'PD 目标',
              detail: '默认姿态 + 0.25 × 动作',
              tone: 'amber',
              tags: ['200 Hz'],
            },
          ]}
        />
        <p className="mt-3 text-xs text-fd-muted-foreground">
          12 维关节目标 → EL05 运控帧 → CAN。
        </p>
      </div>
      <VArrow />
      <NodeBox
        title="电机执行"
        detail="4 路 CAN 各带一条腿；安全监控可随时切到阻尼。"
        tone="rose"
        icon={Cog}
        tags={['DampingFault', 'COMM_STOP']}
      />
    </Figure>
  );
}
