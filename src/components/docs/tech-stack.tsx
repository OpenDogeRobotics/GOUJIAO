import {
  ArrowDown,
  ArrowRight,
  Brain,
  Cpu,
  Gauge,
  Radio,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

type Layer = {
  level: number;
  title: string;
  description: string;
  tools: string[];
  icon: LucideIcon;
  accent: string;
  iconClass: string;
};

const layers: Layer[] = [
  {
    level: 5,
    title: 'AI 层',
    description: '强化学习策略 / 模仿学习 / 视觉感知 / 大模型 VLA',
    tools: ['mjlab', 'MuJoCo', 'RSL-RL', 'Viser'],
    icon: Brain,
    accent: 'border-purple-500/50',
    iconClass: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  },
  {
    level: 4,
    title: '控制层',
    description: '运动学 / 步态规划 / MPC / WBC / 状态估计',
    tools: ['OCS2', 'Crocoddyl', 'Pinocchio', 'TSID'],
    icon: Gauge,
    accent: 'border-amber-500/50',
    iconClass: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
  },
  {
    level: 3,
    title: '通信层',
    description: 'SocketCAN / USB2CAN / IMU 串口 / 手柄遥控',
    tools: ['can-utils', 'pyserial', 'colcon'],
    icon: Radio,
    accent: 'border-emerald-500/50',
    iconClass: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  },
  {
    level: 2,
    title: '固件层',
    description: 'ONNX 推理 / 电机控制协议 / 安全阻尼 / 实时循环',
    tools: ['ONNX Runtime', 'libsocketcan', 'SCHED_FIFO'],
    icon: Cpu,
    accent: 'border-sky-500/50',
    iconClass: 'bg-sky-500/10 text-sky-600 dark:text-sky-400',
  },
  {
    level: 1,
    title: '硬件层',
    description: '机械结构 / 电机 / 驱动器 / 传感器 / 主控板',
    tools: ['SolidWorks', 'FreeCAD', '3D 打印', 'CNC'],
    icon: Wrench,
    accent: 'border-slate-500/50',
    iconClass: 'bg-slate-500/10 text-slate-600 dark:text-slate-400',
  },
];

export default function TechStack() {
  return (
    <div className="not-prose my-8 overflow-hidden rounded-2xl border border-fd-border bg-fd-card">
      <div className="flex flex-col gap-3 border-b border-fd-border bg-fd-secondary px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-sm font-semibold text-fd-foreground">
            一只四足机器人的五层技术栈
          </p>
          <p className="mt-1 text-xs text-fd-muted-foreground">
            从上到下：决策 → 执行。下层为上层提供能力。
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-fd-border bg-fd-card px-2.5 py-1 font-mono text-[11px] text-fd-muted-foreground">
          <ArrowDown className="size-3" />
          Layer 5 → Layer 1
        </span>
      </div>

      <div className="divide-y divide-fd-border">
        {layers.map((layer) => {
          const Icon = layer.icon;

          return (
            <div
              key={layer.level}
              className={`flex flex-col gap-3 border-l-2 px-4 py-4 sm:flex-row sm:gap-5 sm:px-5 ${layer.accent}`}
            >
              <div className="flex items-center gap-3 sm:w-40 sm:shrink-0">
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${layer.iconClass}`}
                >
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-fd-muted-foreground">
                    Layer {layer.level}
                  </span>
                  <span className="block text-sm font-semibold text-fd-foreground">
                    {layer.title}
                  </span>
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed text-fd-foreground">
                  {layer.description}
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {layer.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-fd-border bg-fd-secondary px-2 py-0.5 font-mono text-[11px] text-fd-muted-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-fd-border bg-fd-secondary px-4 py-3 text-xs text-fd-muted-foreground sm:px-5">
        <span className="font-medium text-fd-foreground">一次控制流</span>
        <span>AI 策略</span>
        <ArrowRight className="size-3.5" />
        <span>关节目标</span>
        <ArrowRight className="size-3.5" />
        <span>CAN 帧</span>
        <ArrowRight className="size-3.5" />
        <span>固件</span>
        <ArrowRight className="size-3.5" />
        <span>电机</span>
      </div>
    </div>
  );
}
