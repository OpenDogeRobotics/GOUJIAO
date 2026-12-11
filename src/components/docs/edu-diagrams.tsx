import {
  Activity,
  Brain,
  Camera,
  Cog,
  Cpu,
  Eye,
  Gauge,
  Gamepad2,
  Monitor,
  Network,
  Play,
  RotateCcw,
  Target,
  Wrench,
  Zap,
} from 'lucide-react';
import {
  Figure,
  Flow,
  NodeBox,
  VArrow,
} from './diagram-kit';

const legNames = ['FL', 'FR', 'RL', 'RR'] as const;

type Gait = {
  name: string;
  badge: string;
  phases: number[];
  duty: number;
  note: string;
};

const gaits: Gait[] = [
  {
    name: 'Walk（四拍）',
    badge: 'β = 0.75',
    phases: [0, 0.25, 0.5, 0.75],
    duty: 0.75,
    note: '低速、稳定，适合不平整地形',
  },
  {
    name: 'Trot（对角小跑）',
    badge: 'β = 0.5',
    phases: [0, 0.5, 0.5, 0],
    duty: 0.5,
    note: 'OpenDoge 默认步态，速度与稳定性平衡',
  },
  {
    name: 'Pace（同侧溜蹄）',
    badge: 'β = 0.5',
    phases: [0, 0.5, 0, 0.5],
    duty: 0.5,
    note: '同侧腿同步，适合高速直线',
  },
  {
    name: 'Bound（前后成对）',
    badge: 'β ≈ 0.4',
    phases: [0, 0, 0.5, 0.5],
    duty: 0.5,
    note: '前后腿成对，带腾空相，适合跨越',
  },
];

function stanceSegments(phase: number, duty: number) {
  const end = phase + duty;
  if (end <= 1) {
    return [{ left: phase * 100, width: duty * 100 }];
  }
  return [
    { left: phase * 100, width: Math.max(0, (1 - phase) * 100) },
    { left: 0, width: Math.max(0, (end - 1) * 100) },
  ];
}

