import { Battery, Cpu, Gauge, HardDrive, Zap } from 'lucide-react';
import { Figure, Flow, NodeBox, VArrow } from './diagram-kit';

export function ControlModes() {
  return (
    <Figure
      title="EL05 三种控制模式"
      caption="OpenDoge 默认使用位置模式；速度/力矩模式用于调试和更底层的控制研究。"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <NodeBox
          title="位置模式（Position）"
          detail="输入目标角度，输出关节转到目标并保持。"
          tone="sky"
          icon={Gauge}
          tags={['输入：目标角度', '标准 PD 控制']}
        />
        <NodeBox
          title="速度模式（Velocity）"
          detail="输入目标角速度，输出关节按目标速度旋转。"
          tone="emerald"
          icon={Zap}
          tags={['输入：目标角速度', '简单速度环']}
        />
        <NodeBox
          title="力矩模式（Torque）"
          detail="输入目标力矩，输出关节力矩。"
          tone="amber"
          icon={HardDrive}
          tags={['输入：目标力矩', 'WBC / 柔顺控制']}
        />
      </div>
    </Figure>
  );
}

export function CanFrame() {
  const fields = [
    { label: '仲裁 ID', detail: '11 bit · 优先级', width: '18%', tone: 'bg-sky-500/60' },
    { label: 'DLC', detail: '4 bit · 数据长度', width: '10%', tone: 'bg-purple-500/60' },
    { label: 'Data', detail: '0–8 字节 · 实际数据', width: '72%', tone: 'bg-emerald-500/60' },
  ];

  return (
    <Figure
      title="经典 CAN 数据帧"
      caption="标准帧 11 位 ID；一帧最多 8 字节数据。EL05 的命令/反馈按厂商手册编码。"
    >
      <div className="overflow-x-auto">
        <div className="min-w-[520px]">
          <div className="flex overflow-hidden rounded-lg border border-fd-border">
            {fields.map((field) => (
              <div
                key={field.label}
                className={`${field.tone} px-3 py-2.5 text-center text-xs font-medium text-white`}
                style={{ width: field.width }}
              >
                <p>{field.label}</p>
                <p className="mt-0.5 text-[10px] opacity-80">{field.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-8 gap-1">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="rounded-md border border-fd-border bg-fd-secondary px-1 py-1.5 text-center font-mono text-[10px] text-fd-muted-foreground"
              >
                byte {index}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Figure>
  );
}

export function PowerTree() {
  return (
    <Figure
      title="电源树（通用参考）"
      caption="V1.1 电池与 DC-DC 的具体型号以 OpenDoge_hardware 最新 BOM 为准。"
    >
      <div className="mx-auto max-w-md">
        <NodeBox
          title="6S 锂电池 22.2V"
          detail="持续放电 30C（示例参数，最终以 BOM 为准）。"
          tone="amber"
          icon={Battery}
          tags={['电池', '电源输入']}
        />
      </div>
      <VArrow />
      <div className="grid gap-3 sm:grid-cols-2">
        <NodeBox
          title="直接给电机驱动"
          detail="22.2V 供给 12 个 EL05。"
          tone="emerald"
          icon={Zap}
          tags={['电机功率']}
        />
        <div className="flex flex-col">
          <NodeBox
            title="DC-DC 降压"
            detail="22.2V → 12V / 5V。"
            tone="sky"
            icon={Cpu}
            tags={['DC-DC']}
          />
          <VArrow />
          <div className="grid gap-3 sm:grid-cols-2">
            <NodeBox
              title="Orange Pi 5"
              detail="按板卡要求供电。"
              tone="purple"
              icon={Cpu}
            />
            <NodeBox
              title="DM-IMU-L1"
              detail="5V USB 供电。"
              tone="amber"
              icon={Battery}
            />
          </div>
        </div>
      </div>
    </Figure>
  );
}
