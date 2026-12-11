import { FileText, Folder } from 'lucide-react';
import { Figure } from './diagram-kit';

type TreeNode = {
  name: string;
  note?: string;
  children?: TreeNode[];
};

function TreeList({
  nodes,
  depth = 0,
}: {
  nodes: TreeNode[];
  depth?: number;
}) {
  return (
    <ul className={depth === 0 ? 'space-y-1' : 'ml-4 space-y-1 border-l border-fd-border pl-4'}>
      {nodes.map((node) => (
        <li key={`${depth}-${node.name}`}>
          <div className="flex items-start gap-2 rounded-md px-1.5 py-1 hover:bg-fd-secondary">
            {node.children ? (
              <Folder className="mt-0.5 size-3.5 shrink-0 text-sky-500" />
            ) : (
              <FileText className="mt-0.5 size-3.5 shrink-0 text-fd-muted-foreground" />
            )}
            <div className="min-w-0">
              <span className="break-all font-mono text-[11px] text-fd-foreground">
                {node.name}
              </span>
              {node.note && (
                <span className="ml-2 text-[10px] text-fd-muted-foreground">
                  {node.note}
                </span>
              )}
              {node.children && (
                <div className="mt-1">
                  <TreeList nodes={node.children} depth={depth + 1} />
                </div>
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function FileTree({
  title,
  caption,
  nodes,
}: {
  title: string;
  caption?: string;
  nodes: TreeNode[];
}) {
  return (
    <Figure title={title} caption={caption}>
      <TreeList nodes={nodes} />
    </Figure>
  );
}

export function HardwareFileTree() {
  return (
    <FileTree
      title="OpenDoge_hardware 目录结构"
      caption="V1.1 是当前版本；V1.0 保留在 git 历史中。"
      nodes={[
        {
          name: 'mechanical/',
          children: [
            {
              name: 'V1.1/',
              note: '当前版本',
              children: [
                { name: 'OpenDog/', note: '409 个 SolidWorks 零件' },
                { name: 'OpenDog.SLDASM', note: '总装' },
                { name: 'base.STEP / base.3mf', note: '机身' },
                { name: '器件 STEP', note: 'CHIWU / Orange Pi 5 / IMU' },
              ],
            },
          ],
        },
        {
          name: 'datasheets/',
          children: [
            { name: 'EL05使用说明书2600428.pdf', note: '电机手册' },
            { name: 'dm-imu/', note: 'IMU 手册 / 固件 / 例程' },
            { name: 'chiwu/', note: 'CHIWU 原理图' },
            { name: 'Orange Pi 5 资料' },
          ],
        },
      ]}
    />
  );
}

export function DeployFileTree() {
  return (
    <FileTree
      title="OpenDoge_deploy 目录结构"
      caption="非 ROS C++ 运行时、硬件 bridge、sim2sim 与 systemd 都在同一个仓库。"
      nodes={[
        {
          name: 'deploy/',
          children: [
            {
              name: 'include/opendoge_deploy/',
              children: [
                { name: 'types.hpp', note: '48 维契约 / 关节符号 / 配置' },
                { name: 'observer.hpp' },
                { name: 'controller.hpp' },
                { name: 'policy.hpp' },
                { name: 'safety.hpp' },
                { name: 'runtime_io.hpp' },
              ],
            },
            {
              name: 'src/',
              children: [
                { name: 'main.cpp', note: '单进程主循环' },
                { name: 'controller.cpp' },
                { name: 'observer.cpp' },
                { name: 'safety.cpp' },
                { name: 'onnx_policy.cpp' },
              ],
            },
            { name: 'configs/opendoge_deploy.conf', note: '关节 / 频率 / 安全阈值' },
          ],
        },
        {
          name: 'hardware/',
          children: [
            { name: 'motor/', note: 'EL05 SocketCAN 协议' },
            { name: 'imu/', note: 'DM-IMU-L1 bridge' },
            { name: 'gamepad/', note: 'Xbox 命令 bridge' },
          ],
        },
        { name: 'daemons/', note: 'systemd 服务单元' },
        { name: 'sim2sim/deploy_mujoco.py', note: 'MuJoCo 复刻控制回路' },
        {
          name: 'scripts/',
          children: [
            { name: 'setup_onnx.sh' },
            { name: 'setup_can.sh' },
            { name: 'install_services.sh' },
            { name: 'start_robot.sh' },
          ],
        },
        { name: 'policy/', note: 'opendoge_flat.onnx（48 维）' },
        { name: 'test/', note: '回归与硬件时序测试' },
      ]}
    />
  );
}

export function DescriptionFileTree() {
  return (
    <FileTree
      title="OpenDoge_description 目录结构"
      caption="ROS 1 catkin 描述包，只用于可视化；部署不依赖它。"
      nodes={[
        {
          name: 'URDF/',
          children: [
            {
              name: 'urdf/',
              children: [
                { name: 'Opendoge.urdf', note: '完整 URDF' },
                { name: 'Opendoge.csv', note: '关节 / 连杆映射' },
              ],
            },
            { name: 'meshes/', note: 'STL 网格' },
            { name: 'config/joint_names_Opendoge.yaml' },
            {
              name: 'launch/',
              children: [
                { name: 'display.launch', note: 'RViz 可视化' },
                { name: 'gazebo.launch', note: 'Gazebo 仿真' },
              ],
            },
            {
              name: 'xml/',
              children: [
                { name: 'Opendoge.xml', note: 'MuJoCo 模型' },
                { name: 'scene.xml' },
              ],
            },
            { name: 'package.xml' },
            { name: 'CMakeLists.txt' },
          ],
        },
      ]}
    />
  );
}
