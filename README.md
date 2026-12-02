# Duration

Python 3.12 command-line tool that converts a duration such as 02:15:30 to seconds.
It uses only the Python standard library.

```text
python pipeline.py
python dist/duration.pyz 02:15:30
8130
```

GitHub Actions runs tests and packages the program on pushes to main and pull requests.
A pushed version tag such as v1.0.0 also publishes the tested package to GitHub Releases.
