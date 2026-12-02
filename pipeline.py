from pathlib import Path
import shutil
import subprocess
import sys
import tempfile
import zipapp

ROOT = Path(__file__).resolve().parent


def main():
    subprocess.run([sys.executable, "-B", "-m", "unittest", "-v"], cwd=ROOT, check=True)

    dist = ROOT / "dist"
    dist.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=dist) as temp:
        staging = Path(temp)
        app = staging / "app"
        app.mkdir()
        shutil.copyfile(ROOT / "duration.py", app / "duration.py")
        package = staging / "duration.pyz"
        zipapp.create_archive(app, package, main="duration:main")
        output = subprocess.check_output(
            [sys.executable, str(package), "01:02:03"], text=True
        ).strip()
        if output != "3723":
            raise RuntimeError(f"Unexpected smoke test output: {output}")
        print(f"Smoke test passed: {output}", flush=True)
        package.replace(dist / package.name)


if __name__ == "__main__":
    main()
