"""Compare simulated feedback conditions. No connection to robot hardware."""
import argparse
import contextlib
import csv
import hashlib
import io
from pathlib import Path
import sys

parser = argparse.ArgumentParser()
parser.add_argument("deploy", type=Path)
parser.add_argument("--policy", type=Path)
args = parser.parse_args()
sys.path.insert(0, str(args.deploy.resolve() / "sim2sim"))
import deploy_mujoco as d


def trial(path, source, delay):
    sim = d.OpenDogeSimulator(d.find_model_path(), render=False)
    sim.reset_to_rest_pose()
    keys = d.KeyboardHandler()
    policy = d.OnnxPolicy(str(path))
    cfg = d.DeployConfig(lin_vel_mode=source, joint_delay_ms=delay)
    ctrl = d.DeployController(sim, cfg, keys, policy, seed=0)
    x = []
    heights = []
    for end, key in [(0.5, 65), (3, 88), (4, 265), (7, 48), (9, None)]:
        while sim.data.time < end - 1e-8:
            if not ctrl.step():
                raise RuntimeError(ctrl.status_line())
            if sim.data.time >= 4 - 1e-8:
                heights.append(float(sim.data.qpos[2]))
        x.append(float(sim.data.qpos[0]))
        if key is not None:
            keys.feed_key(key)
    sim.close()
    return [path.name, source, delay, *[f"{v:.4f}" for v in
            (x[3]-x[2], x[4]-x[3], min(heights))], policy.call_count,
            hashlib.sha256(path.read_bytes()).hexdigest()]


writer = csv.writer(sys.stdout, lineterminator="\n")
writer.writerow(["policy", "velocity", "joint_delay_ms", "dx_4_7_m",
                 "dx_7_9_m", "min_z_4_9_m", "calls", "sha256"])
base = args.deploy / "policy/opendoge_flat.onnx"
cases = [(base, "true", ms) for ms in (0, 10, 20, 40)]
cases += [(base, src, 0) for src in ("zero", "command")]
if args.policy:
    cases.append((args.policy, "true", 0))
for case in cases:
    with contextlib.redirect_stdout(io.StringIO()):
        row = trial(*case)
    writer.writerow(row)
