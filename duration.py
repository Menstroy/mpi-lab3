import argparse
import re


def seconds(value):
    match = re.fullmatch(r"([0-9]{2}):([0-5][0-9]):([0-5][0-9])", value)
    if not match:
        raise ValueError("expected HH:MM:SS")
    hours, minutes, seconds_part = map(int, match.groups())
    return hours * 3600 + minutes * 60 + seconds_part


def main():
    parser = argparse.ArgumentParser(description="Convert HH:MM:SS to seconds")
    parser.add_argument("duration")
    args = parser.parse_args()
    try:
        duration = seconds(args.duration)
    except ValueError as exc:
        parser.error(str(exc))
    print(duration)
