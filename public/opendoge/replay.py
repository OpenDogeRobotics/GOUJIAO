"""Run from PowerShell with the OpenDoge_deploy directory as argument."""
import sys
from pathlib import Path

import mujoco
from PIL import Image

root = Path(sys.argv[1]).resolve()
sys.path.insert(0, str(root / "sim2sim"))
import deploy_mujoco as d

sim = d.OpenDogeSimulator(d.find_model_path(), render=False)
sim.reset_to_rest_pose()
keys = d.KeyboardHandler()
policy = d.OnnxPolicy(str(root / "policy/opendoge_flat.onnx"))
ctrl = d.DeployController(sim, d.DeployConfig(), keys, policy)
cam = mujoco.MjvCamera()
mujoco.mjv_defaultCamera(cam)
cam.distance, cam.azimuth, cam.elevation = 0.82, 120, -18
sim.model.vis.global_.offwidth = 1200
sim.model.vis.global_.offheight = 675
with mujoco.Renderer(sim.model, height=675, width=1200) as renderer:
    for t, name, key in [(0.5, "idle", 65), (3, "stand", 88),
                         (4, "ready", 265), (7, "walk", 48), (9, "stop", None)]:
        while sim.data.time < t - 1e-8:
            if not ctrl.step():
                raise RuntimeError(ctrl.status_line())
        print(sim.data.time, sim.data.qpos[:3], ctrl.status_line())
        cam.lookat[:] = [*sim.data.qpos[:2], 0.11]
        renderer.update_scene(sim.data, camera=cam)
        Image.fromarray(renderer.render()).save(Path(__file__).with_name(name + ".png"))
        if key:
            keys.feed_key(key)

print("ONNX calls:", policy.call_count)