export function GaitTimelines() {
  return (
    <Figure
      title="四种步态的相位与着地窗口"
      caption="绿色 = 着地（stance），灰色 = 摆动（swing）。横轴为归一化周期 0–100%。"
    >
      <div className="space-y-5">
        {gaits.map((gait) => (
          <div key={gait.name}>
            <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-sm font-semibold text-fd-foreground">{gait.name}</p>
              <div className="flex items-center gap-2">
                <span className="rounded-md border border-fd-border bg-fd-secondary px-1.5 py-0.5 font-mono text-[10px] text-fd-muted-foreground">
                  {gait.badge}
                </span>
                <span className="text-[11px] text-fd-muted-foreground">{gait.note}</span>
              </div>
            </div>
            <div className="grid grid-cols-[2.2rem_1fr] items-center gap-x-2 gap-y-1.5">
              {legNames.map((leg, index) => (
                <div key={leg} className="contents">
                  <span className="font-mono text-[10px] text-fd-muted-foreground">
                    {leg}
                  </span>
                  <div className="relative h-5 overflow-hidden rounded-md border border-fd-border bg-fd-secondary">
                    {stanceSegments(gait.phases[index], gait.duty).map(
                      (segment, segmentIndex) => (
                        <span
                          key={segmentIndex}
                          className="absolute inset-y-0 bg-emerald-500/70"
                          style={{
                            left: `${segment.left}%`,
                            width: `${segment.width}%`,
                          }}
                        />
                      ),
                    )}
                  </div>
                </div>
              ))}
              <span />
              <div className="relative mt-1 flex justify-between text-[9px] text-fd-muted-foreground">
                {['0', '25%', '50%', '75%', '100%'].map((label) => (
                  <span key={label}>{label}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-fd-border pt-3 text-[10px] text-fd-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm bg-emerald-500/70" />
          着地
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm border border-fd-border bg-fd-secondary" />
          摆动
        </span>
      </div>
    </Figure>
  );
}

export function GaitTimeline({
  name,
}: {
  name: 'walk' | 'trot' | 'pace' | 'bound';
}) {
  const gait = gaits.find((item) =>
    item.name.toLowerCase().startsWith(name),
  );
  if (!gait) return null;

  return (
    <Figure
      title={`${gait.name} 相位`}
      caption={`${gait.note}；绿色 = 着地，灰色 = 摆动。`}
    >
      <div className="grid grid-cols-[2.2rem_1fr] items-center gap-x-2 gap-y-1.5">
        {legNames.map((leg, index) => (
          <div key={leg} className="contents">
            <span className="font-mono text-[10px] text-fd-muted-foreground">{leg}</span>
            <div className="relative h-5 overflow-hidden rounded-md border border-fd-border bg-fd-secondary">
              {stanceSegments(gait.phases[index], gait.duty).map(
                (segment, segmentIndex) => (
                  <span
                    key={segmentIndex}
                    className="absolute inset-y-0 bg-emerald-500/70"
                    style={{
                      left: `${segment.left}%`,
                      width: `${segment.width}%`,
                    }}
                  />
                ),
              )}
            </div>
          </div>
        ))}
        <span />
        <div className="relative mt-1 flex justify-between text-[9px] text-fd-muted-foreground">
          {['0', '25%', '50%', '75%', '100%'].map((label) => (
            <span key={label}>{label}</span>
          ))}
        </div>
      </div>
    </Figure>
  );
}

function SupportSvg({
  title,
  note,
  contacts,
  polygon,
  com = true,
}: {
  title: string;
  note: string;
  contacts: [boolean, boolean, boolean, boolean];
  polygon?: string;
  com?: boolean;
}) {
  return (
    <div className="rounded-xl border border-fd-border bg-fd-card p-3">
      <p className="text-xs font-semibold text-fd-foreground">{title}</p>
      <svg viewBox="0 0 200 120" className="mt-1 w-full" aria-hidden>
        {polygon && (
          <polygon
            points={polygon}
            className="fill-emerald-500/15 stroke-emerald-500/60"
            strokeWidth="1.5"
          />
        )}
        <circle cx="55" cy="30" r="5" fill={contacts[0] ? '#10b981' : 'none'} stroke="#64748b" strokeDasharray={contacts[0] ? '0' : '3 2'} />
        <circle cx="145" cy="30" r="5" fill={contacts[1] ? '#10b981' : 'none'} stroke="#64748b" strokeDasharray={contacts[1] ? '0' : '3 2'} />
        <circle cx="55" cy="92" r="5" fill={contacts[2] ? '#10b981' : 'none'} stroke="#64748b" strokeDasharray={contacts[2] ? '0' : '3 2'} />
        <circle cx="145" cy="92" r="5" fill={contacts[3] ? '#10b981' : 'none'} stroke="#64748b" strokeDasharray={contacts[3] ? '0' : '3 2'} />
        <text x="30" y="22" fill="currentColor" fontSize="10">FL</text>
        <text x="158" y="22" fill="currentColor" fontSize="10">FR</text>
        <text x="30" y="108" fill="currentColor" fontSize="10">RL</text>
        <text x="158" y="108" fill="currentColor" fontSize="10">RR</text>
        {com && <circle cx="100" cy="61" r="5" className="fill-amber-500" />}
        {com && (
          <text x="108" y="65" fill="currentColor" fontSize="9">
            CoM
          </text>
        )}
      </svg>
      <p className="mt-1 text-[11px] leading-relaxed text-fd-muted-foreground">{note}</p>
    </div>
  );
}

export function BalanceDiagrams() {
  return (
    <Figure
      title="支撑多边形与 CoM"
      caption="绿色实心 = 着地，虚线圆 = 摆动；CoM 的投影必须落在支撑区域内。"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <SupportSvg
          title="四足着地"
          contacts={[true, true, true, true]}
          polygon="55,30 145,30 145,92 55,92"
          note="支撑多边形 = 矩形，静态稳定裕度最大。"
        />
        <SupportSvg
          title="对角支撑（Trot）"
          contacts={[true, false, false, true]}
          polygon="55,30 145,92"
          note="FL + RR 着地，支撑区域退化为对角线；动态平衡工作。"
        />
        <SupportSvg
          title="前后支撑（Bound）"
          contacts={[true, true, false, false]}
          polygon="55,30 145,30"
          note="FL + FR 着地，支撑区域退化为前缘线段，稳定性最差。"
        />
        <div className="rounded-xl border border-fd-border bg-fd-card p-3">
          <p className="text-xs font-semibold text-fd-foreground">CoM 与虚拟弹簧</p>
          <svg viewBox="0 0 200 120" className="mt-1 w-full" aria-hidden>
            <line x1="30" y1="100" x2="170" y2="100" className="stroke-slate-500/60" strokeWidth="2" />
            <circle cx="100" cy="38" r="6" className="fill-amber-500" />
            <line x1="100" y1="44" x2="65" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
            <line x1="100" y1="44" x2="100" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
            <line x1="100" y1="44" x2="135" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
            <text x="110" y="34" fill="currentColor" fontSize="10">CoM</text>
            <text x="34" y="112" fill="currentColor" fontSize="9">足端</text>
          </svg>
          <p className="mt-1 text-[11px] leading-relaxed text-fd-muted-foreground">
            SLIP / 虚拟弹簧把腿看成可压缩的支撑，CoM 在支撑点上方摆动。
          </p>
        </div>
      </div>
    </Figure>
  );
}

export function ControlHierarchy() {
  return (
    <Figure
      title="MPC + WBC 分层控制"
      caption="从决策到电机力矩，频率逐层提高。当前 OpenDoge 主线是 RL 端到端，这里是传统控制参考。"
    >
      <Flow
        steps={[
          {
            title: '决策层：去哪里？',
            detail: '路径规划 / 目标速度。',
            tone: 'slate',
            tags: ['10 Hz', '参考 base 速度'],
          },
          {
            title: 'MPC 层：未来 1 秒怎么走？',
            detail: '单刚体动力学 + 滚动优化。',
            tone: 'sky',
            tags: ['50–100 Hz', '期望地面反作用力'],
          },
          {
            title: 'WBC 层：12 个关节怎么出力矩？',
            detail: '全刚体动力学 + QP 优化。',
            tone: 'amber',
            tags: ['500–1000 Hz', '12 维关节力矩'],
          },
          {
            title: 'PD 控制层：电机怎么动？',
            detail: '位置环 + 速度环，输出 CAN 帧。',
            tone: 'emerald',
            tags: ['1000–10000 Hz', 'EL05 运控帧'],
          },
        ]}
      />
    </Figure>
  );
}

export function RlLoop() {
  return (
    <Figure
      title="强化学习闭环"
      caption="环境把观测给策略，策略输出动作；物理仿真返回奖励和下一帧观测。"
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <NodeBox
          title="环境（MuJoCo / 实机）"
          detail="物理仿真或真实机器人；输出观测与奖励。"
          tone="emerald"
          icon={Play}
          tags={['obs', 'reward']}
        />
        <NodeBox
          title="智能体（策略网络）"
          detail="MLP actor-critic；输出 12 维动作。"
          tone="purple"
          icon={Brain}
          tags={['PPO', '12-D action']}
        />
      </div>
      <div className="mt-3 grid gap-2 rounded-xl border border-fd-border bg-fd-secondary p-3 text-[11px] text-fd-muted-foreground sm:grid-cols-3">
        <span>环境 → 智能体：观测 obs</span>
        <span>智能体 → 环境：动作 action</span>
        <span>环境 → 智能体：奖励 reward</span>
      </div>
      <p className="mt-3 flex items-center gap-2 text-xs text-fd-muted-foreground">
        <RotateCcw className="size-3.5" />
        每轮 rollout 后更新策略，再重新采样。
      </p>
    </Figure>
  );
}

export function ImuPrinciple() {
  return (
    <Figure
      title="IMU 数据链路"
      caption="加速度计、陀螺仪和可选磁力计经过姿态融合，输出姿态角与角速度。"
    >
      <div className="space-y-2">
        {[
          ['加速度计', 'ax / ay / az', '三轴加速度（m/s²）', 'sky'],
          ['陀螺仪', 'gx / gy / gz', '三轴角速度（rad/s）', 'emerald'],
          ['磁力计（可选）', 'mx / my / mz', '三轴磁场强度', 'amber'],
          ['姿态融合', 'roll / pitch / yaw', '滤波后的姿态角', 'purple'],
        ].map(([name, raw, output, tone]) => (
          <div
            key={name}
            className="grid items-center gap-2 rounded-lg border border-fd-border bg-fd-card px-3 py-2 sm:grid-cols-[7rem_1fr_1fr]"
          >
            <span className="text-xs font-semibold text-fd-foreground">{name}</span>
            <span className="font-mono text-[11px] text-fd-muted-foreground">{raw}</span>
            <span className="text-[11px] text-fd-muted-foreground">{output}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function ImuMounting() {
  return (
    <Figure
      title="IMU 安装位置"
      caption="尽量安装在 base_link 几何中心，X 轴对齐前进方向，Z 轴向上。"
    >
      <div className="relative mx-auto h-52 w-full max-w-md rounded-2xl border border-fd-border bg-fd-secondary">
        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1">
          <span className="flex size-10 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/10">
            <Activity className="size-4 text-amber-500" />
          </span>
          <span className="text-xs font-semibold text-fd-foreground">DM-IMU-L1</span>
          <span className="text-[10px] text-fd-muted-foreground">几何中心</span>
        </span>
        <span className="absolute left-4 top-3 flex items-center gap-1 text-[10px] text-fd-muted-foreground">
          <span className="h-px w-8 bg-fd-muted-foreground" /> X 前进
        </span>
        <span className="absolute bottom-3 left-4 flex items-center gap-1 text-[10px] text-fd-muted-foreground">
          <span className="h-px w-8 bg-fd-muted-foreground" /> Y 向左
        </span>
        <span className="absolute right-4 top-3 flex items-center gap-1 text-[10px] text-fd-muted-foreground">
          Z 向上 ↑
        </span>
      </div>
    </Figure>
  );
}

export function VisionPipeline() {
  return (
    <Figure
      title="视觉感知链路（未来扩展参考）"
      caption="当前 V1.1 未集成视觉；下面是 D435i 接入后的数据流。"
    >
      <Flow
        steps={[
          {
            title: 'D435i 相机',
            detail: 'RGB + Depth + 内置 IMU。',
            tone: 'sky',
            icon: Camera,
            tags: ['USB', '30 Hz'],
          },
          {
            title: '三路数据',
            detail: 'RGB 检测障碍物；Depth 生成高程图；IMU 做视觉惯性里程计。',
            tone: 'emerald',
            tags: ['RGB', 'Depth', 'IMU'],
          },
          {
            title: '高程图（H×W）',
            detail: '把深度投影到机器人前方地面，形成局部地形高度图。',
            tone: 'amber',
            tags: ['40×40 网格', '地形感知'],
          },
          {
            title: 'RL 策略网络',
            detail: '视觉特征 + 本体感知 → 12 维关节目标。',
            tone: 'purple',
            icon: Brain,
            tags: ['视觉编码器', '策略'],
          },
        ]}
      />
    </Figure>
  );
}

export function ElevationMap() {
  return (
    <Figure
      title="高程图示意"
      caption="把相机深度投影到地面网格；台阶会在高度图上形成一个凸起。"
    >
      <svg viewBox="0 0 320 160" className="w-full" aria-hidden>
        <line x1="30" y1="130" x2="300" y2="130" stroke="currentColor" opacity="0.25" />
        <line x1="30" y1="130" x2="30" y2="20" stroke="currentColor" opacity="0.25" />
        <path
          d="M30 130 L120 130 L120 80 L230 80 L230 130 L300 130"
          fill="rgba(16,185,129,0.15)"
          stroke="#10b981"
          strokeWidth="2"
        />
        <rect x="120" y="80" width="110" height="50" fill="rgba(16,185,129,0.12)" stroke="#10b981" strokeWidth="1" />
        <text x="136" y="105" fill="currentColor" fontSize="10">台阶</text>
        <text x="10" y="30" fill="currentColor" fontSize="9">高度</text>
        <text x="280" y="145" fill="currentColor" fontSize="9">距离</text>
      </svg>
      <p className="mt-2 text-xs text-fd-muted-foreground">
        高度图作为观测输入，策略可以提前抬腿或减速。
      </p>
    </Figure>
  );
}

export function TfTree() {
  return (
    <Figure
      title="TF 树"
      caption="base_link 下挂 4 条腿，每条腿依次是 hip → thigh → calf → foot。"
    >
      <div className="mb-3 flex justify-center">
        <NodeBox title="base_link" tone="slate" className="w-40 text-center" />
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {['FL', 'FR', 'RL', 'RR'].map((leg) => (
          <div key={leg} className="rounded-xl border border-fd-border bg-fd-card p-2">
            <p className="mb-2 text-center font-mono text-[11px] font-semibold text-fd-foreground">
              {leg}
            </p>
            <div className="space-y-1 text-center font-mono text-[10px] text-fd-muted-foreground">
              <p className="rounded border border-fd-border bg-fd-secondary px-1 py-1">hip</p>
              <p className="text-center text-fd-border">↓</p>
              <p className="rounded border border-fd-border bg-fd-secondary px-1 py-1">thigh</p>
              <p className="text-center text-fd-border">↓</p>
              <p className="rounded border border-fd-border bg-fd-secondary px-1 py-1">calf</p>
              <p className="text-center text-fd-border">↓</p>
              <p className="rounded border border-emerald-500/30 bg-emerald-500/10 px-1 py-1 text-emerald-600 dark:text-emerald-400">
                foot
              </p>
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function CameraPipeline() {
  return (
    <Figure
      title="视觉硬件链路（未来参考）"
      caption="D435i 通过 USB 接入 Orange Pi 5，再由 CAN 驱动 12 个电机。"
    >
      <Flow
        horizontal
        steps={[
          {
            title: 'D435i',
            detail: 'RGB + Depth + IMU',
            tone: 'sky',
            icon: Camera,
            tags: ['USB'],
          },
          {
            title: 'Orange Pi 5',
            detail: '视觉推理 / 策略',
            tone: 'purple',
            icon: Cpu,
            tags: ['RK3588S'],
          },
          {
            title: '12 个电机',
            detail: 'CHIWU 4×CAN',
            tone: 'emerald',
            icon: Cog,
            tags: ['can0–can3'],
          },
        ]}
      />
    </Figure>
  );
}

export function VisionFeatures() {
  return (
    <Figure
      title="视觉特征 → 策略 → 动作"
      caption="RGB/Depth 经 CNN 编码成视觉特征，再与本体感知拼接后送入策略网络。"
    >
      <Flow
        steps={[
          {
            title: 'RGB + Depth',
            tone: 'sky',
            icon: Camera,
            tags: ['视觉输入'],
          },
          {
            title: 'CNN Encoder',
            detail: 'ResNet-18 或轻量视觉编码器。',
            tone: 'emerald',
            tags: ['视觉特征'],
          },
          {
            title: 'MLP / LSTM',
            detail: '视觉特征 + 本体感知 → 策略。',
            tone: 'purple',
            icon: Brain,
            tags: ['策略'],
          },
          {
            title: 'Actions',
            detail: '12 维关节目标。',
            tone: 'amber',
            icon: Target,
            tags: ['12-D'],
          },
        ]}
      />
    </Figure>
  );
}

export function VisionHardware() {
  return (
    <Figure title="视觉硬件栈（未来参考）">
      <div className="grid gap-3 sm:grid-cols-3">
        <NodeBox
          title="RealSense D435i × 1"
          detail="头部前向，RGB + Depth + IMU。"
          tone="sky"
          icon={Eye}
          tags={['USB']}
        />
        <NodeBox
          title="Orange Pi 5 / 外接算力"
          detail="视觉推理与策略；按算力需求选择。"
          tone="purple"
          icon={Monitor}
          tags={['RK3588S']}
        />
        <NodeBox
          title="IMU 姿态补偿"
          detail="DM-IMU-L1 提供 projected_gravity 与角速度。"
          tone="amber"
          icon={Activity}
          tags={['921600']}
        />
      </div>
    </Figure>
  );
}

export function CoordinateFrames() {
  return (
    <Figure
      title="世界坐标系与 base_link"
      caption="Z 轴向上、X 轴向前、Y 轴向左；URDF 与 MuJoCo 的坐标系需保持一致。"
    >
      <svg viewBox="0 0 320 180" className="w-full" aria-hidden>
        <line x1="60" y1="140" x2="60" y2="30" stroke="#10b981" strokeWidth="2" />
        <line x1="60" y1="140" x2="210" y2="140" stroke="#0ea5e9" strokeWidth="2" />
        <line x1="60" y1="140" x2="150" y2="70" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 3" />
        <text x="30" y="30" fill="currentColor" fontSize="11">Z</text>
        <text x="218" y="144" fill="currentColor" fontSize="11">X</text>
        <text x="154" y="64" fill="currentColor" fontSize="11">Y</text>
        <rect x="92" y="88" width="90" height="38" rx="6" fill="rgba(100,116,139,0.15)" stroke="#64748b" />
        <text x="112" y="112" fill="currentColor" fontSize="11">base_link</text>
      </svg>
    </Figure>
  );
}

function LegSvg({ kind }: { kind: 'parallel' | 'series' | 'hybrid' }) {
  return (
    <svg viewBox="0 0 160 120" className="mx-auto h-28 w-full" aria-hidden>
      {kind === 'parallel' && (
        <>
          <line x1="50" y1="20" x2="50" y2="92" stroke="currentColor" strokeWidth="2" opacity="0.5" />
          <line x1="110" y1="20" x2="110" y2="92" stroke="currentColor" strokeWidth="2" opacity="0.5" />
          <line x1="50" y1="50" x2="110" y2="50" stroke="#10b981" strokeWidth="2" />
          <line x1="50" y1="80" x2="110" y2="80" stroke="#10b981" strokeWidth="2" />
          <circle cx="50" cy="20" r="4" fill="#0ea5e9" />
          <circle cx="110" cy="20" r="4" fill="#0ea5e9" />
          <circle cx="80" cy="105" r="4" fill="#f59e0b" />
          <line x1="50" y1="92" x2="80" y2="105" stroke="currentColor" strokeWidth="2" opacity="0.5" />
          <line x1="110" y1="92" x2="80" y2="105" stroke="currentColor" strokeWidth="2" opacity="0.5" />
        </>
      )}
      {kind === 'series' && (
        <>
          <circle cx="80" cy="18" r="5" fill="#0ea5e9" />
          <line x1="80" y1="23" x2="80" y2="48" stroke="currentColor" strokeWidth="2" />
          <rect x="64" y="48" width="32" height="16" rx="4" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" />
          <line x1="80" y1="64" x2="80" y2="82" stroke="currentColor" strokeWidth="2" />
          <rect x="64" y="82" width="32" height="16" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" />
          <line x1="80" y1="98" x2="80" y2="112" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="114" r="4" fill="#f59e0b" />
        </>
      )}
      {kind === 'hybrid' && (
        <>
          <circle cx="80" cy="16" r="5" fill="#0ea5e9" />
          <line x1="80" y1="21" x2="80" y2="38" stroke="currentColor" strokeWidth="2" />
          <rect x="60" y="38" width="40" height="14" rx="4" fill="rgba(14,165,233,0.12)" stroke="#0ea5e9" />
          <rect x="60" y="58" width="40" height="14" rx="4" fill="rgba(168,85,247,0.12)" stroke="#a855f7" />
          <line x1="80" y1="52" x2="80" y2="58" stroke="currentColor" strokeWidth="2" />
          <line x1="80" y1="72" x2="80" y2="86" stroke="currentColor" strokeWidth="2" />
          <rect x="62" y="86" width="36" height="14" rx="4" fill="rgba(16,185,129,0.12)" stroke="#10b981" />
          <line x1="80" y1="100" x2="80" y2="114" stroke="currentColor" strokeWidth="2" />
          <circle cx="80" cy="116" r="4" fill="#f59e0b" />
        </>
      )}
    </svg>
  );
}

export function LegConfigs() {
  return (
    <Figure
      title="三种腿部构型"
      caption="并联五连杆、纯串联和串并联混合；OpenDoge 采用 hip 侧摆 + 俯仰 + 膝关节的混合构型。"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            kind: 'parallel' as const,
            title: '并联五连杆',
            desc: '力量大、结构紧凑，但关节角度受限。',
            tone: 'sky' as const,
          },
          {
            kind: 'series' as const,
            title: '纯串联（Mini Cheetah 风格）',
            desc: '灵活、控制简单，腿部惯量较大。',
            tone: 'purple' as const,
          },
          {
            kind: 'hybrid' as const,
            title: '串并联混合（OpenDoge）',
            desc: '侧摆 + 俯仰 + 膝关节，兼顾力量与灵活。',
            tone: 'emerald' as const,
          },
        ].map((item) => (
          <div key={item.title} className="rounded-xl border border-fd-border bg-fd-card p-3">
            <p className="text-xs font-semibold text-fd-foreground">{item.title}</p>
            <LegSvg kind={item.kind} />
            <p className="text-[11px] leading-relaxed text-fd-muted-foreground">{item.desc}</p>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function BodyLayout() {
  return (
    <Figure title="机身与四条腿" caption="base_link 承载电子设备，四个 hip 接口向下连接四条 3-DOF 腿。">
      <div className="flex flex-col items-center">
        <NodeBox
          title="base_link"
          detail="机身框架：CNC 铝 + 3D 打印"
          tone="slate"
          icon={Wrench}
          tags={['409 parts', '≈4.6 kg']}
          className="w-full max-w-sm"
        />
        <VArrow label="4 × hip 接口" />
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            ['FL 左前', '3 DOF'],
            ['FR 右前', '3 DOF'],
            ['RL 左后', '3 DOF'],
            ['RR 右后', '3 DOF'],
          ].map(([leg, dof]) => (
            <NodeBox key={leg} title={leg} detail={`${dof}：hip / thigh / calf`} tone="emerald" icon={Cog} />
          ))}
        </div>
      </div>
    </Figure>
  );
}

export function FrameLayout() {
  return (
    <Figure title="机身内部布局" caption="Orange Pi 5、CHIWU 4×CAN 与电池叠放在机身内，底部引出 4 个 hip 电机接口。">
      <div className="rounded-2xl border border-fd-border bg-fd-secondary p-4">
        <div className="space-y-2">
          <NodeBox title="Orange Pi 5（RK3588S）" tone="purple" icon={Cpu} />
          <NodeBox title="CHIWU 4×CAN" tone="sky" icon={Network} />
          <NodeBox title="电池 / 电源（以 BOM 为准）" tone="slate" icon={Zap} />
        </div>
      </div>
      <VArrow label="hip 电机接口" />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {['FL hip', 'FR hip', 'RL hip', 'RR hip'].map((leg) => (
          <NodeBox key={leg} title={leg} tone="emerald" icon={Cog} />
        ))}
      </div>
    </Figure>
  );
}

export function LegStick() {
  return (
    <Figure title="单腿关节链" caption="hip 侧摆 → hip 俯仰 → knee 俯仰 → foot；三条腿镜像对称。">
      <svg viewBox="0 0 260 220" className="mx-auto w-full max-w-md" aria-hidden>
        <circle cx="90" cy="30" r="7" fill="#0ea5e9" />
        <text x="40" y="24" fill="currentColor" fontSize="10">Hip abduction</text>
        <line x1="90" y1="37" x2="120" y2="80" stroke="currentColor" strokeWidth="3" />
        <circle cx="120" cy="84" r="6" fill="#a855f7" />
        <text x="134" y="78" fill="currentColor" fontSize="10">Hip pitch</text>
        <line x1="120" y1="90" x2="150" y2="135" stroke="currentColor" strokeWidth="3" />
        <circle cx="150" cy="139" r="6" fill="#10b981" />
        <text x="164" y="134" fill="currentColor" fontSize="10">Knee pitch</text>
        <line x1="150" y1="145" x2="110" y2="190" stroke="currentColor" strokeWidth="3" />
        <circle cx="110" cy="194" r="5" fill="#f59e0b" />
        <text x="120" y="202" fill="currentColor" fontSize="10">Foot</text>
        <text x="20" y="120" fill="currentColor" fontSize="9">大腿</text>
        <text x="168" y="172" fill="currentColor" fontSize="9">小腿</text>
      </svg>
    </Figure>
  );
}

export function BalanceFour() {
  return (
    <Figure title="四足着地">
      <div className="mx-auto max-w-md">
        <SupportSvg
          title="四足支撑"
          contacts={[true, true, true, true]}
          polygon="55,30 145,30 145,92 55,92"
          note="支撑多边形 = 矩形，静态稳定裕度最大。"
        />
      </div>
    </Figure>
  );
}

export function BalanceTrot() {
  return (
    <Figure title="对角支撑（Trot）">
      <div className="mx-auto max-w-md">
        <SupportSvg
          title="FL + RR 着地"
          contacts={[true, false, false, true]}
          polygon="55,30 145,92"
          note="支撑区域退化为对角线，靠动态平衡工作。"
        />
      </div>
    </Figure>
  );
}

export function BalanceBound() {
  return (
    <Figure title="前后支撑（Bound）">
      <div className="mx-auto max-w-md">
        <SupportSvg
          title="FL + FR 着地"
          contacts={[true, true, false, false]}
          polygon="55,30 145,30"
          note="支撑区域退化为前缘线段，稳定性最差。"
        />
      </div>
    </Figure>
  );
}

export function BalanceSpring() {
  return (
    <Figure title="CoM 与虚拟弹簧" caption="把腿看成可压缩的支撑，CoM 在支撑点上方摆动。">
      <svg viewBox="0 0 200 120" className="mx-auto w-full max-w-sm" aria-hidden>
        <line x1="30" y1="100" x2="170" y2="100" className="stroke-slate-500/60" strokeWidth="2" />
        <circle cx="100" cy="38" r="6" className="fill-amber-500" />
        <line x1="100" y1="44" x2="65" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
        <line x1="100" y1="44" x2="100" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
        <line x1="100" y1="44" x2="135" y2="100" className="stroke-emerald-500/70" strokeWidth="2" />
        <text x="110" y="34" fill="currentColor" fontSize="10">CoM</text>
        <text x="34" y="112" fill="currentColor" fontSize="9">足端</text>
      </svg>
    </Figure>
  );
}

export function LegConfigParallel() {
  return (
    <Figure title="并联五连杆">
      <div className="mx-auto max-w-sm">
        <LegSvg kind="parallel" />
        <p className="mt-2 text-center text-xs text-fd-muted-foreground">
          力量大、结构紧凑，但关节角度受限。
        </p>
      </div>
    </Figure>
  );
}

export function LegConfigSeries() {
  return (
    <Figure title="纯串联腿（Mini Cheetah 风格）">
      <div className="mx-auto max-w-sm">
        <LegSvg kind="series" />
        <p className="mt-2 text-center text-xs text-fd-muted-foreground">
          灵活、控制简单，腿部惯量较大。
        </p>
      </div>
    </Figure>
  );
}

export function LegConfigHybrid() {
  return (
    <Figure title="串并联混合（OpenDoge）">
      <div className="mx-auto max-w-sm">
        <LegSvg kind="hybrid" />
        <p className="mt-2 text-center text-xs text-fd-muted-foreground">
          侧摆 + 俯仰 + 膝关节，兼顾力量与灵活。
        </p>
      </div>
    </Figure>
  );
}

export function FootTrajectory() {
  return (
    <Figure title="摆动相足端轨迹" caption="抬腿高度先升后降，起点与终点都在地面上。">
      <svg viewBox="0 0 320 140" className="w-full" aria-hidden>
        <line x1="20" y1="110" x2="300" y2="110" stroke="currentColor" opacity="0.25" />
        <path
          d="M30 110 C 80 20, 130 20, 180 110 C 215 60, 250 70, 290 110"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
        />
        <text x="20" y="128" fill="currentColor" fontSize="9">起点</text>
        <text x="270" y="128" fill="currentColor" fontSize="9">终点</text>
        <text x="140" y="28" fill="currentColor" fontSize="9">抬腿高度</text>
      </svg>
    </Figure>
  );
}

export function TensorBoardTree() {
  return (
    <Figure title="TensorBoard 关键曲线" caption="先看任务奖励和 episode 长度，再看正则项。">
      <div className="space-y-1.5 font-mono text-[11px] text-fd-muted-foreground">
        {[
          ['Episode/Reward/total_reward', '总体奖励，应上升'],
          ['Episode_Reward/tracking_lin_vel', '线速度跟踪误差'],
          ['Episode_Reward/tracking_ang_vel', '角速度跟踪误差'],
          ['Episode_Reward/lin_vel_z', '垂直速度，应小'],
          ['Episode_Reward/ang_vel_xy', '横滚/俯仰角速度'],
          ['Episode_Reward/flat_orientation', '姿态偏差'],
          ['Episode_Reward/torques', '力矩，别长期饱和'],
          ['Episode_Reward/dof_acc', '关节加速度'],
          ['Episode_Length/episode_length', 'episode 长度，应变长'],
          ['Train/Policy/mean', '策略损失'],
          ['Train/Value/mean', '价值损失'],
          ['Train/Entropy/mean', '熵，应缓慢下降'],
        ].map(([key, note]) => (
          <div key={key} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-fd-border bg-fd-card px-2.5 py-1.5">
            <span className="text-fd-foreground">{key}</span>
            <span>{note}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}
